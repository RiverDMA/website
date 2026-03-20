"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { defaultDashboardConfig, type DashboardConfig, type ServerToBrowserMessage } from "./ws-types"

export type ConnectionStatus = "idle" | "connecting" | "connected" | "error"

type MessageHandler = (data: unknown) => void
type Subscribers = Map<string, Set<MessageHandler>>

interface WsContextValue {
  status: ConnectionStatus
  cheatOnline: boolean
  config: DashboardConfig
  daysRemaining: number
  activeLicenseKey: string | null
  connect: (licenseKey: string) => void
  disconnect: () => void
  updateConfig: (path: string, value: unknown) => void
  loadConfig: (newConfig: DashboardConfig) => void
  sendMessage: (msg: object | string) => void
  subscribe: (prefix: string, handler: MessageHandler) => () => void
}

const WsContext = createContext<WsContextValue | null>(null)

function parsePayload(payload: string): unknown {
  try {
    return JSON.parse(payload)
  } catch {
    return payload
  }
}

function deepMerge(target: unknown, source: unknown): unknown {
  if (typeof source !== "object" || source === null || Array.isArray(source)) return source ?? target
  if (typeof target !== "object" || target === null || Array.isArray(target)) return source
  const result = { ...(target as Record<string, unknown>) }
  for (const key of Object.keys(source as Record<string, unknown>)) {
    const sv = (source as Record<string, unknown>)[key]
    if (sv !== undefined && sv !== null) {
      result[key] = deepMerge((target as Record<string, unknown>)[key], sv)
    }
  }
  return result
}

function setNestedValue(
  obj: Record<string, unknown>,
  keys: string[],
  value: unknown,
): Record<string, unknown> {
  const [head, ...tail] = keys
  if (tail.length === 0) return { ...obj, [head]: value }
  return {
    ...obj,
    [head]: setNestedValue((obj[head] as Record<string, unknown>) ?? {}, tail, value),
  }
}

function normalizeStatePath(path: string): string {
  if (path === "aimbot.onlyVisible") return "aimbot.only_visible"
  return path
}

export function CheatWsProvider({ children }: { children: ReactNode }) {
  const wsRef = useRef<WebSocket | null>(null)
  const subscribersRef = useRef<Subscribers>(new Map())
  const reconnectRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const activeLicenseKeyRef = useRef<string | null>(null)
  const sessionIdRef = useRef<string>("")
  const lockedPathsRef = useRef<Map<string, number>>(new Map())

  const [status, setStatus] = useState<ConnectionStatus>("idle")
  const [cheatOnline, setCheatOnline] = useState(false)
  const [config, setConfig] = useState<DashboardConfig>(defaultDashboardConfig)
  const [daysRemaining, setDaysRemaining] = useState(0)
  const [activeLicenseKey, setActiveLicenseKey] = useState<string | null>(null)

  const resolveWsUrl = useCallback(() => {
    const envWsUrl = process.env.NEXT_PUBLIC_WS_URL?.trim()
    if (!envWsUrl) throw new Error("NEXT_PUBLIC_WS_URL is not set")
    return envWsUrl
  }, [])

  useEffect(() => {
    const key = "dashboard_session_id"
    const existing = localStorage.getItem(key)
    if (existing) {
      sessionIdRef.current = existing
      return
    }
    const generated = typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
    sessionIdRef.current = generated
    localStorage.setItem(key, generated)
  }, [])

  const publish = useCallback((prefix: string, data: unknown) => {
    const handlers = subscribersRef.current.get(prefix)
    if (handlers) for (const h of handlers) h(data)
  }, [])

  const handleMessage = useCallback(
    (raw: string) => {
      if (raw.trim().startsWith("{")) {
        try {
          const msg = JSON.parse(raw) as ServerToBrowserMessage

          if (msg.type === "auth_ok") {
            setStatus("connected")
            setCheatOnline(true)
            if (msg.config && typeof msg.config === "object") {
              setConfig(deepMerge(defaultDashboardConfig, msg.config) as DashboardConfig)
            }
            return
          }

          if (msg.type === "auth_response") {
            if (msg.success) {
              setStatus("connected")
              setCheatOnline(true)
              if (msg.daysRemaining) setDaysRemaining(msg.daysRemaining)
            }
            return
          }

          if (msg.type === "auth_fail") {
            setStatus("error")
            wsRef.current?.close()
            return
          }

          if (msg.type === "cheat_status") {
            setCheatOnline(msg.online)
            return
          }

          if (msg.type === "config") {
            if (msg.config && typeof msg.config === "object") {
              setConfig(deepMerge(defaultDashboardConfig, msg.config) as DashboardConfig)
            }
            return
          }

          publish("json", msg)
          return
        } catch {
          /* fall through to string handling */
        }
      }

      const pipeIdx = raw.indexOf("|")
      if (pipeIdx === -1) {
        publish("raw", raw)
        return
      }

      const prefix = raw.substring(0, pipeIdx)
      const body = raw.substring(pipeIdx + 1)

      if (prefix === "state") {
        setCheatOnline(true)
        try {
          const pairs = body.split(";").filter(Boolean)
          const now = Date.now()
          setConfig((prev) => {
            let next = prev as unknown as Record<string, unknown>
            for (const pair of pairs) {
              const eqIdx = pair.indexOf("=")
              if (eqIdx === -1) continue
              const path = pair.substring(0, eqIdx)
              const normalizedPath = normalizeStatePath(path)
              const lockedAt =
                lockedPathsRef.current.get(path) ??
                lockedPathsRef.current.get(normalizedPath)
              if (lockedAt && now - lockedAt < 600) continue
              const valStr = pair.substring(eqIdx + 1)
              let value: unknown = valStr
              if (valStr.startsWith("[") && valStr.endsWith("]")) {
                try { value = JSON.parse(valStr) } catch { /* keep as string */ }
              } else if (valStr === "true") {
                value = true
              } else if (valStr === "false") {
                value = false
              } else if (!isNaN(Number(valStr))) {
                value = Number(valStr)
              }
              next = setNestedValue(next, normalizedPath.split("."), value)
            }
            return next as unknown as DashboardConfig
          })
        } catch { /* ignore */ }
        publish("state", body)
        return
      }

      if (prefix === "friendlist") {
        setCheatOnline(true)
        const data = parsePayload(body)
        if (typeof data === "object" && data !== null && !Array.isArray(data)) {
          const friendData = data as {
            friendNames?: string[]
            enemyNames?: string[]
            friends?: number[]
            enemies?: number[]
          }
          if (friendData.friendNames || friendData.enemyNames) {
            setConfig((prev) => ({
              ...prev,
              friendList: {
                friends: friendData.friends ?? [],
                enemies: friendData.enemies ?? [],
                friendNames: friendData.friendNames ?? [],
                enemyNames: friendData.enemyNames ?? [],
              },
            }))
          }
        }
        publish("friendlist", data)
        return
      }

      if (prefix === "location_saved" || prefix === "current_position") {
        setCheatOnline(true)
        const coords = body.split(",")
        if (coords.length === 3) {
          const [x, y, z] = coords.map(Number)
          setConfig((prev) => ({
            ...prev,
            teleport: { ...prev.teleport, savedX: x, savedY: y, savedZ: z },
          }))
          publish(prefix, { x, y, z })
        }
        return
      }

      if (prefix === "weapon_labels") {
        setCheatOnline(true)
        try {
          const labels = JSON.parse(body)
          setConfig((prev) => ({ ...prev, customWeaponLabels: labels }))
          publish("weapon_labels", labels)
        } catch { /* ignore */ }
        return
      }

      if (prefix === "police_weapons") {
        setCheatOnline(true)
        try {
          const pw = JSON.parse(body)
          setConfig((prev) => ({ ...prev, policeWeapons: pw }))
          publish("police_weapons", pw)
        } catch { /* ignore */ }
        return
      }

      setCheatOnline(true)
      publish(prefix, parsePayload(body))
    },
    [publish],
  )

  const disconnect = useCallback(() => {
    if (reconnectRef.current) clearTimeout(reconnectRef.current)
    wsRef.current?.close()
    wsRef.current = null
    setStatus("idle")
    setCheatOnline(false)
    setActiveLicenseKey(null)
    activeLicenseKeyRef.current = null
  }, [])

  const connect = useCallback(
    async (licenseKey: string) => {
      if (wsRef.current?.readyState === WebSocket.OPEN) {
        if (activeLicenseKeyRef.current === licenseKey) return
        disconnect()
      }

      setStatus("connecting")
      setActiveLicenseKey(licenseKey)
      activeLicenseKeyRef.current = licenseKey

      let token: string | null = null
      try {
        const res = await fetch("/api/ws-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ licenseKey }),
        })
        if (!res.ok) throw new Error("token fetch failed")
        const data = (await res.json()) as { token: string }
        token = data.token
      } catch {
        setStatus("error")
        return
      }

      let ws: WebSocket
      try {
        const wsUrl = resolveWsUrl()
        ws = new WebSocket(wsUrl)
      } catch {
        setStatus("error")
        return
      }
      wsRef.current = ws

      ws.onopen = () => {
        setStatus("connected")
        setCheatOnline(false)
        ws.send(JSON.stringify({ type: "browser_auth", token }))
        ws.send(JSON.stringify({ type: "session_id", sessionId: sessionIdRef.current }))
        ws.send("get_friendslist|")
      }

      ws.onmessage = (e: MessageEvent<string>) => handleMessage(e.data)

      ws.onerror = () => setStatus("error")

      ws.onclose = () => {
        setStatus("idle")
        setCheatOnline(false)
        wsRef.current = null
        const key = activeLicenseKeyRef.current
        if (key) {
          reconnectRef.current = setTimeout(() => connect(key), 3000)
        }
      }
    },
    [disconnect, handleMessage, resolveWsUrl],
  )

  const updateConfig = useCallback((path: string, value: unknown) => {
    lockedPathsRef.current.set(path, Date.now())

    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: "config_update", path, value, sessionId: sessionIdRef.current }))
    }

    setConfig((prev) =>
      setNestedValue(prev as unknown as Record<string, unknown>, path.split("."), value) as unknown as DashboardConfig
    )
  }, [])

  const loadConfig = useCallback((newConfig: DashboardConfig) => {
    const merged = deepMerge(defaultDashboardConfig, newConfig) as DashboardConfig
    setConfig(merged)
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: "config_update", config: merged, sessionId: sessionIdRef.current }))
    }
  }, [])

  const sendMessage = useCallback((msg: object | string) => {
    if (wsRef.current?.readyState !== WebSocket.OPEN) return
    if (typeof msg === "string") {
      wsRef.current.send(msg)
      const [command, payload = ""] = msg.split("|", 2)
      if (command === "teleport_coords" && payload.length > 0) {
        wsRef.current.send(JSON.stringify({
          type: "teleport_coords",
          payload,
          sessionId: sessionIdRef.current,
        }))
      } else if (command === "save_current_location") {
        wsRef.current.send(JSON.stringify({
          type: "save_current_location",
          sessionId: sessionIdRef.current,
        }))
      } else if (command === "teleport_waypoint") {
        wsRef.current.send(JSON.stringify({
          type: "teleport_waypoint",
          sessionId: sessionIdRef.current,
        }))
      } else if (command === "self_heal" || command === "self_armor" || command === "suicide" || command === "fake_crash") {
        wsRef.current.send(JSON.stringify({
          type: "button_action",
          action: command,
          sessionId: sessionIdRef.current,
        }))
      }
      return
    }
    const payload = msg as Record<string, unknown>
    if (payload.sessionId !== undefined) {
      wsRef.current.send(JSON.stringify(payload))
      return
    }
    wsRef.current.send(JSON.stringify({ ...payload, sessionId: sessionIdRef.current }))
  }, [])

  const subscribe = useCallback((prefix: string, handler: MessageHandler) => {
    if (!subscribersRef.current.has(prefix)) {
      subscribersRef.current.set(prefix, new Set())
    }
    subscribersRef.current.get(prefix)!.add(handler)
    return () => subscribersRef.current.get(prefix)?.delete(handler)
  }, [])

  useEffect(() => {
    return () => {
      if (reconnectRef.current) clearTimeout(reconnectRef.current)
      wsRef.current?.close()
    }
  }, [])

  return (
    <WsContext.Provider
      value={{ status, cheatOnline, config, daysRemaining, activeLicenseKey, connect, disconnect, updateConfig, loadConfig, sendMessage, subscribe }}
    >
      {children}
    </WsContext.Provider>
  )
}

export function useCheatWs() {
  const ctx = useContext(WsContext)
  if (!ctx) throw new Error("useCheatWs must be used inside CheatWsProvider")
  return ctx
}

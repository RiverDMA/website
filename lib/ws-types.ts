export interface DashboardConfig {
  overlay: {
    showBlackBackground: boolean
    showWatermark: boolean
    showThreatNotifications: boolean
    watermarkColor: number[]
    notificationAimingColor: number[]
    notificationLookingColor: number[]
    notificationObserverColor: number[]
    notificationCanseeColor: number[]
    featureNotificationColor: number[]
    menuKey?: string
    toggleOverlayKey?: string
    espOverlayToggleKey?: number
    crosshair: {
      show: boolean
      type: number
      size: number
      thickness: number
      color: number[]
      lineColor: number[]
      dotColor: number[]
    }
  }
  esp: {
    enabled: boolean
    ignoreSelf: boolean
    showPeds: boolean
    showDistance: boolean
    showHealthBar: boolean
    showWeaponName: boolean
    showArmor: boolean
    maxDistance: number
    showPlayerIds: boolean
    optimizedRendering: boolean
    showInvisible: boolean
    showVisibilityCheck: boolean
    playerIdPosition: string
    ignoreDead: boolean
    ignoreFlickering: boolean
    addFriendKey: number
    addEnemyKey: number
    friendEnemyMarkRange: number
    pedBoxStyle: string
    pedBoxRounding: number
    pedSkeleton: boolean
    skeletonV2: boolean
    targetFriends?: boolean
    showStats?: boolean
    showStatsHealth?: boolean
    showStatsArmor?: boolean
    statsPosition?: string
    statsBarWidth?: number
    statsBarHeight?: number
    statsTextSize?: number
    showWeapon?: boolean
    showArmourBar?: boolean
    showArmorBar?: boolean
    showHealthbar?: boolean
    statsBarColor?: number[]
    playerIdColor?: number[]
    config: {
      boxThickness: number
      healthBarPosition: string
      armorBarPosition: string
      healthBarShowText?: boolean
      healthBarTextPosition?: string
      armorBarShowText?: boolean
      armorBarTextPosition?: string
      weaponPosition: string
      distancePosition: string
      namePosition: string
      playerIdPosition: string
      showNameTags: boolean
      showBox: boolean
      boxStyle: string
      skeletonThickness: number
      healthBarWidth: number
      armorBarWidth: number
      healthBarOutlineThickness: number
      textThickness: number
      textOutline: boolean
      textFont: number
      fontStyle: number
      nameFontStyle: number
      weaponFontStyle: number
      distanceFontStyle: number
      friendKeybind: number
      enemyKeybind: number
      healthbarV2: boolean
      chamsEnabled: boolean
      chamsOpacity: number
      showSnaplines: boolean
      snaplinePosition: string
      snaplineThickness: number
      snaplineColor: number[]
      visibilityCheckEnabled: boolean
      offscreenArrows: boolean
      offscreenArrowRange: number
      offscreenArrowSize: number
      offscreenArrowDistance: number
      offscreenArrowColor: number[]
      offscreenArrowArmedColor: number[]
      offscreenArrowGradient: boolean
      offscreenArrowFarDistance: number
      offscreenArrowCloseDistance: number
      offscreenArrowNearDistance: number
      offscreenArrowDangerDistance: number
      offscreenArrowShowDistance: boolean
      showSpectatorList: boolean
      showHeadCircle: boolean
      headCircleSize: number
      headCircleType: string
      chinaHat: boolean
      chinaHatSize: number
      followingLine: boolean
      followingLineThickness: number
      followingLineLength: number
      notificationDamage: boolean
      showStats: boolean
      showStatsHealth: boolean
      showStatsArmor: boolean
      statsPosition: string
      statsBarWidth: number
      statsBarHeight: number
      statsTextSize: number
      combatTimerEnabled: boolean
      combatTimerDuration: number
      showSkeleton: boolean
      filledGradientEnabled?: boolean
      filledGradientColor?: number[]
      combatTimerColor?: number[]
      weaponFontSize?: number
      distanceFontSize?: number
      nameFontSize?: number
    }
    damageNotification: {
      showBone: boolean
      showWeapon: boolean
      showPlayerName: boolean
      showDistance: boolean
      showDamageAmount: boolean
    }
    colors: {
      skeletonLine: number[]
      playerName: number[]
      weaponName: number[]
      distanceNear: number[]
      playerIdColor: number[]
      friendColor: number[]
      enemyColor: number[]
      friendDeathColor: number[]
      enemyDeathColor: number[]
      deadColor: number[]
      box3d: number[]
      boxVisibleColor: number[]
      boxNotVisibleColor: number[]
      healthBarHigh: number[]
      healthBarMed: number[]
      healthBarLow: number[]
      healthBarCrit: number[]
      healthBarDead: number[]
      armorBar: number[]
      healthBarText?: number[]
      armorBarText?: number[]
      adminColor: number[]
      visibleColor: number[]
      notVisibleColor: number[]
      invisibleColor: number[]
      distanceMid: number[]
      distanceFar: number[]
      distanceVfar: number[]
      policeWeaponColor: number[]
      snaplineFriendColor: number[]
      snaplineEnemyColor: number[]
      snaplineFriendDeathColor: number[]
      snaplineEnemyDeathColor: number[]
      snaplineDeathColor: number[]
      snaplineNpcColor: number[]
      chinaHatColor: number[]
      followingLineColor: number[]
      statsHealthBar: number[]
      statsArmorBar: number[]
      combatTimerColor: number[]
      pedsNameColor?: number[]
      pedsSkeletonColor?: number[]
      pedsInvisibleSkeletonColor?: number[]
      pedsDeathColor?: number[]
      pedsDistanceColor?: number[]
      deathTextColor?: number[]
      snaplineColor?: number[]
    }
  }
  silentAim: {
    enabled: boolean
    targetPlayers: boolean
    targetNPCs: boolean
    ignoreDead: boolean
    targetFriends: boolean
    onlyVisible: boolean
    forceDriver: boolean
    drawFov: boolean
    targetFov: boolean
    disableTargetRainbow: boolean
    fov: number
    fovWidth: number
    fovHeight: number
    fovUseEllipse: boolean
    maxRange: number
    respectWeaponRange: boolean
    usePrediction: boolean
    missChance: number
    magicBullet: boolean
    fovColor: number[]
    useDeathzone: boolean
    deathzoneFov: number
    drawDeathzone: boolean
    deathzoneColor: number[]
    dynamicFovEnabled: boolean
    dynamicFov10m: number
    dynamicFov20m: number
    dynamicFov30m: number
    dynamicFov50m: number
    dynamicFov100m: number
    dynamicFov150m: number
    dynamicFovDefault: number
    targetPriority: number
    hotkey: number
    hotkeyToggleMode: boolean
    pauseKey: number
    bones: {
      head: boolean
      neck: boolean
      chest: boolean
      pelvis: boolean
      shoulders: boolean
      arms: boolean
      legs: boolean
      feet: boolean
    }
    overrideTargetBone: boolean
    targetBoneType: string
    lineToBoneColor: number[]
    lineToBoneThickness: number
    dotOnBoneColor: number[]
    dotOnBoneSize: number
    detailedFov?: boolean
  }
  vehicleTireSilent: {
    enabled: boolean
    activationKey: number
    activationToggleMode: boolean
    fovRadius: number
    maxRange: number
    drawFov: boolean
    drawTireMarkers: boolean
    useRainbowTarget: boolean
    fovColor: number[]
    tireMarkerColor: number[]
  }
  aimbot: {
    enabled: boolean
    activation_key: number
    toggle_mode: boolean
    fov: number
    draw_fov: boolean
    fov_color: number[]
    max_range: number
    smoothing_horizontal: number
    smoothing_vertical: number
    target_players: boolean
    only_visible: boolean
    target_npcs: boolean
    target_dead: boolean
    closest_to_crosshair: boolean
    bones: {
      head: boolean
      neck: boolean
      chest: boolean
      pelvis: boolean
      shoulders: boolean
      arms: boolean
      legs: boolean
      feet: boolean
    }
    target_switch_delay: number
    manual_input_detection: boolean
    use_third_person: boolean
    dynamic_fov_enabled: boolean
    dynamic_fov_10m: number
    dynamic_fov_20m: number
    dynamic_fov_30m: number
    dynamic_fov_50m: number
    dynamic_fov_100m: number
    dynamic_fov_150m: number
    dynamic_fov_default: number
    dynamic_smoothing_enabled: boolean
    dynamic_smoothing_horizontal_10m: number
    dynamic_smoothing_horizontal_20m: number
    dynamic_smoothing_horizontal_30m: number
    dynamic_smoothing_horizontal_50m: number
    dynamic_smoothing_horizontal_100m: number
    dynamic_smoothing_horizontal_150m: number
    dynamic_smoothing_horizontal_default: number
    dynamic_smoothing_vertical_10m: number
    dynamic_smoothing_vertical_20m: number
    dynamic_smoothing_vertical_30m: number
    dynamic_smoothing_vertical_50m: number
    dynamic_smoothing_vertical_100m: number
    dynamic_smoothing_vertical_150m: number
    dynamic_smoothing_vertical_default: number
    detailedFov?: boolean
    fovWidth?: number
    fovHeight?: number
  }
  performance: {
    optimizeRendering: boolean
    reducedEffects: boolean
    updateRate: number
    maxTargets: number
    playerNamesRefreshInterval: number
  }
  vehicleEsp: {
    enabled: boolean
    showEmptyVehicles: boolean
    showOccupiedVehicles: boolean
    showModelName: boolean
    showLicensePlate: boolean
    showLonglightbarText: boolean
    highlightLonglightbars: boolean
    highlightEmergencyVehicles: boolean
    showDistance: boolean
    showLockStatus: boolean
    showHealthBar: boolean
    displayMode: string
    maxDistance: number
    dotSize: number
    boxThickness: number
    textOutline: boolean
    textOutlineThickness: number
    boxOutline: boolean
    boxOutlineThickness: number
    emptyVehicleColor: number[]
    occupiedVehicleColor: number[]
    emergencyVehicleColor: number[]
    dotColor: number[]
    distanceColor: number[]
    showSnaplines: boolean
    snaplinePosition: string
    snaplineThickness: number
    snaplineColor: number[]
    useDistanceColors: boolean
    distanceColorNear: number[]
    distanceColorMid: number[]
    distanceColorFar: number[]
  }
  teleport: {
    coordX: number
    coordY: number
    coordZ: number
    savedX: number
    savedY: number
    savedZ: number
  }
  config: {
    name: string
  }
  debug: {
    showFPS: boolean
    showMemoryUsage: boolean
    verboseLogging: boolean
  }
  self: {
    enabled: boolean
    healEnabled: boolean
    healKey: string
    healAmount: number
    autoHeal: boolean
    autoHealAmount: number
    autoHealInterval: number
    godmodeEnabled: boolean
    godmodeKey?: number
    noclipEnabled: boolean
    noclipSpeed: number
    superSpeed: number
    noRecoil: boolean
    noSpread: boolean
    damageModifier: number
    invisibleEnabled: boolean
    invisibleKey: number
    noReload: boolean
    infiniteAmmo: boolean
    maxAmmo: boolean
    damageBoost: boolean
    damageAmount: number
    weaponDamageBoost: boolean
    weaponDamageMultiplier: number
    meleeDamageBoost: boolean
    meleeDamageMultiplier: number
    customSpeedEnabled: boolean
    runSpeed: number
    swimSpeed: number
    overrideFov: boolean
    cameraFov: number
    healingInCover: boolean
    legitGodmode: boolean
    removeBlood: boolean
    fake_lag_enabled: boolean
    fake_lag_key: number
    seatbelt: boolean
    antiCrasheffect: boolean
    noCollision: boolean
    antiAimEnabled: boolean
    antiAimKey: number
    bypassPassiveModeUsers: boolean
    peekAssistEnabled: boolean
    peekSaveKey: number
    peekTeleportKey: number
    peekTeleportDelay: number
    armorEnabled?: boolean
    armorKey?: string
    armorAmount?: number
  }
  freecam: {
    enabled: boolean
    toggleKey: number
    moveSpeed: number
    fastSpeedMultiplier: number
  }
  vehicle: {
    enabled: boolean
    vehicleGodmode: boolean
    vehicleRepairKey: number
    unlockClosedVehicle: boolean
    unlockVehicleKey: number
    stealCar: boolean
    primaryColor: number[]
    secondaryColor: number[]
    hornBoost: boolean
    hornBoostValue: number
  }
  vehicle_tune?: {
    engine_mult?: number
    turbo_force_mult?: number
    max_speed_mult?: number
    max_speed_override?: number
    brake_mult?: number
    traction_curve_mult?: number
    inertia_mult?: number
    drag_mult?: number
  }
  weather?: {
    currentWeather: string
    setWeather: boolean
    currentTime: number
    setTime: boolean
  }
  friendList: {
    friends: number[]
    enemies: number[]
    friendNames: string[]
    enemyNames: string[]
  }
  hardware: {
    kmbox: {
      enabled: boolean
      port: string
      baudrate: string
      connected: boolean
    }
    kmnet: {
      enabled: boolean
      ip: string
      port: string
      mac: string
      connected: boolean
    }
    makcu: {
      enabled: boolean
      port: string
      connected: boolean
    }
    ferrum: {
      enabled: boolean
      connectionType: string
      port: string
      ip: string
      softwarePort: string
      pollingRate: string
      dpiPassthrough: boolean
      connected: boolean
    }
  }
  customWeaponLabels: Record<string, string>
  policeWeapons: Record<string, boolean>
}

export const defaultDashboardConfig: DashboardConfig = {
  overlay: {
    showBlackBackground: false,
    showWatermark: true,
    showThreatNotifications: true,
    watermarkColor: [0.118, 0.565, 1, 1],
    notificationAimingColor: [0.922, 0.196, 0.196, 1],
    notificationLookingColor: [1, 0.784, 0, 1],
    notificationObserverColor: [1, 1, 1, 1],
    notificationCanseeColor: [0, 0.863, 0, 1],
    featureNotificationColor: [0.231, 0.51, 0.965, 1],
    menuKey: "35",
    toggleOverlayKey: "16",
    espOverlayToggleKey: 114,
    crosshair: { show: true, type: 3, size: 10, thickness: 2.5, color: [1, 0, 0.78, 1], lineColor: [1, 0, 0.78, 1], dotColor: [1, 0, 0.78, 1] },
  },
  esp: {
    enabled: true,
    ignoreSelf: true,
    showPeds: true,
    showDistance: true,
    showHealthBar: true,
    showWeaponName: true,
    showArmor: false,
    maxDistance: 250,
    showPlayerIds: true,
    optimizedRendering: false,
    showInvisible: false,
    showVisibilityCheck: false,
    playerIdPosition: "NEXT_TO_DISTANCE",
    ignoreDead: false,
    ignoreFlickering: false,
    addFriendKey: 115,
    addEnemyKey: 116,
    friendEnemyMarkRange: 50,
    pedBoxStyle: "SMOOTH_2D",
    pedBoxRounding: 0,
    pedSkeleton: false,
    skeletonV2: false,
    config: {
      boxThickness: 2.5,
      healthBarPosition: "LEFT",
      armorBarPosition: "LEFT",
      healthBarShowText: false,
      healthBarTextPosition: "ABOVE",
      armorBarShowText: false,
      armorBarTextPosition: "ABOVE",
      weaponPosition: "BELOW",
      distancePosition: "BELOW",
      namePosition: "BELOW",
      playerIdPosition: "WITH_DISTANCE",
      showNameTags: true,
      showBox: true,
      boxStyle: "SMOOTH_2D",
      skeletonThickness: 2.6,
      healthBarWidth: 6.5,
      armorBarWidth: 6.5,
      healthBarOutlineThickness: 1,
      textThickness: 5,
      textOutline: true,
      textFont: 0,
      fontStyle: 14,
      nameFontStyle: 14,
      weaponFontStyle: 14,
      distanceFontStyle: 14,
      friendKeybind: 115,
      enemyKeybind: 116,
      healthbarV2: false,
      chamsEnabled: false,
      chamsOpacity: 0.6,
      showSnaplines: false,
      snaplinePosition: "BOTTOM",
      snaplineThickness: 1,
      snaplineColor: [1, 1, 1, 0.5],
      visibilityCheckEnabled: false,
      offscreenArrows: false,
      offscreenArrowRange: 100,
      offscreenArrowSize: 20,
      offscreenArrowDistance: 20,
      offscreenArrowColor: [1, 1, 1, 0.8],
      offscreenArrowArmedColor: [1, 0, 0, 1],
      offscreenArrowGradient: false,
      offscreenArrowFarDistance: 100,
      offscreenArrowCloseDistance: 50,
      offscreenArrowNearDistance: 25,
      offscreenArrowDangerDistance: 10,
      offscreenArrowShowDistance: true,
      showSpectatorList: false,
      showHeadCircle: false,
      headCircleSize: 8,
      headCircleType: "CIRCLE",
      chinaHat: false,
      chinaHatSize: 1.0,
      followingLine: false,
      followingLineThickness: 2.0,
      followingLineLength: 10,
      notificationDamage: false,
      showStats: false,
      showStatsHealth: true,
      showStatsArmor: true,
      statsPosition: "TOP_LEFT",
      statsBarWidth: 200,
      statsBarHeight: 20,
      statsTextSize: 14,
      combatTimerEnabled: false,
      combatTimerDuration: 5,
      showSkeleton: true,
    },
    damageNotification: { showBone: true, showWeapon: true, showPlayerName: true, showDistance: true, showDamageAmount: true },
    colors: {
      skeletonLine: [0, 1, 0, 1],
      playerName: [0, 1, 1, 1],
      weaponName: [1, 0, 1, 1],
      policeWeaponColor: [0.8, 0, 0.8, 1],
      distanceNear: [0.5, 0.5, 0.5, 1],
      playerIdColor: [1, 1, 1, 1],
      friendColor: [0, 1, 0, 1],
      enemyColor: [1, 0, 0, 1],
      friendDeathColor: [0, 0.5, 0, 1],
      enemyDeathColor: [0.5, 0, 0, 1],
      deadColor: [0.3, 0.5, 1.0, 0.7],
      box3d: [1, 1, 1, 0.8],
      boxVisibleColor: [1, 1, 1, 0.8],
      boxNotVisibleColor: [1, 0.5, 0.8, 0.8],
      healthBarHigh: [0, 0.98, 0, 1],
      healthBarMed: [1, 1, 0, 1],
      healthBarLow: [1, 0.5, 0, 1],
      healthBarCrit: [1, 0, 0, 1],
      healthBarDead: [0.5, 0.5, 0.5, 1],
      armorBar: [0.3, 0.5, 1, 1],
      healthBarText: [1, 1, 1, 1],
      armorBarText: [0.6, 0.85, 1, 1],
      adminColor: [0.8, 0, 0.8, 1],
      visibleColor: [0, 1, 0, 1],
      notVisibleColor: [1, 0.5, 0.8, 0.7],
      invisibleColor: [1, 1, 0, 1],
      distanceMid: [1, 1, 0.3, 1],
      distanceFar: [0.3, 1, 0.3, 1],
      distanceVfar: [0.3, 0.3, 1, 1],
      snaplineFriendColor: [0, 1, 0, 1],
      snaplineEnemyColor: [1, 0, 0, 1],
      snaplineFriendDeathColor: [0, 0.5, 0, 1],
      snaplineEnemyDeathColor: [0.5, 0, 0, 1],
      snaplineDeathColor: [0.5, 0.5, 0.5, 1],
      snaplineNpcColor: [1, 0.8, 0.4, 1],
      chinaHatColor: [1, 1, 1, 1],
      followingLineColor: [0, 1, 1, 1],
      statsHealthBar: [0, 1, 0, 1],
      statsArmorBar: [0, 0.7, 1, 1],
      combatTimerColor: [1, 0, 0, 1],
    },
  },
  silentAim: {
    enabled: true,
    targetPlayers: true,
    targetNPCs: false,
    ignoreDead: true,
    targetFriends: false,
    onlyVisible: false,
    forceDriver: false,
    drawFov: true,
    targetFov: false,
    disableTargetRainbow: false,
    fov: 100,
    fovWidth: 150,
    fovHeight: 150,
    fovUseEllipse: false,
    maxRange: 250,
    respectWeaponRange: true,
    usePrediction: true,
    missChance: 0,
    magicBullet: false,
    fovColor: [1, 1, 1, 0.35],
    useDeathzone: false,
    deathzoneFov: 30,
    drawDeathzone: false,
    deathzoneColor: [1, 0, 0, 0.5],
    dynamicFovEnabled: false,
    dynamicFov10m: 200,
    dynamicFov20m: 150,
    dynamicFov30m: 120,
    dynamicFov50m: 100,
    dynamicFov100m: 80,
    dynamicFov150m: 60,
    dynamicFovDefault: 50,
    targetPriority: 0,
    hotkey: 5,
    hotkeyToggleMode: false,
    pauseKey: 0,
    bones: { head: true, neck: true, chest: true, pelvis: true, shoulders: true, arms: true, legs: true, feet: true },
    overrideTargetBone: false,
    targetBoneType: "LINE",
    lineToBoneColor: [1, 0, 0, 0.8],
    lineToBoneThickness: 2.0,
    dotOnBoneColor: [1, 0, 0, 1.0],
    dotOnBoneSize: 8,
  },
  vehicleTireSilent: {
    enabled: false,
    activationKey: 0,
    activationToggleMode: false,
    fovRadius: 200,
    maxRange: 300,
    drawFov: false,
    drawTireMarkers: false,
    useRainbowTarget: false,
    fovColor: [1, 1, 1, 0.35],
    tireMarkerColor: [0, 0.5, 1, 1],
  },
  aimbot: {
    enabled: false,
    activation_key: 0,
    toggle_mode: false,
    fov: 100,
    draw_fov: true,
    fov_color: [1, 1, 1, 0.35],
    max_range: 250,
    smoothing_horizontal: 0,
    smoothing_vertical: 0,
    target_players: true,
    target_npcs: false,
    only_visible: false,
    target_dead: false,
    closest_to_crosshair: true,
    bones: { head: true, neck: true, chest: true, pelvis: false, shoulders: true, arms: true, legs: true, feet: true },
    target_switch_delay: 200,
    manual_input_detection: true,
    use_third_person: true,
    dynamic_fov_enabled: false,
    dynamic_fov_10m: 200,
    dynamic_fov_20m: 150,
    dynamic_fov_30m: 120,
    dynamic_fov_50m: 100,
    dynamic_fov_100m: 80,
    dynamic_fov_150m: 60,
    dynamic_fov_default: 50,
    dynamic_smoothing_enabled: false,
    dynamic_smoothing_horizontal_10m: 5,
    dynamic_smoothing_horizontal_20m: 10,
    dynamic_smoothing_horizontal_30m: 15,
    dynamic_smoothing_horizontal_50m: 25,
    dynamic_smoothing_horizontal_100m: 35,
    dynamic_smoothing_horizontal_150m: 45,
    dynamic_smoothing_horizontal_default: 60,
    dynamic_smoothing_vertical_10m: 5,
    dynamic_smoothing_vertical_20m: 10,
    dynamic_smoothing_vertical_30m: 15,
    dynamic_smoothing_vertical_50m: 25,
    dynamic_smoothing_vertical_100m: 35,
    dynamic_smoothing_vertical_150m: 45,
    dynamic_smoothing_vertical_default: 60,
  },
  performance: { optimizeRendering: false, reducedEffects: false, updateRate: 60, maxTargets: 50, playerNamesRefreshInterval: 250 },
  vehicleEsp: {
    enabled: false,
    showEmptyVehicles: true,
    showOccupiedVehicles: true,
    showModelName: true,
    showDistance: true,
    showLockStatus: false,
    showLicensePlate: false,
    showLonglightbarText: true,
    highlightLonglightbars: true,
    highlightEmergencyVehicles: true,
    showHealthBar: false,
    displayMode: "1",
    maxDistance: 500,
    dotSize: 5,
    boxThickness: 2,
    textOutline: true,
    textOutlineThickness: 1,
    boxOutline: true,
    boxOutlineThickness: 1,
    emptyVehicleColor: [0.3, 0.7, 1, 1],
    occupiedVehicleColor: [1, 0.3, 0.3, 1],
    emergencyVehicleColor: [1, 0, 0, 1],
    dotColor: [1, 1, 1, 0.8],
    distanceColor: [0.7, 0.7, 0.7, 1],
    showSnaplines: true,
    snaplinePosition: "2",
    snaplineThickness: 2,
    snaplineColor: [1, 1, 1, 1],
    useDistanceColors: false,
    distanceColorNear: [1, 0.3, 0.3, 1],
    distanceColorMid: [1, 1, 0.3, 1],
    distanceColorFar: [0.3, 1, 0.3, 1],
  },
  teleport: { coordX: 0, coordY: 0, coordZ: 0, savedX: 0, savedY: 0, savedZ: 0 },
  config: { name: "Default Config" },
  debug: { showFPS: false, showMemoryUsage: false, verboseLogging: false },
  self: {
    enabled: false,
    healEnabled: false,
    healKey: "72",
    healAmount: 100,
    autoHeal: false,
    autoHealAmount: 5,
    autoHealInterval: 1.0,
    godmodeEnabled: false,
    noclipEnabled: false,
    noclipSpeed: 1.0,
    superSpeed: 1.0,
    noRecoil: false,
    noSpread: false,
    damageModifier: 1.0,
    invisibleEnabled: false,
    invisibleKey: 73,
    noReload: false,
    infiniteAmmo: false,
    maxAmmo: false,
    damageBoost: false,
    damageAmount: 1.0,
    weaponDamageBoost: false,
    weaponDamageMultiplier: 1.0,
    meleeDamageBoost: false,
    meleeDamageMultiplier: 1.0,
    customSpeedEnabled: false,
    runSpeed: 1.0,
    swimSpeed: 1.0,
    overrideFov: false,
    cameraFov: 90,
    healingInCover: false,
    legitGodmode: false,
    removeBlood: false,
    fake_lag_enabled: false,
    fake_lag_key: 76,
    seatbelt: false,
    antiCrasheffect: false,
    noCollision: false,
    antiAimEnabled: false,
    antiAimKey: 0,
    bypassPassiveModeUsers: false,
    peekAssistEnabled: false,
    peekSaveKey: 75,
    peekTeleportKey: 76,
    peekTeleportDelay: 100,
  },
  freecam: { enabled: false, toggleKey: 112, moveSpeed: 1.0, fastSpeedMultiplier: 3.0 },
  vehicle: {
    enabled: false,
    vehicleGodmode: false,
    vehicleRepairKey: 0,
    unlockClosedVehicle: false,
    unlockVehicleKey: 0,
    stealCar: false,
    primaryColor: [1, 0, 0, 1],
    secondaryColor: [0, 0, 0, 1],
    hornBoost: false,
    hornBoostValue: 50.0,
  },
  friendList: { friends: [], enemies: [], friendNames: [], enemyNames: [] },
  hardware: {
    kmbox: { enabled: false, port: "AUTO", baudrate: "115200", connected: false },
    kmnet: { enabled: false, ip: "192.168.2.188", port: "10086", mac: "AABBCCDDEEFF", connected: false },
    makcu: { enabled: false, port: "AUTO", connected: false },
    ferrum: { enabled: false, connectionType: "legacy", port: "AUTO", ip: "127.0.0.1", softwarePort: "8080", pollingRate: "8000", dpiPassthrough: true, connected: false },
  },
  customWeaponLabels: {},
  policeWeapons: {},
}

export type ServerToBrowserMessage =
  | { type: "auth_ok"; config: DashboardConfig }
  | { type: "auth_fail"; reason: string }
  | { type: "cheat_status"; online: boolean }
  | { type: "config"; config: DashboardConfig }
  | { type: "auth_response"; success: boolean; daysRemaining?: number }

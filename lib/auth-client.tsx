const mockSession = {
  data: {
    user: {
      id: "mock-user-id",
      email: "max.mustermann@example.com",
      name: "Max Mustermann",
      emailVerified: true,
      image: null as string | null,
    },
    session: {
      id: "mock-session-id",
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24),
    },
  },
  isPending: false,
  error: null as { message: string } | null,
};

export function useSession() {
  return mockSession;
}

export const signIn = {
  email: async (_params: { email: string; password: string }) => ({
    data: mockSession.data,
    error: null as { message: string } | null,
  }),
};

export const signUp = {
  email: async (_params: {
    email: string;
    password: string;
    name: string;
  }) => ({
    data: mockSession.data,
    error: null as { message: string } | null,
  }),
};

export const signOut = async () => ({
  error: null as { message: string } | null,
});

export async function forgetPassword(_params: {
  email: string;
  redirectTo: string;
}) {
  return { error: null as { message: string } | null };
}

export async function resetPassword(_params: {
  newPassword: string;
  token: string;
}) {
  return { error: null as { message: string } | null };
}

export async function sendVerificationEmail(_params: { email: string }) {
  return { error: null as { message: string } | null };
}

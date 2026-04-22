import { create } from "zustand"
import { ApiError } from "@/services/client"
import type { User } from "@/lib/schemas/api"

// ── Helpers ───────────────────────────────────────────────────
export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message
  if (error instanceof Error) return error.message
  return "Something went wrong."
}

// ── Types ─────────────────────────────────────────────────────
interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isBootstrapping: boolean
  error: string | null

  setUser: (user: User) => void
  clearAuth: () => void
  setError: (error: string | null) => void
  setBootstrapping: (value: boolean) => void
  checkAuth: () => Promise<void>
}

// ── Bootstrap dedup ───────────────────────────────────────────
let bootstrapRequest: Promise<void> | null = null

// ── Store ─────────────────────────────────────────────────────
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isBootstrapping: true,
  error: null,

  setUser: (user) => set({ user, isAuthenticated: true, error: null }),

  clearAuth: () => set({ user: null, isAuthenticated: false }),

  setError: (error) => set({ error }),

  setBootstrapping: (value) => set({ isBootstrapping: value }),

  checkAuth: async () => {
    if (bootstrapRequest) return bootstrapRequest

    set({ isBootstrapping: true })

    bootstrapRequest = (async () => {
      try {
        // still calls the api function directly — this is app
        // initialization, not a user-triggered action
        const { fetchCurrentUser } = await import("@/services/auth")
        const response = await fetchCurrentUser()
        set({ user: response.user, isAuthenticated: true, error: null })
      } catch (error) {
        set({
          user: null,
          isAuthenticated: false,
          error:
            error instanceof ApiError && error.status !== 401
              ? getErrorMessage(error)
              : null,
        })
      } finally {
        set({ isBootstrapping: false })
        bootstrapRequest = null
      }
    })()

    return bootstrapRequest
  },
}))

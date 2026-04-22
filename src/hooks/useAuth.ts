// hooks/useAuth.ts
import { useAuthStore } from "@/stores/authStore"

export function useAuth() {
  const user = useAuthStore((state) => state.user)
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const isBootstrapping = useAuthStore((state) => state.isBootstrapping)

  return { user, isAuthenticated, isBootstrapping }
}

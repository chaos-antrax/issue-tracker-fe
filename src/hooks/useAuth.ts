import { useAuthStore } from "@/stores/authStore"
import { useShallow } from "zustand/react/shallow"

export function useAuth() {
  return useAuthStore(
    useShallow((state) => ({
      user: state.user,
      isAuthenticated: state.isAuthenticated,
      isBootstrapping: state.isBootstrapping,
      error: state.error,
    }))
  )
}

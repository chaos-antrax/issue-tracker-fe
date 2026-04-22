import { useMutation } from "@tanstack/react-query"
import { loginUser, registerUser, logoutUser } from "@/services/auth"
import { useAuthStore } from "@/stores/authStore"
import { getErrorMessage } from "@/stores/authStore"
import type { LoginFormData, RegisterFormData } from "@/lib/schemas/forms"

export function useLogin() {
  return useMutation({
    mutationFn: (payload: LoginFormData) => loginUser(payload),
    onMutate: () => {
      useAuthStore.setState({ error: null })
    },
    onSuccess: (data) => {
      useAuthStore.setState({
        user: data.user,
        isAuthenticated: true,
        error: null,
      })
    },
    onError: (error) => {
      useAuthStore.setState({
        user: null,
        isAuthenticated: false,
        error: getErrorMessage(error),
      })
    },
  })
}

export function useRegister() {
  return useMutation({
    mutationFn: (payload: RegisterFormData) => registerUser(payload),
    onMutate: () => {
      useAuthStore.setState({ error: null })
    },
    onSuccess: (data) => {
      useAuthStore.setState({
        user: data.user,
        isAuthenticated: true,
        error: null,
      })
    },
    onError: (error) => {
      useAuthStore.setState({
        user: null,
        isAuthenticated: false,
        error: getErrorMessage(error),
      })
    },
  })
}

export function useLogout() {
  return useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      useAuthStore.setState({ user: null, isAuthenticated: false, error: null })
    },
  })
}

import React from "react"
import { Navigate } from "react-router-dom"
import { useAuthStore } from "@/stores/authStore"

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const isBootstrapping = useAuthStore((state) => state.isBootstrapping)

  if (isBootstrapping) return <p>Loading...</p>
  if (!isAuthenticated) return <Navigate to="/login" replace />

  return <>{children}</>
}

export default ProtectedRoute

import React from "react"
import { Navigate } from "react-router-dom"
import { useAuth } from "@/hooks/useAuth"

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isBootstrapping } = useAuth()

  if (isBootstrapping) return <p>Loading...</p>
  if (!isAuthenticated) return <Navigate to="/login" replace />

  return <>{children}</>
}

export default ProtectedRoute

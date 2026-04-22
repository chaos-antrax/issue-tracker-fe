import { Outlet } from "react-router-dom"
import { useEffect } from "react"
import { useAuthStore } from "@/stores/authStore"
import { TooltipProvider } from "@/components/ui/tooltip"

const AuthLayout = () => {
  const checkAuth = useAuthStore((state) => state.checkAuth)

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  return (
    <TooltipProvider>
      <main className="h-full grid-cols-12 bg-secondary xl:grid xl:px-10">
        <div className="col-span-9"></div>
        <div className="col-span-3">
          <Outlet />
        </div>
      </main>
    </TooltipProvider>
  )
}

export default AuthLayout

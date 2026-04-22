import { Outlet } from "react-router-dom"
import { useEffect } from "react"
import { useAuthStore } from "@/stores/authStore"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router-dom"

const AuthLayout = () => {
  const checkAuth = useAuthStore((state) => state.checkAuth)
  const navigate = useNavigate()

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  return (
    <TooltipProvider>
      <main className="h-full grid-cols-12 bg-secondary xl:grid xl:px-10">
        <button
          className="absolute top-10 left-10 z-100 flex cursor-pointer items-center justify-center rounded-full bg-white p-2 shadow-lg duration-200"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft />
        </button>
        <div className="col-span-9"></div>
        <div className="col-span-3">
          <Outlet />
        </div>
      </main>
    </TooltipProvider>
  )
}

export default AuthLayout

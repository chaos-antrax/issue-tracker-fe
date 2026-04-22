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
        <div className="absolute -top-70 -left-70 hidden h-140 w-140 bg-primary lg:block dark:hidden" />
        <div className="absolute top-40 left-40 hidden h-140 w-140 bg-white lg:block dark:hidden" />

        <button
          className="absolute top-10 left-10 z-100 flex cursor-pointer items-center justify-center rounded-full bg-white p-2 shadow-lg duration-200 dark:bg-[#0c0c09]"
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

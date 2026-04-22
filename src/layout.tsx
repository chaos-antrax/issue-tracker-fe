import { Outlet } from "react-router-dom"

import { useEffect } from "react"
import { useAuthStore } from "@/stores/authStore"
import Header from "./components/Header"

const Layout = () => {
  const checkAuth = useAuthStore((state) => state.checkAuth)

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  return (
    <div>
      <div className="sticky top-0 z-50">
        <Header />
      </div>
      <main className="bg-secondary">
        {/* Child components (Home/About) will render here */}
        <Outlet />
      </main>
    </div>
  )
}

export default Layout

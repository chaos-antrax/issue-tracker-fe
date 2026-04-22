import { Outlet, Link } from "react-router-dom"

import { useEffect } from "react"
import { useAuthStore } from "@/stores/authStore"

const Layout = () => {
  const checkAuth = useAuthStore((state) => state.checkAuth)

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  return (
    <div>
      <nav className="flex gap-4 p-4">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </nav>
      <main>
        {/* Child components (Home/About) will render here */}
        <Outlet />
      </main>
    </div>
  )
}

export default Layout

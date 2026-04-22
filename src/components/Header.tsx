import { Link } from "react-router-dom"
import { useAuth } from "@/hooks/useAuth"
import { useLogout } from "@/hooks/auth"
import { useNavigate } from "react-router-dom"

const tabs = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Login", href: "/login" },
  { name: "Register", href: "/register" },
]

const Header = () => {
  const { isAuthenticated, user } = useAuth()
  const { mutate: logout, isPending } = useLogout()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => navigate("/login"),
    })
  }

  return (
    <div className="flex justify-between bg-transparent p-6 shadow-lg backdrop-blur-lg">
      <Link to="/">
        <h1 className="cursor-pointer text-xl">Issue Tracker</h1>
      </Link>
      <div className="flex gap-10">
        {isAuthenticated ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <button
              className="cursor-pointer"
              onClick={handleLogout}
              disabled={isPending}
            >
              {isPending ? "Signing out..." : "Sign out"}
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </div>
  )
}

export default Header

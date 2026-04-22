import { Link, useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "@/hooks/useAuth"
import { useLogout } from "@/hooks/auth"
import HeaderButton from "./ui/headerButton"

const Header = () => {
  const { isAuthenticated } = useAuth()
  const { mutate: logout, isPending } = useLogout()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => navigate("/"),
    })
  }

  return (
    <div className="grid grid-cols-12 justify-between bg-transparent shadow-lg backdrop-blur-lg">
      <Link to="/" className="col-span-10 p-6">
        <h1 className="cursor-pointer text-xl">Issue Tracker</h1>
      </Link>
      <div className="col-span-2 flex">
        {isAuthenticated ? (
          <>
            <HeaderButton
              label="Dashboard"
              href="/dashboard"
              isActive={pathname === "/dashboard"}
            />
            <button
              className="h-full w-full cursor-pointer border-l border-gray-100 duration-200 hover:bg-secondary disabled:opacity-50"
              onClick={handleLogout}
              disabled={isPending}
            >
              {isPending ? "Signing out..." : "Sign out"}
            </button>
          </>
        ) : (
          <>
            <HeaderButton
              label="Login"
              href="/login"
              isActive={pathname === "/login"}
            />
            <HeaderButton
              label="Register"
              href="/register"
              isActive={pathname === "/register"}
            />
          </>
        )}
      </div>
    </div>
  )
}

export default Header

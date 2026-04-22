import { Link, useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "@/hooks/useAuth"
import { useLogout } from "@/hooks/auth"
import HeaderButton from "./ui/HeaderButton"
import { MenuIcon } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTrigger,
} from "./ui/sheet"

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
    <div className="flex grid-cols-12 justify-between bg-transparent shadow-lg backdrop-blur-lg md:grid">
      <Link to="/" className="col-span-10 p-6">
        <h1 className="cursor-pointer font-heading text-xl">Issue Tracker</h1>
      </Link>
      <div className="flex p-6 md:hidden">
        <Sheet>
          <SheetTrigger>
            <button>
              <MenuIcon />
            </button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              {/* <SheetTitle>
                <div className="mt-10 flex items-end justify-end font-heading">
                  Issue Tracker
                </div>
              </SheetTitle> */}
            </SheetHeader>
            <div className="flex-flex-col mt-6 items-end justify-end gap-4">
              {isAuthenticated ? (
                <>
                  <HeaderButton
                    label="Dashboard"
                    href="/dashboard"
                    isActive={pathname === "/dashboard"}
                  />
                  <button
                    className="flex h-full w-full items-center justify-end border-gray-100 px-10 py-2 font-heading text-xl font-medium uppercase duration-200 hover:bg-secondary md:justify-center md:px-0 md:py-0 md:text-base"
                    onClick={handleLogout}
                    disabled={isPending}
                  >
                    {isPending ? "Signing out..." : "SIGN OUT"}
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
            <SheetFooter className="items-center font-light text-black/80">
              Issue Tracker - 2026
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
      <div className="col-span-2 hidden md:flex">
        {isAuthenticated ? (
          <>
            <HeaderButton
              label="Dashboard"
              href="/dashboard"
              isActive={pathname === "/dashboard"}
            />
            <button
              className="h-full w-full cursor-pointer border-l border-gray-100 font-heading capitalize duration-200 hover:bg-secondary disabled:opacity-50 dark:border-accent"
              onClick={handleLogout}
              disabled={isPending}
            >
              {isPending ? "Signing out..." : "SIGN OUT"}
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

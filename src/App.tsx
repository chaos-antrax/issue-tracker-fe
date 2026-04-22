import { Button } from "@/components/ui/button"
import { useAuth } from "./hooks/useAuth"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

export function App() {
  const { isAuthenticated, user } = useAuth()

  return (
    <div className="flex h-screen overflow-hidden p-6 xl:p-16">
      <div className="flex max-w-2xl min-w-0 flex-col gap-4 text-sm leading-loose">
        <div className="space-y-10">
          {isAuthenticated ? (
            <>
              <h1 className="font-sans text-4xl font-medium xl:text-7xl">
                Welcome back, {user?.name}!
              </h1>
              <p className="text-lg">
                Head to your dashboard to start managing your issues.
              </p>
            </>
          ) : (
            <h1 className="font-sans text-4xl font-medium xl:text-7xl">
              Ship fixes with less drift and faster decisions.
            </h1>
          )}

          {isAuthenticated ? (
            <Link to="/dashboard">
              <Button className="mt-2 flex gap-6 p-6">
                Dashboard <ArrowRight />
              </Button>
            </Link>
          ) : (
            <Link to="/register">
              <Button className="mt-2">Get Started</Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default App

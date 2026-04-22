import { Button } from "@/components/ui/button"
import { useAuth } from "./hooks/useAuth"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import image from "@/assets/images/image_sm.png"
import image2 from "@/assets/images/image_xl.png"

export function App() {
  const { isAuthenticated, user } = useAuth()

  return (
    <div className="relative flex h-screen overflow-hidden p-6 xl:p-16">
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
          <div className="flex w-full xl:absolute">
            <img
              src={image2}
              className="-top-10 right-64 rounded shadow-xl xl:absolute xl:max-h-[50vh]"
            />
            <img
              src={image}
              className="absolute -top-60 right-30 hidden rounded shadow-xl xl:block"
            />
          </div>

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
          <p className="mt-16 max-w-xl text-base tracking-wide">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. <br /> <br />
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
          </p>
        </div>
      </div>
    </div>
  )
}

export default App

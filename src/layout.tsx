import { Outlet, Link } from "react-router-dom"

const Layout = () => {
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

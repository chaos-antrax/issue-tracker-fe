import { useNavigate } from "react-router-dom"
import { useAuthStore } from "@/stores/authStore"
import { useLogout } from "@/hooks/auth"

const Dashboard = () => {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const { mutate: logout, isPending } = useLogout()

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => navigate("/login"),
    })
  }
  return (
    <div style={{ padding: "48px 16px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>Dashboard</h1>
        <button onClick={handleLogout} disabled={isPending}>
          {isPending ? "Signing out..." : "Sign out"}
        </button>
      </div>

      <p>Welcome back, {user?.name}</p>
      <p style={{ color: "gray" }}>{user?.email}</p>
    </div>
  )
}

export default Dashboard

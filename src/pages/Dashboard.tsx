import { useNavigate } from "react-router-dom"
import { useAuthStore } from "@/stores/authStore"
import { useLogout } from "@/hooks/auth"
import { IssueList } from "@/components/dashboard/IssueList"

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
    <div style={{ padding: "24px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h1 style={{ margin: 0 }}>Dashboard</h1>
          <p style={{ color: "gray", margin: "4px 0 0" }}>{user?.email}</p>
        </div>
        <button onClick={handleLogout} disabled={isPending}>
          {isPending ? "Signing out..." : "Sign out"}
        </button>
      </div>

      <hr />

      <IssueList />
    </div>
  )
}

export default Dashboard

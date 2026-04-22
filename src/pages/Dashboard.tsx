import { useAuth } from "@/hooks/useAuth"
import { IssueList } from "@/components/dashboard/IssueList"
import { Separator } from "@/components/ui/separator"

const Dashboard = () => {
  const { user } = useAuth()

  return (
    <div className="min-h-screen space-y-4 bg-secondary px-4 py-8 md:p-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl">Dashboard - Issues</h1>
          <p className="m-0 text-gray-500">{user?.email}</p>
        </div>
      </div>
      <Separator />
      <IssueList />
    </div>
  )
}

export default Dashboard

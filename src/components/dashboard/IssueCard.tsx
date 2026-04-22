import type { Issue } from "@/lib/schemas/api"

interface IssueCardProps {
  issue: Issue
  onEdit: (issue: Issue) => void
  onDelete: (issue: Issue) => void
}

export function IssueCard({ issue, onEdit, onDelete }: IssueCardProps) {
  return (
    <div style={{ padding: "12px", borderBottom: "1px solid #e5e7eb" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <p style={{ fontWeight: "bold", margin: 0 }}>{issue.title}</p>
        <span style={{ fontSize: "12px", color: "gray" }}>{issue.status}</span>
      </div>

      <p style={{ margin: "4px 0", color: "gray", fontSize: "14px" }}>
        {issue.description}
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "8px",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "12px",
            fontSize: "12px",
            color: "gray",
          }}
        >
          <span>Priority: {issue.priority}</span>
          <span>Severity: {issue.severity}</span>
          <span>By: {issue.createdBy.name}</span>
          <span>{new Date(issue.createdAt).toLocaleDateString()}</span>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button onClick={() => onEdit(issue)}>Edit</button>
          <button onClick={() => onDelete(issue)}>Delete</button>
        </div>
      </div>
    </div>
  )
}

import { useState } from "react"
import {
  useIssues,
  useCreateIssue,
  useUpdateIssue,
  useDeleteIssue,
} from "@/hooks/issues"
import { IssueCard } from "./IssueCard"
import { IssueFilters } from "./IssueFilters"
import { IssueForm } from "./IssueForm"
import { DeleteIssueDialog } from "./DeleteIssueDialog"
import type { IssueFilters as IssueFiltersType } from "@/lib/schemas/forms"
import type { IssueFormData } from "@/lib/schemas/forms"
import type { Issue } from "@/lib/schemas/api"

type ActiveView =
  | { mode: "list" }
  | { mode: "create" }
  | { mode: "edit"; issue: Issue }
  | { mode: "delete"; issue: Issue }

export function IssueList() {
  const [filters, setFilters] = useState<Partial<IssueFiltersType>>({
    page: 1,
    limit: 10,
    sortBy: "createdAt",
    sortOrder: "desc",
  })

  const [view, setView] = useState<ActiveView>({ mode: "list" })

  const { data, isLoading, isError } = useIssues(filters)
  const { mutate: createIssue, isPending: isCreating } = useCreateIssue()
  const { mutate: updateIssue, isPending: isUpdating } = useUpdateIssue(
    view.mode === "edit" ? view.issue._id : ""
  )
  const { mutate: deleteIssue, isPending: isDeleting } = useDeleteIssue()

  const handleCreate = (data: IssueFormData) => {
    createIssue(data, { onSuccess: () => setView({ mode: "list" }) })
  }

  const handleUpdate = (data: IssueFormData) => {
    if (view.mode !== "edit") return
    updateIssue(data, { onSuccess: () => setView({ mode: "list" }) })
  }

  const handleDelete = () => {
    if (view.mode !== "delete") return
    deleteIssue(view.issue._id, { onSuccess: () => setView({ mode: "list" }) })
  }

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page }))
  }

  // ── Create View ───────────────────────────────────────────
  if (view.mode === "create") {
    return (
      <div>
        <h2>Create Issue</h2>
        <IssueForm
          onSubmit={handleCreate}
          onCancel={() => setView({ mode: "list" })}
          isPending={isCreating}
          submitLabel="Create Issue"
        />
      </div>
    )
  }

  // ── Edit View ─────────────────────────────────────────────
  if (view.mode === "edit") {
    return (
      <div>
        <h2>Edit Issue</h2>
        <IssueForm
          defaultValues={view.issue}
          onSubmit={handleUpdate}
          onCancel={() => setView({ mode: "list" })}
          isPending={isUpdating}
          submitLabel="Save Changes"
        />
      </div>
    )
  }

  // ── List View ─────────────────────────────────────────────
  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ margin: 0 }}>Issues</h2>
        <button onClick={() => setView({ mode: "create" })}>New Issue</button>
      </div>

      <IssueFilters filters={filters} onChange={setFilters} />

      {isLoading && <p>Loading issues...</p>}
      {isError && <p>Failed to load issues.</p>}
      {!isLoading && !isError && !data?.issues.length && (
        <p>No issues found.</p>
      )}

      {data?.issues.map((issue) => (
        <IssueCard
          key={issue._id}
          issue={issue}
          onEdit={(issue) => setView({ mode: "edit", issue })}
          onDelete={(issue) => setView({ mode: "delete", issue })}
        />
      ))}

      {view.mode === "delete" && (
        <DeleteIssueDialog
          issueTitle={view.issue.title}
          onConfirm={handleDelete}
          onCancel={() => setView({ mode: "list" })}
          isPending={isDeleting}
        />
      )}

      {data && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px 0",
          }}
        >
          <span style={{ fontSize: "14px", color: "gray" }}>
            Page {data.meta.page} of {data.meta.totalPages} — {data.meta.total}{" "}
            total issues
          </span>
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              onClick={() => handlePageChange(data.meta.page - 1)}
              disabled={data.meta.page <= 1}
            >
              Previous
            </button>
            <button
              onClick={() => handlePageChange(data.meta.page + 1)}
              disabled={!data.meta.hasNextPage}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

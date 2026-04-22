import { Plus, Search } from "lucide-react"

import { IssueBoardDialogs } from "./IssueBoardDialogs"
import { IssueCard } from "@/components/dashboard/IssueCard"
import { IssueFilters } from "@/components/dashboard/IssueFilters"
import StatsCard from "@/components/dashboard/StatsCard"
import { Button } from "@/components/ui/button"
import { useIssueBoard } from "@/hooks/useIssueBoard"

export function IssueList() {
  const board = useIssueBoard()

  const stats = [
    { title: "Total", value: board.issueCounts.total },
    { title: "Open", value: board.issueCounts.open },
    { title: "In Progress", value: board.issueCounts.inProgress },
    { title: "Resolved", value: board.issueCounts.resolved },
    { title: "Closed", value: board.issueCounts.closed },
  ]

  return (
    <section className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat) => (
          <StatsCard key={stat.title} title={stat.title} value={stat.value} />
        ))}
      </div>

      <IssueFilters
        filters={board.filters}
        isFetching={board.isFetching}
        onFilterChange={board.handleFilterChange}
        onRefresh={() => void board.refreshIssues()}
        onReset={board.resetFilters}
        onSearchChange={board.setSearchInput}
        searchValue={board.searchInput}
        totalIssues={board.issueCounts.total}
      />

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Search className="size-4" />
          <span>
            Page {board.data?.meta.page ?? board.filters.page ?? 1} of{" "}
            {board.data?.meta.totalPages ?? 1}
          </span>
        </div>
        <Button type="button" onClick={board.openCreateDialog}>
          <Plus className="size-4" />
          New issue
        </Button>
      </div>

      {board.isLoading ? (
        <div className="border border-dashed border-border/70 bg-background/80 p-10 text-sm text-muted-foreground">
          Loading issues...
        </div>
      ) : board.isError ? (
        <div className="border border-destructive/20 bg-destructive/10 p-6 text-sm text-destructive">
          {board.error instanceof Error
            ? board.error.message
            : "Failed to load issues."}
        </div>
      ) : board.data?.issues.length ? (
        <div className="space-y-4">
          {board.data.issues.map((issue) => (
            <IssueCard
              key={issue._id}
              issue={issue}
              onEdit={board.openEditDialog}
              onDelete={board.openDeleteDialog}
            />
          ))}
        </div>
      ) : (
        <div className="border border-dashed border-border/70 bg-background/80 p-10 text-center text-sm text-muted-foreground">
          No issues match the current filters. Try widening the query or create
          a new issue.
        </div>
      )}

      <div className="flex flex-col gap-4 border-t border-border/70 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {board.data?.issues.length ?? 0} of{" "}
          {board.data?.meta.total ?? 0} issues
        </p>
        <div className="flex gap-3">
          <Button
            type="button"
            disabled={!board.data || board.data.meta.page <= 1}
            variant="outline"
            onClick={() =>
              board.handleFilterChange(
                "page",
                Math.max((board.data?.meta.page ?? 1) - 1, 1)
              )
            }
          >
            Previous
          </Button>
          <Button
            type="button"
            disabled={!board.data || !board.data.meta.hasNextPage}
            variant="outline"
            onClick={() =>
              board.handleFilterChange("page", (board.data?.meta.page ?? 1) + 1)
            }
          >
            Next
          </Button>
        </div>
      </div>

      <IssueBoardDialogs
        createDefaultValues={board.createDefaultValues}
        createOpen={board.createOpen}
        deleteTarget={board.deleteTarget}
        editingDefaultValues={board.editingDefaultValues}
        editingIssue={board.editingIssue}
        isCreating={board.isCreating}
        isDeleting={board.isDeleting}
        isUpdating={board.isUpdating}
        onCreateOpenChange={(open) => {
          if (!open) {
            board.closeDialogs()
            return
          }

          board.openCreateDialog()
        }}
        onCreateSubmit={board.handleCreate}
        onDeleteOpenChange={(open) => {
          if (!open) {
            board.closeDialogs()
          }
        }}
        onDeleteSubmit={board.handleDelete}
        onEditOpenChange={(open) => {
          if (!open) {
            board.closeDialogs()
          }
        }}
        onUpdateSubmit={board.handleUpdate}
      />
    </section>
  )
}

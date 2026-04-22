import type { Issue } from "@/lib/schemas/api"
import { PencilLine, Trash2 } from "lucide-react"
import { Button } from "../ui/button"
import { cn } from "@/lib/utils"

interface IssueCardProps {
  issue: Issue
  onEdit: (issue: Issue) => void
  onDelete: (issue: Issue) => void
}

export function IssueCard({ issue, onEdit, onDelete }: IssueCardProps) {
  const badgeClassName =
    "inline-flex items-center justify-center border px-2 py-1 text-[11px] font-medium tracking-wider uppercase"

  return (
    <div className="relative border border-border/70 bg-background/80 p-4 shadow-sm transition hover:shadow-md">
      <div className="absolute top-4 right-4 flex flex-wrap gap-3">
        <Button type="button" variant="outline" onClick={() => onEdit(issue)}>
          <PencilLine className="size-4" />
          {/* Edit */}
        </Button>
        <Button
          type="button"
          variant="destructive"
          onClick={() => onDelete(issue)}
        >
          <Trash2 className="size-4" />
          {/* Delete */}
        </Button>
      </div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1 space-y-4">
          <div className="flex flex-col items-start justify-start gap-2 md:flex-row-reverse md:items-center md:justify-end">
            <p className="text-xs font-semibold tracking-[0.3em] text-muted-foreground uppercase">
              {issue.status}
            </p>
            <div className="flex flex-col gap-2 md:flex-row">
              <span
                className={cn(
                  badgeClassName,
                  issue.priority === "Critical"
                    ? "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-100"
                    : issue.priority === "High"
                      ? "border-orange-500/30 bg-orange-500/10 text-orange-700 dark:text-orange-100"
                      : issue.priority === "Medium"
                        ? "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-100"
                        : "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-100"
                )}
              >
                Priority {issue.priority}
              </span>
              <span
                className={cn(
                  badgeClassName,
                  issue.severity === "Blocker"
                    ? "border-yellow-500/30 bg-yellow-500/10 text-yellow-700 dark:text-yellow-100"
                    : issue.severity === "Critical"
                      ? "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-100"
                      : issue.severity === "Major"
                        ? "border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-100"
                        : "border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-100"
                )}
              >
                Severity {issue.severity}
              </span>
            </div>
          </div>
          <h3 className="mt-2 font-heading text-2xl leading-tight">
            {issue.title}
          </h3>
          <p className="text-md mt-3 line-clamp-2 leading-7 text-muted-foreground">
            {issue.description}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-4 text-sm text-muted-foreground">
        <div>
          <p>
            Created by:{" "}
            <span className="text-foreground">{issue.createdBy.name}</span>
          </p>
          <p className="mt-1">
            Updated by:{" "}
            <span className="text-foreground">{issue.updatedBy.name}</span>
          </p>
        </div>
        <div className="flex items-end justify-end text-right text-xs tracking-widest uppercase md:block">
          <p>{new Date(issue.updatedAt).toLocaleString()} Last updated</p>
          <p className="mt-1">
            {new Date(issue.createdAt).toLocaleDateString()} Created
          </p>
        </div>
      </div>
    </div>
  )
}

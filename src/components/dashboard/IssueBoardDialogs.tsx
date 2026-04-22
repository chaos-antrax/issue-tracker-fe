import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { DeleteIssueDialog } from "@/components/dashboard/DeleteIssueDialog"
import { IssueForm } from "@/components/dashboard/IssueForm"
import type { Issue } from "@/lib/schemas/api"
import type { IssueFormData } from "@/lib/schemas/forms"

interface IssueBoardDialogsProps {
  createOpen: boolean
  editingIssue: Issue | null
  deleteTarget: Issue | null
  createDefaultValues: IssueFormData
  editingDefaultValues?: IssueFormData
  isCreating: boolean
  isUpdating: boolean
  isDeleting: boolean
  onCreateOpenChange: (open: boolean) => void
  onEditOpenChange: (open: boolean) => void
  onDeleteOpenChange: (open: boolean) => void
  onCreateSubmit: (payload: IssueFormData) => Promise<void>
  onUpdateSubmit: (payload: IssueFormData) => Promise<void>
  onDeleteSubmit: () => Promise<void>
}

export function IssueBoardDialogs({
  createOpen,
  editingIssue,
  deleteTarget,
  createDefaultValues,
  editingDefaultValues,
  isCreating,
  isUpdating,
  isDeleting,
  onCreateOpenChange,
  onEditOpenChange,
  onDeleteOpenChange,
  onCreateSubmit,
  onUpdateSubmit,
  onDeleteSubmit,
}: IssueBoardDialogsProps) {
  return (
    <>
      <Dialog open={createOpen} onOpenChange={onCreateOpenChange}>
        <DialogContent className="max-h-[90dvh] overflow-y-scroll sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>Create issue</DialogTitle>
            <DialogDescription>
              Capture a new bug or task and put it straight on the board.
            </DialogDescription>
          </DialogHeader>
          <IssueForm
            key="create-issue"
            defaultValues={createDefaultValues}
            isPending={isCreating}
            onCancel={() => onCreateOpenChange(false)}
            onSubmit={onCreateSubmit}
            submitLabel="Create issue"
          />
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(editingIssue)}
        onOpenChange={(open) => {
          if (!open) {
            onEditOpenChange(false)
          }
        }}
      >
        <DialogContent className="sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>Edit issue</DialogTitle>
            <DialogDescription>
              Update the title, description, or workflow state for the selected
              issue.
            </DialogDescription>
          </DialogHeader>
          {editingIssue && editingDefaultValues ? (
            <IssueForm
              key={editingIssue._id}
              defaultValues={editingDefaultValues}
              isPending={isUpdating}
              onCancel={() => onEditOpenChange(false)}
              onSubmit={onUpdateSubmit}
              submitLabel="Save changes"
            />
          ) : null}
        </DialogContent>
      </Dialog>

      {deleteTarget ? (
        <DeleteIssueDialog
          open={Boolean(deleteTarget)}
          issueTitle={deleteTarget.title}
          isPending={isDeleting}
          onConfirm={onDeleteSubmit}
          onOpenChange={onDeleteOpenChange}
        />
      ) : null}
    </>
  )
}

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface DeleteIssueDialogProps {
  open: boolean
  issueTitle: string
  onConfirm: () => Promise<void> | void
  onOpenChange: (open: boolean) => void
  isPending: boolean
}

export function DeleteIssueDialog({
  open,
  issueTitle,
  onConfirm,
  onOpenChange,
  isPending,
}: DeleteIssueDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Delete this issue?</DialogTitle>
          <DialogDescription>
            This will permanently remove{" "}
            <span className="font-medium text-foreground">{issueTitle}</span>{" "}
            from the board.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isPending}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={() => void onConfirm()}
            disabled={isPending}
          >
            {isPending ? "Deleting..." : "Delete issue"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

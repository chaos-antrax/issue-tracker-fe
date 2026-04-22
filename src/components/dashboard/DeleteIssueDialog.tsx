interface DeleteIssueDialogProps {
  issueTitle: string
  onConfirm: () => void
  onCancel: () => void
  isPending: boolean
}

export function DeleteIssueDialog({
  issueTitle,
  onConfirm,
  onCancel,
  isPending,
}: DeleteIssueDialogProps) {
  return (
    <div style={{ padding: "16px", border: "1px solid #e5e7eb" }}>
      <p>
        Are you sure you want to delete <strong>{issueTitle}</strong>?
      </p>
      <p style={{ color: "gray", fontSize: "14px" }}>
        This action cannot be undone.
      </p>
      <div style={{ display: "flex", gap: "8px" }}>
        <button
          onClick={onConfirm}
          disabled={isPending}
          style={{ color: "red" }}
        >
          {isPending ? "Deleting..." : "Delete"}
        </button>
        <button onClick={onCancel}>Cancel</button>
      </div>
    </div>
  )
}

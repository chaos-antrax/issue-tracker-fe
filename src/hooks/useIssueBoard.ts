import { useEffect, useMemo, useState } from "react"
import {
  useCreateIssue,
  useDeleteIssue,
  useIssues,
  useUpdateIssue,
} from "@/hooks/issues"
import type { Issue } from "@/lib/schemas/api"
import type {
  IssueFormData,
  IssueFilters as IssueFiltersType,
} from "@/lib/schemas/forms"
import { toast } from "sonner"

const defaultFilters: Partial<IssueFiltersType> = {
  search: "",
  status: "",
  priority: "",
  severity: "",
  page: 1,
  limit: 8,
  sortBy: "createdAt",
  sortOrder: "desc",
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong."
}

function issueToFormValues(issue: Issue): IssueFormData {
  return {
    title: issue.title,
    description: issue.description,
    status: issue.status,
    priority: issue.priority,
    severity: issue.severity,
  }
}

export function useIssueBoard() {
  const [filters, setFilters] =
    useState<Partial<IssueFiltersType>>(defaultFilters)
  const [searchInput, setSearchInput] = useState(defaultFilters.search ?? "")
  const [createOpen, setCreateOpen] = useState(false)
  const [editingIssue, setEditingIssue] = useState<Issue | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Issue | null>(null)

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const trimmed = searchInput.trim()

      setFilters((current) =>
        current.search === trimmed
          ? current
          : { ...current, page: 1, search: trimmed }
      )
    }, 300)

    return () => window.clearTimeout(timeout)
  }, [searchInput])

  const issuesQuery = useIssues(filters)
  const createMutation = useCreateIssue()
  const updateMutation = useUpdateIssue(editingIssue?._id ?? "")
  const deleteMutation = useDeleteIssue()

  const issueCounts = useMemo(
    () => ({
      total: issuesQuery.data?.meta.total ?? 0,
      open: issuesQuery.data?.countsByStatus.Open ?? 0,
      inProgress: issuesQuery.data?.countsByStatus["In Progress"] ?? 0,
      resolved: issuesQuery.data?.countsByStatus.Resolved ?? 0,
      closed: issuesQuery.data?.countsByStatus.Closed ?? 0,
    }),
    [issuesQuery.data]
  )

  const handleFilterChange = <K extends keyof IssueFiltersType>(
    field: K,
    value: IssueFiltersType[K]
  ) => {
    setFilters((current) => ({
      ...current,
      [field]: value,
      page: field === "page" ? Number(value) : 1,
    }))
  }

  const resetFilters = () => {
    setSearchInput(defaultFilters.search ?? "")
    setFilters(defaultFilters)
  }

  const refreshIssues = () => issuesQuery.refetch()

  const openCreateDialog = () => {
    setEditingIssue(null)
    setDeleteTarget(null)
    setCreateOpen(true)
  }

  const openEditDialog = (issue: Issue) => {
    setCreateOpen(false)
    setDeleteTarget(null)
    setEditingIssue(issue)
  }

  const openDeleteDialog = (issue: Issue) => {
    setCreateOpen(false)
    setEditingIssue(null)
    setDeleteTarget(issue)
  }

  const closeDialogs = () => {
    setCreateOpen(false)
    setEditingIssue(null)
    setDeleteTarget(null)
  }

  const handleCreate = async (payload: IssueFormData) => {
    try {
      const response = await createMutation.mutateAsync(payload)
      toast.success("Issue created", { description: response.message })
      setCreateOpen(false)
    } catch (error) {
      toast.error("Could not create issue", {
        description: getErrorMessage(error),
      })
    }
  }

  const handleUpdate = async (payload: IssueFormData) => {
    if (!editingIssue) {
      return
    }

    try {
      const response = await updateMutation.mutateAsync(payload)
      toast.success("Issue updated", { description: response.message })
      setEditingIssue(null)
    } catch (error) {
      toast.error("Could not update issue", {
        description: getErrorMessage(error),
      })
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) {
      return
    }

    try {
      await deleteMutation.mutateAsync(deleteTarget._id)
      toast.success("Issue deleted", {
        description: `"${deleteTarget.title}" was removed from the board.`,
      })
      setDeleteTarget(null)
    } catch (error) {
      toast.error("Could not delete issue", {
        description: getErrorMessage(error),
      })
    }
  }

  return {
    filters,
    searchInput,
    setSearchInput,
    issueCounts,
    data: issuesQuery.data,
    isLoading: issuesQuery.isLoading,
    isError: issuesQuery.isError,
    error: issuesQuery.error,
    isFetching: issuesQuery.isFetching,
    refreshIssues,
    resetFilters,
    handleFilterChange,
    createOpen,
    editingIssue,
    deleteTarget,
    openCreateDialog,
    openEditDialog,
    openDeleteDialog,
    closeDialogs,
    handleCreate,
    handleUpdate,
    handleDelete,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    createDefaultValues: {
      title: "",
      description: "",
      status: "Open",
      priority: "Medium",
      severity: "Major",
    } satisfies IssueFormData,
    editingDefaultValues: editingIssue
      ? issueToFormValues(editingIssue)
      : undefined,
  }
}

export { defaultFilters }

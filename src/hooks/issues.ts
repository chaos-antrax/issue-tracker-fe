import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import {
  getIssues,
  getSingleIssue,
  createIssue,
  updateIssue,
  deleteIssue,
} from "@/services/issues"
import type { IssueFilters, IssueFormData } from "@/lib/schemas/forms"

// query keys

export const issueKeys = {
  all: ["issues"] as const,
  list: (filters: Partial<IssueFilters>) =>
    ["issues", "list", filters] as const,
  detail: (id: string) => ["issues", "detail", id] as const,
}

// queries

export function useIssues(filters: Partial<IssueFilters>) {
  return useQuery({
    queryKey: issueKeys.list(filters),
    queryFn: ({ signal }) => getIssues(filters, signal),
  })
}

export function useIssue(issueId: string) {
  return useQuery({
    queryKey: issueKeys.detail(issueId),
    queryFn: ({ signal }) => getSingleIssue(issueId, signal),
    enabled: Boolean(issueId),
  })
}

// mutations

export function useCreateIssue() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: IssueFormData) => createIssue(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: issueKeys.all })
    },
  })
}

export function useUpdateIssue(issueId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: Partial<IssueFormData>) =>
      updateIssue(issueId, payload),
    onSuccess: (data) => {
      queryClient.setQueryData(issueKeys.detail(issueId), data)
      queryClient.invalidateQueries({ queryKey: issueKeys.all })
    },
  })
}

export function useDeleteIssue() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (issueId: string) => deleteIssue(issueId),
    onSuccess: (_, issueId) => {
      queryClient.removeQueries({ queryKey: issueKeys.detail(issueId) })
      queryClient.invalidateQueries({ queryKey: issueKeys.all })
    },
  })
}

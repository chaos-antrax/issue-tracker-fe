import { z } from "zod"

import { apiRequest } from "./client"
import type { IssueFilters } from "@/lib/schemas/forms"
import {
  IssueListResponseSchema,
  IssueMutationSchema,
  IssueSchema,
} from "@/lib/schemas/api"
import type { IssueFormData } from "@/lib/schemas/forms"

export async function getIssues(
  filters: Partial<IssueFilters>,
  signal?: AbortSignal
) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(filters)) {
    if (value !== "" && value !== undefined && value !== null) {
      params.set(key, String(value))
    }
  }
  const query = params.toString()
  const data = await apiRequest(
    `/api/issues${query ? `?${query}` : ""}`,
    {},
    signal
  )
  return IssueListResponseSchema.parse(data)
}

export async function getSingleIssue(issueId: string, signal?: AbortSignal) {
  const data = await apiRequest(`/api/issues/${issueId}`, {}, signal)
  return z.object({ issue: IssueSchema }).parse(data)
}

export async function createIssue(payload: IssueFormData) {
  const data = await apiRequest("/api/issues", {
    method: "POST",
    body: JSON.stringify(payload),
  })
  return z.object({ issue: IssueMutationSchema, message: z.string() }).parse(data)
}

export async function updateIssue(
  issueId: string,
  payload: Partial<IssueFormData>
) {
  const data = await apiRequest(`/api/issues/${issueId}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  })
  return z.object({ issue: IssueMutationSchema, message: z.string() }).parse(data)
}

export async function deleteIssue(issueId: string) {
  await apiRequest(`/api/issues/${issueId}`, { method: "DELETE" })
}

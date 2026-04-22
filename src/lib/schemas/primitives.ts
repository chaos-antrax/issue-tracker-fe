import { z } from "zod"

export const IssueStatusSchema = z.enum([
  "Open",
  "In Progress",
  "Resolved",
  "Closed",
])
export const IssuePrioritySchema = z.enum(["Low", "Medium", "High", "Critical"])
export const IssueSeveritySchema = z.enum([
  "Minor",
  "Major",
  "Critical",
  "Blocker",
])

export type IssueStatus = z.infer<typeof IssueStatusSchema>
export type IssuePriority = z.infer<typeof IssuePrioritySchema>
export type IssueSeverity = z.infer<typeof IssueSeveritySchema>

import { z } from "zod"
import {
  IssueStatusSchema,
  IssuePrioritySchema,
  IssueSeveritySchema,
} from "./primitives"

export const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
})

export const IssueUserSchema = z.object({
  _id: z.string(),
  name: z.string(),
  email: z.string().email(),
})

export const IssueSchema = z.object({
  _id: z.string(),
  title: z.string(),
  description: z.string(),
  status: IssueStatusSchema,
  priority: IssuePrioritySchema,
  severity: IssueSeveritySchema,
  createdBy: IssueUserSchema,
  updatedBy: IssueUserSchema,
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  resolvedAt: z.string().datetime().nullable(),
  closedAt: z.string().datetime().nullable(),
})

export const IssueListResponseSchema = z.object({
  issues: z.array(IssueSchema),
  meta: z.object({
    total: z.number(),
    page: z.number(),
    limit: z.number(),
    totalPages: z.number(),
    hasNextPage: z.boolean(),
  }),
  countsByStatus: z.record(IssueStatusSchema, z.number()),
})

export const AuthResponseSchema = z.object({
  user: UserSchema,
  message: z.string(),
})

export type User = z.infer<typeof UserSchema>
export type Issue = z.infer<typeof IssueSchema>
export type IssueListResponse = z.infer<typeof IssueListResponseSchema>

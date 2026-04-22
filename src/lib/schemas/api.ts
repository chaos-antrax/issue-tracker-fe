import { z } from "zod"
import {
  IssueStatusSchema,
  IssuePrioritySchema,
  IssueSeveritySchema,
} from "./primitives"

export const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.email(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
})

export const IssueUserSchema = z.object({
  _id: z.string(),
  name: z.string(),
  email: z.email(),
})

export const IssueUserReferenceSchema = z.union([IssueUserSchema, z.string()])

export const IssueSchema = z.object({
  _id: z.string(),
  title: z.string(),
  description: z.string(),
  status: IssueStatusSchema,
  priority: IssuePrioritySchema,
  severity: IssueSeveritySchema,
  createdBy: IssueUserSchema,
  updatedBy: IssueUserSchema,
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  resolvedAt: z.coerce.date().nullable(),
  closedAt: z.coerce.date().nullable(),
})

export const IssueMutationSchema = IssueSchema.extend({
  createdBy: IssueUserReferenceSchema,
  updatedBy: IssueUserReferenceSchema,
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
export type IssueMutation = z.infer<typeof IssueMutationSchema>
export type IssueListResponse = z.infer<typeof IssueListResponseSchema>

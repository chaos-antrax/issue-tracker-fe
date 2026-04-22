import { z } from "zod"

// primitives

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

// users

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

// issues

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

// api responses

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

// form schemas

export const IssueFormSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .transform((s) => s.trim()),
  description: z
    .string()
    .min(1, "Description is required")
    .transform((s) => s.trim()),
  status: IssueStatusSchema,
  priority: IssuePrioritySchema,
  severity: IssueSeveritySchema,
})

export const LoginFormSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(1, "Password is required"),
})

export const RegisterFormSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .transform((s) => s.trim()),
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
})

// filters

export const IssueFiltersSchema = z.object({
  search: z.string().default(""),
  status: z.union([z.literal(""), IssueStatusSchema]).default(""),
  priority: z.union([z.literal(""), IssuePrioritySchema]).default(""),
  severity: z.union([z.literal(""), IssueSeveritySchema]).default(""),
  page: z.number().default(1),
  limit: z.number().default(10),
  sortBy: z
    .enum(["createdAt", "updatedAt", "title", "priority", "status"])
    .default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
})

// derivations

export type User = z.infer<typeof UserSchema>
export type Issue = z.infer<typeof IssueSchema>
export type IssueStatus = z.infer<typeof IssueStatusSchema>
export type IssuePriority = z.infer<typeof IssuePrioritySchema>
export type IssueSeverity = z.infer<typeof IssueSeveritySchema>
export type IssueListResponse = z.infer<typeof IssueListResponseSchema>
export type IssueFormData = z.infer<typeof IssueFormSchema>
export type IssueFilters = z.infer<typeof IssueFiltersSchema>
export type LoginFormData = z.infer<typeof LoginFormSchema>
export type RegisterFormData = z.infer<typeof RegisterFormSchema>

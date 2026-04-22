import { z } from "zod"
import {
  IssueStatusSchema,
  IssuePrioritySchema,
  IssueSeveritySchema,
} from "./primitives"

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

export type IssueFormData = z.infer<typeof IssueFormSchema>
export type IssueFilters = z.infer<typeof IssueFiltersSchema>
export type LoginFormData = z.infer<typeof LoginFormSchema>
export type RegisterFormData = z.infer<typeof RegisterFormSchema>

import { z } from "zod"
import {
  IssueStatusSchema,
  IssuePrioritySchema,
  IssueSeveritySchema,
} from "./primitives"

export const IssueFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .min(3, "Title must be at least 3 characters")
    .max(180, "Title can be at most 180 characters"),
  description: z
    .string()
    .trim()
    .min(1, "Description is required")
    .min(10, "Description must be at least 10 characters")
    .max(1200, "Description can not exceed 1200 characters"),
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
  email: z.email("Invalid email"),
  password: z.string().min(1, "Password is required"),
})

export const RegisterFormSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .transform((s) => s.trim()),
  email: z.email("Invalid email"),
  password: z
    .string()
    .min(1, "Password can not be empty")
    .min(8, "Password must be at least 8 characters"),
})

export type IssueFormData = z.infer<typeof IssueFormSchema>
export type IssueFilters = z.infer<typeof IssueFiltersSchema>
export type LoginFormData = z.infer<typeof LoginFormSchema>
export type RegisterFormData = z.infer<typeof RegisterFormSchema>

import { z } from "zod"
import { apiRequest } from "./client"
import { AuthResponseSchema, UserSchema } from "@/lib/schemas/api"
import type { LoginFormData, RegisterFormData } from "@/lib/schemas/forms"

export async function registerUser(payload: RegisterFormData) {
  const data = await apiRequest("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  })
  return AuthResponseSchema.parse(data)
}

export async function loginUser(payload: LoginFormData) {
  const data = await apiRequest("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  })
  return AuthResponseSchema.parse(data)
}

export async function fetchCurrentUser() {
  const data = await apiRequest("/api/auth/me")
  return z.object({ user: UserSchema }).parse(data)
}

export async function logoutUser() {
  await apiRequest("/api/auth/logout", { method: "POST" })
}

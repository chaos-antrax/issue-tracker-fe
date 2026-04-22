import { ApiError } from "@/services/client"

function normalizeServerError(value: unknown): string | null {
  if (typeof value === "string" && value.trim()) {
    return value
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      const message = normalizeServerError(item)
      if (message) return message
    }
  }

  if (typeof value === "object" && value !== null && "message" in value) {
    return normalizeServerError(value.message)
  }

  return null
}

export function getServerFieldErrors(error: unknown): Record<string, string> {
  if (!(error instanceof ApiError)) {
    return {}
  }

  if (!error.details || typeof error.details !== "object") {
    return {}
  }

  const errors: Record<string, string> = {}

  for (const [field, value] of Object.entries(error.details)) {
    const message = normalizeServerError(value)

    if (message) {
      errors[field] = message
    }
  }

  return errors
}

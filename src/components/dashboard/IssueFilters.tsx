import type { IssueFilters } from "@/lib/schemas/forms"
import {
  IssueStatusSchema,
  IssuePrioritySchema,
  IssueSeveritySchema,
} from "@/lib/schemas/primitives"

interface IssueFiltersProps {
  filters: Partial<IssueFilters>
  onChange: (filters: Partial<IssueFilters>) => void
}

export function IssueFilters({ filters, onChange }: IssueFiltersProps) {
  const handleChange = (field: keyof IssueFilters, value: string) => {
    onChange({ ...filters, [field]: value, page: 1 })
  }

  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        flexWrap: "wrap",
        padding: "16px 0",
      }}
    >
      <input
        type="text"
        placeholder="Search issues..."
        value={filters.search ?? ""}
        onChange={(e) => handleChange("search", e.target.value)}
      />

      <select
        value={filters.status ?? ""}
        onChange={(e) => handleChange("status", e.target.value)}
      >
        <option value="">All Statuses</option>
        {IssueStatusSchema.options.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>

      <select
        value={filters.priority ?? ""}
        onChange={(e) => handleChange("priority", e.target.value)}
      >
        <option value="">All Priorities</option>
        {IssuePrioritySchema.options.map((priority) => (
          <option key={priority} value={priority}>
            {priority}
          </option>
        ))}
      </select>

      <select
        value={filters.severity ?? ""}
        onChange={(e) => handleChange("severity", e.target.value)}
      >
        <option value="">All Severities</option>
        {IssueSeveritySchema.options.map((severity) => (
          <option key={severity} value={severity}>
            {severity}
          </option>
        ))}
      </select>

      <button onClick={() => onChange({ page: 1 })}>Clear Filters</button>
    </div>
  )
}

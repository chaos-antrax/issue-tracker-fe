import type { IssueFilters } from "@/lib/schemas/forms"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { RefreshCcw } from "lucide-react"

interface IssueFiltersProps {
  filters: Partial<IssueFilters>
  searchValue: string
  onSearchChange: (value: string) => void
  onFilterChange: (
    field: keyof IssueFilters,
    value: IssueFilters[keyof IssueFilters]
  ) => void
  onReset: () => void
  onRefresh: () => void
  isFetching: boolean
  totalIssues: number
}

type FilterOption = { label: string; value: string }

type FilterConfig = {
  id: string
  label: string
  field: keyof IssueFilters
  placeholder: string
  defaultValue: string
  options: FilterOption[]
}

const FILTER_CONFIG: FilterConfig[] = [
  {
    id: "status-filter",
    label: "Status",
    field: "status",
    placeholder: "All statuses",
    defaultValue: "",
    options: [
      { label: "Open", value: "Open" },
      { label: "In Progress", value: "In Progress" },
      { label: "Resolved", value: "Resolved" },
      { label: "Closed", value: "Closed" },
    ],
  },
  {
    id: "priority-filter",
    label: "Priority",
    field: "priority",
    placeholder: "All priorities",
    defaultValue: "",
    options: [
      { label: "Low", value: "Low" },
      { label: "Medium", value: "Medium" },
      { label: "High", value: "High" },
      { label: "Critical", value: "Critical" },
    ],
  },
  {
    id: "severity-filter",
    label: "Severity",
    field: "severity",
    placeholder: "All severities",
    defaultValue: "",
    options: [
      { label: "Minor", value: "Minor" },
      { label: "Major", value: "Major" },
      { label: "Critical", value: "Critical" },
      { label: "Blocker", value: "Blocker" },
    ],
  },
  {
    id: "sort-filter",
    label: "Sort by",
    field: "sortBy",
    placeholder: "Sort by",
    defaultValue: "createdAt",
    options: [
      { label: "Newest", value: "createdAt" },
      { label: "Recently updated", value: "updatedAt" },
      { label: "Title", value: "title" },
      { label: "Priority", value: "priority" },
      { label: "Status", value: "status" },
    ],
  },
  {
    id: "order-filter",
    label: "Order",
    field: "sortOrder",
    placeholder: "Order",
    defaultValue: "desc",
    options: [
      { label: "Descending", value: "desc" },
      { label: "Ascending", value: "asc" },
    ],
  },
]

export function IssueFilters({
  filters,
  searchValue,
  onSearchChange,
  onFilterChange,
  onReset,
  onRefresh,
  isFetching,
  totalIssues,
}: IssueFiltersProps) {
  return (
    <section className="space-y-4 border border-border/70 bg-background/80 p-4 shadow-sm backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.3em] text-muted-foreground uppercase">
            Filters
          </p>
          <h2 className="mt-2 font-heading text-xl">
            {totalIssues} matching issues{" "}
            <Button
              type="button"
              variant="ghost"
              onClick={onRefresh}
              className="ml-2 rounded-full p-3"
              disabled={isFetching}
            >
              <RefreshCcw
                className={`size-3.5 ${isFetching ? "animate-[spin_1s_linear_infinite_reverse]" : ""}`}
              />
            </Button>
          </h2>
        </div>
        <div className="flex gap-3">
          <Button type="button" variant="outline" onClick={onReset}>
            Clear filters
          </Button>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-13">
        <div className="space-y-2 xl:col-span-3">
          <Label htmlFor="issue-search">Search</Label>
          <Input
            id="issue-search"
            placeholder="Search title or description"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        {FILTER_CONFIG.map(
          ({ id, label, field, placeholder, defaultValue, options }) => (
            <div key={id} className="col-span-2 space-y-2">
              <Label htmlFor={id}>{label}</Label>
              <Select
                value={(filters[field] as string) ?? defaultValue}
                onValueChange={(value) =>
                  onFilterChange(field, value as IssueFilters[typeof field])
                }
              >
                <SelectTrigger id={id}>
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {options.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )
        )}
      </div>
    </section>
  )
}

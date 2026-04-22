import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { IssueFormSchema, type IssueFormData } from "@/lib/schemas/forms"
import {
  IssueStatusSchema,
  IssuePrioritySchema,
  IssueSeveritySchema,
} from "@/lib/schemas/primitives"

interface IssueFormProps {
  defaultValues?: Partial<IssueFormData>
  onSubmit: (data: IssueFormData) => void
  onCancel: () => void
  isPending: boolean
  submitLabel: string
}

export function IssueForm({
  defaultValues,
  onSubmit,
  onCancel,
  isPending,
  submitLabel,
}: IssueFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IssueFormData>({
    resolver: zodResolver(IssueFormSchema),
    defaultValues: defaultValues ?? {
      title: "",
      description: "",
      status: "Open",
      priority: "Medium",
      severity: "Minor",
    },
  })

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      style={{ display: "flex", flexDirection: "column", gap: "12px" }}
    >
      <div>
        <label htmlFor="title">Title</label>
        <br />
        <input id="title" type="text" {...register("title")} />
        {errors.title && <p style={{ color: "red" }}>{errors.title.message}</p>}
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <br />
        <textarea id="description" rows={4} {...register("description")} />
        {errors.description && (
          <p style={{ color: "red" }}>{errors.description.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="status">Status</label>
        <br />
        <select id="status" {...register("status")}>
          {IssueStatusSchema.options.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {errors.status && (
          <p style={{ color: "red" }}>{errors.status.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="priority">Priority</label>
        <br />
        <select id="priority" {...register("priority")}>
          {IssuePrioritySchema.options.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        {errors.priority && (
          <p style={{ color: "red" }}>{errors.priority.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="severity">Severity</label>
        <br />
        <select id="severity" {...register("severity")}>
          {IssueSeveritySchema.options.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {errors.severity && (
          <p style={{ color: "red" }}>{errors.severity.message}</p>
        )}
      </div>

      <div style={{ display: "flex", gap: "8px" }}>
        <button type="submit" disabled={isPending}>
          {isPending ? "Saving..." : submitLabel}
        </button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}

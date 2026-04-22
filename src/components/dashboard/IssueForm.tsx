import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { IssueFormSchema, type IssueFormData } from "@/lib/schemas/forms"
import {
  IssueStatusSchema,
  IssuePrioritySchema,
  IssueSeveritySchema,
} from "@/lib/schemas/primitives"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Field,
  FieldLabel,
  FieldError,
  FieldGroup,
  FieldSet,
} from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface IssueFormProps {
  defaultValues?: Partial<IssueFormData>
  onSubmit: (data: IssueFormData) => void
  onCancel: () => void
  isPending: boolean
  submitLabel: string
  submitError?: string | null
}

type SelectFieldConfig = {
  name: keyof Pick<IssueFormData, "status" | "priority" | "severity">
  label: string
  options: string[]
}

const SELECT_FIELDS: SelectFieldConfig[] = [
  { name: "status", label: "Status", options: IssueStatusSchema.options },
  { name: "priority", label: "Priority", options: IssuePrioritySchema.options },
  { name: "severity", label: "Severity", options: IssueSeveritySchema.options },
]

export function IssueForm({
  defaultValues,
  onSubmit,
  onCancel,
  isPending,
  submitLabel,
  submitError,
}: IssueFormProps) {
  const { control, handleSubmit } = useForm<IssueFormData>({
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
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
      <FieldSet>
        <FieldGroup>
          <Controller
            name="title"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Title</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  placeholder="Checkout button spins forever on mobile"
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
      </FieldSet>

      <div className="grid gap-4 md:grid-cols-3">
        {SELECT_FIELDS.map(({ name, label, options }) => (
          <Controller
            key={name}
            name={name}
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={name}>{label}</FieldLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id={name} aria-invalid={fieldState.invalid}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {options.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        ))}
      </div>

      <FieldSet>
        <FieldGroup>
          <Controller
            name="description"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <div className="flex items-center justify-between">
                  <FieldLabel htmlFor={field.name}>Description</FieldLabel>
                  <span
                    className={`text-xs tabular-nums ${
                      (field.value?.length ?? 0) >= 5000
                        ? "text-destructive"
                        : "text-muted-foreground"
                    }`}
                  >
                    {field.value?.length ?? 0} / 5000
                  </span>
                </div>
                <Textarea
                  {...field}
                  id={field.name}
                  rows={5}
                  placeholder="Describe the bug, expected behavior, and any reproduction notes."
                  aria-invalid={fieldState.invalid}
                  maxLength={5000}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
      </FieldSet>

      {submitError && <p className="text-sm text-destructive">{submitError}</p>}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button
          disabled={isPending}
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          Cancel
        </Button>
        <Button disabled={isPending} type="submit">
          {isPending ? "Saving..." : submitLabel}
        </Button>
      </div>
    </form>
  )
}

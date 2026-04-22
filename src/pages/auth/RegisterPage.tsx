import { useNavigate, Link } from "react-router-dom"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { RegisterFormSchema, type RegisterFormData } from "@/lib/schemas/forms"
import { useRegister } from "@/hooks/auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Field,
  FieldLabel,
  FieldError,
  FieldGroup,
  FieldSet,
} from "@/components/ui/field"
import { useAuth } from "@/hooks/useAuth"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Info } from "lucide-react"
import { useAuthStore } from "@/stores/authStore"
import { getServerFieldErrors } from "@/lib/forms/serverErrors"

const RegisterPage = () => {
  const navigate = useNavigate()
  const { mutate: register, isPending } = useRegister()
  const { error } = useAuth()
  const clearAuthError = useAuthStore((state) => state.setError)

  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(RegisterFormSchema),
    defaultValues: { name: "", email: "", password: "" },
  })

  const onSubmit = handleSubmit((data) => {
    clearAuthError(null)
    clearErrors(["name", "email", "password"])

    register(data, {
      onSuccess: () => navigate("/dashboard"),
      onError: (error) => {
        const fieldErrors = getServerFieldErrors(error)

        for (const [field, message] of Object.entries(fieldErrors)) {
          if (field === "name" || field === "email" || field === "password") {
            setError(field, { type: "server", message })
          }
        }
      },
    })
  })

  return (
    <div className="transparent flex min-h-screen items-center justify-center bg-white shadow-lg backdrop-blur-2xl dark:bg-[#0c0c09]">
      <div className="w-full max-w-sm space-y-6 p-6">
        <h1 className="mb-14 font-heading text-4xl font-semibold">Sign Up</h1>

        {error && <p className="mb-4 text-sm text-red-500">{error}</p>}

        <form onSubmit={onSubmit} className="flex flex-col gap-6">
          <FieldSet>
            <FieldGroup>
              <Controller
                name="name"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                    <Input
                      id={field.name}
                      type="text"
                      placeholder="John Doe"
                      aria-invalid={fieldState.invalid}
                      value={field.value}
                      name={field.name}
                      onBlur={field.onBlur}
                      ref={field.ref}
                      onChange={(event) => {
                        clearAuthError(null)
                        clearErrors("name")
                        field.onChange(event)
                      }}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error, errors.name]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                    <Input
                      id={field.name}
                      type="email"
                      placeholder="you@example.com"
                      aria-invalid={fieldState.invalid}
                      value={field.value}
                      name={field.name}
                      onBlur={field.onBlur}
                      ref={field.ref}
                      onChange={(event) => {
                        clearAuthError(null)
                        clearErrors("email")
                        field.onChange(event)
                      }}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error, errors.email]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="password"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <div className="flex h-full items-center gap-2">
                      <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info size={14} />
                        </TooltipTrigger>
                        <TooltipContent side="right">
                          <p>Minimum 8 characters long.</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Input
                      id={field.name}
                      type="password"
                      aria-invalid={fieldState.invalid}
                      value={field.value}
                      name={field.name}
                      onBlur={field.onBlur}
                      ref={field.ref}
                      onChange={(event) => {
                        clearAuthError(null)
                        clearErrors("password")
                        field.onChange(event)
                      }}
                    />
                    {fieldState.invalid && (
                      <FieldError
                        errors={[fieldState.error, errors.password]}
                      />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </FieldSet>

          <Button type="submit" disabled={isPending} className="w-full">
            {isPending ? "Creating account..." : "Create account"}
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-primary underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}

export default RegisterPage

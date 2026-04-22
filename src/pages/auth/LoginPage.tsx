import { useNavigate, Link } from "react-router-dom"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { LoginFormSchema, type LoginFormData } from "@/lib/schemas/forms"
import { useLogin } from "@/hooks/auth"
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
import { useAuthStore } from "@/stores/authStore"
import { getServerFieldErrors } from "@/lib/forms/serverErrors"

const LoginPage = () => {
  const navigate = useNavigate()
  const { mutate: login, isPending } = useLogin()
  const { error } = useAuth()
  const clearAuthError = useAuthStore((state) => state.setError)

  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(LoginFormSchema),
    defaultValues: { email: "", password: "" },
  })

  const onSubmit = handleSubmit((data) => {
    clearAuthError(null)
    clearErrors(["email", "password"])

    login(data, {
      onSuccess: () => navigate("/"),
      onError: (error) => {
        const fieldErrors = getServerFieldErrors(error)

        for (const [field, message] of Object.entries(fieldErrors)) {
          if (field === "email" || field === "password") {
            setError(field, { type: "server", message })
          }
        }
      },
    })
  })

  return (
    <div className="transparent flex min-h-screen items-center justify-center bg-white shadow-lg backdrop-blur-2xl dark:bg-[#0c0c09]">
      <div className="w-full max-w-sm space-y-6 p-6">
        <h1 className="mb-14 font-heading text-4xl font-semibold">Sign in</h1>

        {error && <p className="mb-4 text-sm text-red-500">{error}</p>}

        <form onSubmit={onSubmit} className="flex flex-col gap-6">
          <FieldSet>
            <FieldGroup>
              <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                    <Input
                      id={field.name}
                      type="email"
                      placeholder="johndoe@example.com"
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
                    <div className="flex items-center gap-2">
                      <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                    </div>
                    <Input
                      id={field.name}
                      type="password"
                      placeholder="password@123"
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

          <Button
            type="submit"
            disabled={isPending}
            className="w-full cursor-pointer"
          >
            {isPending ? "Signing in..." : "Sign in"}
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-primary underline-offset-4 hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  )
}

export default LoginPage

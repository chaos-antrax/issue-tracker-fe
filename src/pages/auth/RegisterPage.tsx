import { useNavigate, Link } from "react-router-dom"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { RegisterFormSchema, type RegisterFormData } from "@/lib/schemas/forms"
import { useRegister } from "@/hooks/auth"
import { useAuthStore } from "@/stores/authStore"

const RegisterPage = () => {
  const navigate = useNavigate()
  const { mutate: register, isPending } = useRegister()
  const error = useAuthStore((state) => state.error)

  const {
    register: field,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(RegisterFormSchema),
    defaultValues: { name: "", email: "", password: "" },
  })

  const onSubmit = handleSubmit((data) => {
    register(data, { onSuccess: () => navigate("/dashboard") })
  })

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        padding: "48px 16px",
      }}
    >
      <div style={{ width: "100%", maxWidth: "400px" }}>
        <h1>Create an account</h1>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <form
          onSubmit={onSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "16px" }}
        >
          <div>
            <label htmlFor="name">Name</label>
            <br />
            <input id="name" type="text" {...field("name")} />
            {errors.name && (
              <p style={{ color: "red" }}>{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="email">Email</label>
            <br />
            <input id="email" type="email" {...field("email")} />
            {errors.email && (
              <p style={{ color: "red" }}>{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <br />
            <input id="password" type="password" {...field("password")} />
            {errors.password && (
              <p style={{ color: "red" }}>{errors.password.message}</p>
            )}
          </div>

          <button type="submit" disabled={isPending}>
            {isPending ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p>
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  )
}

export default RegisterPage

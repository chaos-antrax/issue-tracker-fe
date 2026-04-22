import { useNavigate, Link } from "react-router-dom"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { LoginFormSchema, type LoginFormData } from "@/lib/schemas/forms"
import { useLogin } from "@/hooks/auth"
import { useAuthStore } from "@/stores/authStore"

const LoginPage = () => {
  const navigate = useNavigate()
  const { mutate: login, isPending } = useLogin()
  const error = useAuthStore((state) => state.error)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(LoginFormSchema),
    defaultValues: { email: "", password: "" },
  })

  const onSubmit = handleSubmit((data) => {
    login(data, { onSuccess: () => navigate("/dashboard") })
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
        <h1>Sign in</h1>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <form
          onSubmit={onSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "16px" }}
        >
          <div>
            <label htmlFor="email">Email</label>
            <br />
            <input id="email" type="email" {...register("email")} />
            {errors.email && (
              <p style={{ color: "red" }}>{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <br />
            <input id="password" type="password" {...register("password")} />
            {errors.password && (
              <p style={{ color: "red" }}>{errors.password.message}</p>
            )}
          </div>

          <button type="submit" disabled={isPending}>
            {isPending ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p>
          Don't have an account? <Link to="/register">Create one</Link>
        </p>
      </div>
    </div>
  )
}

export default LoginPage

import { useState, useContext } from "react"
import { useNavigate, Link } from "react-router-dom"
import { FiMail, FiLock, FiLogIn } from "react-icons/fi"
import API from "../api"
import { AuthContext } from "../context/AuthContext"
import { toast } from "react-toastify"

function Login() {

    const { login } = useContext(AuthContext)
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = async (e) => {

        e.preventDefault()

        try {

            const res = await API.post("/auth/login", { email, password })

            login(res.data.token)

            toast.success("Login successful")

            navigate("/dashboard")

        } catch (err) {

            toast.error("Invalid credentials")

        }

    }

    return (
      <div className="min-h-screen flex items-center justify-center bg-blue-50 from-indigo-50 via-white to-amber-50">
        <div className="w-full max-w-md p-6">
          <div className="rounded-3xl bg-white/70 backdrop-blur-md border border-white/50 shadow-xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900">Welcome back</h2>
              <p className="mt-2 text-sm text-slate-600">Sign in to your account to continue</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email address</label>
                <div className="relative">
                  <FiMail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white/80 pl-11 pr-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
                <div className="relative">
                  <FiLock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white/80 pl-11 pr-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              >
                <FiLogIn className="h-4 w-4" />
                Sign in
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
              Don't have an account?{" "}
              <Link to="/signup" className="font-medium text-indigo-600 hover:text-indigo-500 transition">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    )

}

export default Login

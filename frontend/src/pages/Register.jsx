
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Layers3,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Please enter a name with at least 2 characters.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    try {
      setLoading(true);
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
      });
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#fffafa] px-4 py-10">
      <style>{`
        @keyframes registerFade {
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes registerFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .register-fade {
          animation: registerFade .7s ease-out both;
        }
        .register-float {
          animation: registerFloat 7s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .register-fade, .register-float {
            animation: none !important;
          }
        }
      `}</style>

      {/* Background decoration */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-[#BF3B50]/[0.08] blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-[420px] w-[420px] rounded-full bg-[#BF3B50]/[0.07] blur-3xl" />

        <svg
          className="absolute right-0 top-0 h-[500px] w-[500px] opacity-[0.07]"
          viewBox="0 0 500 500"
          fill="none"
        >
          <circle cx="390" cy="100" r="110" stroke="#BF3B50" strokeWidth="2" />
          <circle cx="390" cy="100" r="75" stroke="#BF3B50" strokeWidth="2" />
          <path
            d="M220 0 C470 150 180 300 500 420"
            stroke="#BF3B50"
            strokeWidth="2"
          />
          <path
            d="M290 0 C500 170 260 300 500 350"
            stroke="#BF3B50"
            strokeWidth="1.5"
          />
        </svg>

        <div className="register-float absolute left-[12%] top-[22%] h-6 w-6 rounded-lg border-2 border-[#BF3B50]/20" />
        <div className="register-float absolute bottom-[20%] right-[12%] h-8 w-8 rounded-full border-2 border-[#BF3B50]/20" />
      </div>

      <main className="register-fade relative z-10 w-full max-w-md">
        {/* Brand */}
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#BF3B50] text-white shadow-xl shadow-[#BF3B50]/25">
            <Layers3 size={31} />
          </div>

          <h1 className="text-3xl font-black tracking-[0.12em] text-gray-900">
            ARTH<span className="text-[#BF3B50]">.</span>
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Project Management Platform
          </p>
        </div>

        {/* Register card */}
        <div className="rounded-3xl border border-[#BF3B50]/10 bg-white p-7 shadow-[0_20px_70px_rgba(91,25,40,0.09)] sm:p-9">
          <div className="mb-7">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#BF3B50]">
              Get started
            </p>

            <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
              Create your account
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Join ARTH and start organizing your projects and teamwork.
            </p>
          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700"
            >
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label
                htmlFor="register-name"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Full Name
              </label>

              <div className="relative">
                <UserRound
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  id="register-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={150}
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-[#BF3B50] focus:bg-white focus:ring-4 focus:ring-[#BF3B50]/10"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="register-email"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  id="register-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-[#BF3B50] focus:bg-white focus:ring-4 focus:ring-[#BF3B50]/10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="register-password"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-3.5 pl-11 pr-12 text-sm outline-none transition focus:border-[#BF3B50] focus:bg-white focus:ring-4 focus:ring-[#BF3B50]/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((previous) => !previous)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#BF3B50]"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-400">
                <ShieldCheck size={14} />
                Password must contain at least 8 characters.
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || name.trim().length < 2 || password.length < 8}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#BF3B50] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#BF3B50]/20 transition duration-300 hover:-translate-y-0.5 hover:bg-[#a82e43] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Creating account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </>
              )}
            </button>
          </form>

          {/* Login link */}
          <div className="mt-7 border-t border-gray-100 pt-6 text-center">
            <p className="text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-[#BF3B50] transition hover:text-[#a82e43] hover:underline"
              >
                Login
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400">
          <CheckCircle2 size={14} className="text-[#BF3B50]" />
          Secure account registration
        </div>
      </main>
    </div>
  );
}

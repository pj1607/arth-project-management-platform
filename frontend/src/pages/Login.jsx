
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      await login(email.trim(), password);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.detail || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#fffafa] text-gray-800">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-18px) rotate(5deg); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: .25; transform: scale(1); }
          50% { opacity: .5; transform: scale(1.08); }
        }
        .login-float { animation: float 7s ease-in-out infinite; }
        .login-fade { animation: fadeUp .8s ease-out both; }
        .login-glow { animation: pulseGlow 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .login-float, .login-fade, .login-glow {
            animation: none !important;
          }
        }
      `}</style>

      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="login-glow absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-[#BF3B50]/10 blur-3xl" />
        <div className="login-glow absolute -bottom-48 -right-32 h-[500px] w-[500px] rounded-full bg-[#BF3B50]/10 blur-3xl" />

        <svg
          className="absolute right-0 top-0 h-full w-full opacity-[0.07]"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path
            d="M900 -100 C650 120 1050 250 780 420 S900 700 1200 850"
            stroke="#BF3B50"
            strokeWidth="2"
          />
          <path
            d="M1000 -100 C750 120 1150 250 880 420 S1000 700 1300 850"
            stroke="#BF3B50"
            strokeWidth="2"
          />
          <circle cx="980" cy="170" r="100" stroke="#BF3B50" strokeWidth="1.5" />
          <circle cx="980" cy="170" r="65" stroke="#BF3B50" strokeWidth="1.5" />
          <circle cx="180" cy="650" r="110" stroke="#BF3B50" strokeWidth="1.5" />
        </svg>

        <div className="login-float absolute left-[8%] top-[18%] h-5 w-5 rounded-md border-2 border-[#BF3B50]/30" />
        <div className="login-float absolute right-[12%] top-[24%] h-8 w-8 rounded-full border-2 border-[#BF3B50]/25" />
        <div className="login-float absolute bottom-[15%] right-[22%] h-4 w-4 rotate-45 bg-[#BF3B50]/15" />
      </div>

      {/* Main content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center justify-center px-5 py-12 lg:px-10">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-white bg-white/90 shadow-[0_25px_80px_rgba(91,25,40,0.12)] backdrop-blur-xl lg:grid-cols-2">

          {/* Left branding panel */}
          <div className="relative hidden min-h-[620px] overflow-hidden bg-[#BF3B50] p-12 text-white lg:flex lg:flex-col lg:justify-between">
            <div className="absolute -right-24 -top-20 h-80 w-80 rounded-full border border-white/15" />
            <div className="absolute -right-12 -top-8 h-56 w-56 rounded-full border border-white/15" />
            <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-white/[0.06]" />

            <svg
              className="absolute bottom-24 right-8 w-64 opacity-20"
              viewBox="0 0 250 180"
              fill="none"
              aria-hidden="true"
            >
              <path d="M20 150 L125 25 L230 150 Z" stroke="white" strokeWidth="2" />
              <path d="M60 150 L125 72 L190 150" stroke="white" strokeWidth="2" />
              <path d="M125 25 V150" stroke="white" strokeWidth="2" />
              <path d="M20 150 H230" stroke="white" strokeWidth="2" />
              <circle cx="125" cy="25" r="7" fill="white" />
            </svg>

            <div className="relative z-10">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-xl font-black text-[#BF3B50] shadow-lg">
                  A
                </div>
                <span className="text-2xl font-extrabold tracking-wide">ARTH</span>
              </div>
            </div>

            <div className="relative z-10 login-fade">
              <p className="mb-5 inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em]">
                Project Management Platform
              </p>

              <h1 className="max-w-md text-4xl font-extrabold leading-tight xl:text-5xl">
                Build better.
                <br />
                Manage smarter.
                <br />
                <span className="text-white/70">Achieve more.</span>
              </h1>

              <p className="mt-6 max-w-sm text-base leading-7 text-white/80">
                Bring your projects, teams, and tasks together in one place.
                Stay organized and keep every project moving forward.
              </p>

              <div className="mt-10 flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#BF3B50] bg-white text-sm font-bold text-[#BF3B50]">A</div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#BF3B50] bg-[#f5cbd1] text-sm font-bold text-[#8e2639]">R</div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#BF3B50] bg-[#f4e2e5] text-sm font-bold text-[#8e2639]">T</div>
                </div>
                <span className="text-sm text-white/80">
                  One workspace. Better teamwork.
                </span>
              </div>
            </div>

            <p className="relative z-10 text-xs text-white/60">
              © {new Date().getFullYear()} ARTH. All rights reserved.
            </p>
          </div>

          {/* Login form */}
          <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14">
            <div className="login-fade w-full max-w-md">
              <div className="mb-9 lg:hidden">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#BF3B50] text-xl font-black text-white">
                    A
                  </div>
                  <span className="text-2xl font-extrabold tracking-wide text-[#BF3B50]">
                    ARTH
                  </span>
                </div>
              </div>

              <div className="mb-8">
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#BF3B50]">
                  Welcome back
                </p>
                <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                  Sign in to ARTH
                </h2>
                <p className="mt-3 text-sm leading-6 text-gray-500">
                  Enter your account details to continue managing your projects.
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  <svg className="mt-0.5 h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 8v5m0 3h.01" />
                  </svg>
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-700">
                    Email address
                  </label>
                  <div className="relative">
                    <svg className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <rect x="3" y="5" width="18" height="14" rx="3" />
                      <path d="m4 7 8 6 8-6" />
                    </svg>
                    <input
                      id="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-3.5 pl-12 pr-4 text-sm outline-none transition-all placeholder:text-gray-400 hover:border-gray-300 focus:border-[#BF3B50] focus:bg-white focus:ring-4 focus:ring-[#BF3B50]/10"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label htmlFor="password" className="block text-sm font-semibold text-gray-700">
                      Password
                    </label>
                  </div>

                  <div className="relative">
                    <svg className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <rect x="4" y="10" width="16" height="11" rx="2" />
                      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                    </svg>
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-3.5 pl-12 pr-14 text-sm outline-none transition-all placeholder:text-gray-400 hover:border-gray-300 focus:border-[#BF3B50] focus:bg-white focus:ring-4 focus:ring-[#BF3B50]/10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#BF3B50]"
                    >
                      {showPassword ? (
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                          <path d="M9.9 5.2A11 11 0 0 1 12 5c5.5 0 9 7 9 7a15 15 0 0 1-3.1 3.9M6.2 6.2C4.1 7.6 3 12 3 12s3.5 7 9 7c1.1 0 2.1-.2 3-.6" />
                        </svg>
                      ) : (
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7Z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#BF3B50] px-5 py-3.5 font-bold text-white shadow-lg shadow-[#BF3B50]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#a82e43] hover:shadow-xl hover:shadow-[#BF3B50]/25 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {loading ? (
                    <>
                      <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity=".25" />
                        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                      </svg>
                      Signing in...
                    </>
                  ) : (
                    <>
                      Sign in to your account
                      <svg className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14m-6-6 6 6-6 6" />
                      </svg>
                    </>
                  )}
                </button>
              </form>

              <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="text-xs font-medium text-gray-400">NEW TO ARTH?</span>
                <div className="h-px flex-1 bg-gray-200" />
              </div>

              <p className="text-center text-sm text-gray-600">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="font-bold text-[#BF3B50] transition-colors hover:text-[#92283c] hover:underline"
                >
                  Create an account
                </Link>
              </p>

              <p className="mt-10 text-center text-xs leading-5 text-gray-400">
                Secure access to your projects and workspace.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

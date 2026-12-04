
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getDashboardStats } from "../services/dashboardService";

import {
  FolderKanban,
  Activity,
  ListTodo,
  CheckCircle,
  Clock,
  LogOut,
  RefreshCw,
  ArrowUpRight,
  LayoutDashboard,
  Menu,
  X,
  Sparkles,
  CalendarDays,
  CircleHelp,
  TrendingUp,
} from "lucide-react";

const statCards = [
  {
    key: "total_projects",
    label: "Total Projects",
    description: "Projects you're managing",
    icon: FolderKanban,
    iconBg: "bg-[#BF3B50]/10",
    iconColor: "text-[#BF3B50]",
  },
  {
    key: "active_projects",
    label: "Active Projects",
    description: "Currently in progress",
    icon: Activity,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    key: "total_tasks",
    label: "Total Tasks",
    description: "Across all your projects",
    icon: ListTodo,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
  },
  {
    key: "completed_tasks",
    label: "Completed Tasks",
    description: "Successfully finished",
    icon: CheckCircle,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
  },
  {
    key: "pending_tasks",
    label: "Pending Tasks",
    description: "Waiting for completion",
    icon: Clock,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
];

export default function Dashboard() {
  const { user, logout } = useAuth();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getDashboardStats();
      setStats(data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to load dashboard statistics."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const displayName = user?.name || user?.email || "User";
  const firstName = displayName.split("@")[0].split(" ")[0];
  const initials = firstName.charAt(0).toUpperCase();

  const totalTasks = Number(stats?.total_tasks || 0);
  const completedTasks = Number(stats?.completed_tasks || 0);

  const completionRate =
    totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0;

  return (
    <div className="arth-dashboard min-h-screen bg-[#FAF8F8] text-gray-800">

      {/* Custom animations */}
      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        @keyframes rotateSlow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulseSoft {
          0%, 100% {
            opacity: 0.35;
            transform: scale(1);
          }
          50% {
            opacity: 0.65;
            transform: scale(1.08);
          }
        }

        .animate-fade-up {
          animation: fadeUp 0.7s ease both;
        }

        .animate-float {
          animation: float 7s ease-in-out infinite;
        }

        .animate-rotate-slow {
          animation: rotateSlow 35s linear infinite;
        }

        .animate-pulse-soft {
          animation: pulseSoft 5s ease-in-out infinite;
        }

        .stat-card {
          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease,
            border-color 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 18px 35px rgba(91, 32, 45, 0.09);
          border-color: rgba(191, 59, 80, 0.3);
        }

        .nav-link {
          transition: all 0.25s ease;
        }

        .nav-link:hover {
          background: rgba(191, 59, 80, 0.08);
          color: #BF3B50;
        }

        .primary-button {
          transition: all 0.25s ease;
        }

        .primary-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(191, 59, 80, 0.25);
        }

        @media (prefers-reduced-motion: reduce) {
          .arth-dashboard *,
          .arth-dashboard *::before,
          .arth-dashboard *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* Decorative background SVG */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <svg
          className="absolute -right-32 -top-36 h-[550px] w-[550px] animate-rotate-slow opacity-[0.055]"
          viewBox="0 0 500 500"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="250"
            cy="250"
            r="210"
            stroke="#BF3B50"
            strokeWidth="1.5"
            strokeDasharray="8 12"
          />
          <circle
            cx="250"
            cy="250"
            r="165"
            stroke="#BF3B50"
            strokeWidth="2"
          />
          <circle
            cx="250"
            cy="250"
            r="115"
            stroke="#BF3B50"
            strokeWidth="1.5"
            strokeDasharray="3 9"
          />
          <path
            d="M250 0V500M0 250H500"
            stroke="#BF3B50"
            strokeWidth="1"
          />
        </svg>

        <div className="animate-float absolute -left-32 top-[45%] h-72 w-72 rounded-full bg-[#BF3B50]/[0.045] blur-3xl" />

        <div className="animate-pulse-soft absolute bottom-0 right-[20%] h-64 w-64 rounded-full bg-[#BF3B50]/[0.07] blur-3xl" />
      </div>

      {/* Main layout */}
      <div className="relative z-10 flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden w-[250px] shrink-0 border-r border-gray-200/80 bg-white/90 px-5 py-7 backdrop-blur-xl lg:flex lg:flex-col">

          {/* Brand */}
          <div className="mb-12 flex items-center gap-3 px-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#BF3B50] text-white shadow-lg shadow-[#BF3B50]/20">
              <FolderKanban size={23} />
            </div>

            <div>
              <h1 className="text-2xl font-black tracking-tight text-[#BF3B50]">
                ARTH
              </h1>
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-gray-400">
                Workspace
              </p>
            </div>
          </div>

          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-gray-400">
            Workspace
          </p>

          <nav className="space-y-2">
            <Link
              to="/dashboard"
              className="flex items-center gap-3 rounded-xl bg-[#BF3B50] px-4 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#BF3B50]/20"
            >
              <LayoutDashboard size={19} />
              Dashboard
            </Link>

            <Link
              to="/projects"
              className="nav-link flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium text-gray-600"
            >
              <FolderKanban size={19} />
              My Projects
              <ArrowUpRight className="ml-auto" size={16} />
            </Link>
          </nav>

          <div className="mt-auto">
            <div className="mb-5 rounded-2xl border border-[#BF3B50]/10 bg-[#BF3B50]/[0.045] p-4">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#BF3B50] shadow-sm">
                <Sparkles size={18} />
              </div>
              <p className="text-sm font-bold text-gray-800">
                Stay organized
              </p>
              <p className="mt-1 text-xs leading-relaxed text-gray-500">
                Keep your projects moving forward with ARTH.
              </p>
            </div>

            <button
              onClick={logout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-gray-500 transition hover:bg-red-50 hover:text-red-600"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1">

          {/* Top navbar */}
          <header className="flex h-[76px] items-center justify-between border-b border-gray-200/80 bg-white/80 px-5 backdrop-blur-xl sm:px-8 lg:px-10">

            <div className="flex items-center gap-3">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
                aria-label="Toggle navigation"
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>

              <div>
                <p className="text-xs text-gray-400">
                  Workspace / Overview
                </p>
                <h2 className="text-lg font-bold text-gray-800">
                  Dashboard
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
              <div className="hidden items-center gap-2 text-sm text-gray-500 sm:flex">
                <CalendarDays size={16} />
                <span>My Workspace</span>
              </div>

              <div className="h-8 w-px bg-gray-200" />

              <div className="flex items-center gap-3">
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-semibold text-gray-800">
                    {displayName}
                  </p>
                  <p className="text-xs text-gray-400">
                    Workspace Member
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#BF3B50] text-sm font-bold text-white shadow-md shadow-[#BF3B50]/20">
                  {initials}
                </div>
              </div>
            </div>
          </header>

          {/* Mobile navigation */}
          {menuOpen && (
            <div className="border-b border-gray-200 bg-white p-4 shadow-lg lg:hidden animate-fade-up">
              <Link
                to="/dashboard"
                onClick={() => setMenuOpen(false)}
                className="mb-2 flex items-center gap-3 rounded-lg bg-[#BF3B50] px-4 py-3 text-sm font-semibold text-white"
              >
                <LayoutDashboard size={18} />
                Dashboard
              </Link>

              <Link
                to="/projects"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100"
              >
                <FolderKanban size={18} />
                My Projects
              </Link>

              <button
                onClick={logout}
                className="mt-2 flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          )}

          <div className="mx-auto max-w-[1450px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">

            {/* Welcome banner */}
            <section className="animate-fade-up relative mb-9 overflow-hidden rounded-[28px] bg-[#BF3B50] p-7 text-white shadow-xl shadow-[#BF3B50]/15 sm:p-10">

              {/* Banner SVG design */}
              <svg
                className="pointer-events-none absolute -right-4 -top-16 h-[330px] w-[330px] opacity-20 sm:right-10"
                viewBox="0 0 330 330"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="165"
                  cy="165"
                  r="140"
                  stroke="white"
                  strokeWidth="1.5"
                />
                <circle
                  cx="165"
                  cy="165"
                  r="105"
                  stroke="white"
                  strokeWidth="1"
                  strokeDasharray="5 8"
                />
                <circle
                  cx="165"
                  cy="165"
                  r="65"
                  stroke="white"
                  strokeWidth="1.5"
                />
                <path
                  d="M165 25V305M25 165H305"
                  stroke="white"
                  strokeWidth="1"
                />
                <circle cx="165" cy="165" r="12" fill="white" />
              </svg>

              <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-white/10" />
              <div className="absolute -bottom-16 -left-8 h-44 w-44 rounded-full border border-white/10" />

              <div className="relative z-10 max-w-2xl">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur-sm">
                  <Sparkles size={14} />
                  Your project workspace
                </div>

                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-[42px]">
                  Welcome back, {firstName}!
                </h1>

                <p className="mt-3 max-w-lg text-sm leading-7 text-white/80 sm:text-base">
                  Great things happen when work is organized.
                  Here's an overview of your projects and tasks.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    to="/projects"
                    className="primary-button inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#BF3B50] shadow-lg"
                  >
                    <FolderKanban size={17} />
                    Explore Projects
                    <ArrowUpRight size={16} />
                  </Link>

                  <button
                    onClick={loadDashboard}
                    disabled={loading}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 disabled:opacity-60"
                  >
                    <RefreshCw
                      size={16}
                      className={loading ? "animate-spin" : ""}
                    />
                    Refresh
                  </button>
                </div>
              </div>
            </section>

            {/* Section heading */}
            <section className="mb-6 flex flex-wrap items-end justify-between gap-3 animate-fade-up">
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-1 w-7 rounded-full bg-[#BF3B50]" />
                  <p className="text-xs font-bold uppercase tracking-[2px] text-[#BF3B50]">
                    Performance overview
                  </p>
                </div>

                <h2 className="text-2xl font-bold tracking-tight text-gray-800">
                  Your workspace at a glance
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Track your progress and stay on top of your work.
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-500 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Live data
              </div>
            </section>

            {/* Loading state */}
            {loading && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {statCards.map((card) => (
                  <div
                    key={card.key}
                    className="h-36 animate-pulse rounded-2xl border border-gray-100 bg-white p-6"
                  >
                    <div className="h-4 w-28 rounded bg-gray-100" />
                    <div className="mt-5 h-8 w-16 rounded bg-gray-100" />
                    <div className="mt-3 h-3 w-36 rounded bg-gray-100" />
                  </div>
                ))}
              </div>
            )}

            {/* Error state */}
            {!loading && error && (
              <div className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
                  <CircleHelp size={26} />
                </div>

                <h3 className="text-lg font-bold text-gray-800">
                  Something went wrong
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
                  {error}
                </p>

                <button
                  onClick={loadDashboard}
                  className="primary-button mt-5 inline-flex items-center gap-2 rounded-xl bg-[#BF3B50] px-5 py-3 text-sm font-semibold text-white"
                >
                  <RefreshCw size={16} />
                  Try again
                </button>
              </div>
            )}

            {/* Statistics cards */}
            {!loading && !error && stats && (
              <>
                <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {statCards.map((card, index) => {
                    const Icon = card.icon;
                    const value = Number(stats[card.key] || 0);

                    return (
                      <div
                        key={card.key}
                        style={{ animationDelay: `${index * 100}ms` }}
                        className="stat-card animate-fade-up rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-sm font-semibold text-gray-500">
                              {card.label}
                            </p>

                            <p className="mt-4 text-4xl font-extrabold tracking-tight text-gray-800">
                              {value.toLocaleString()}
                            </p>
                          </div>

                          <div className={`rounded-2xl p-3.5 ${card.iconBg}`}>
                            <Icon
                              size={25}
                              strokeWidth={2}
                              className={card.iconColor}
                            />
                          </div>
                        </div>

                        <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-4">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#BF3B50]" />
                          <p className="text-xs text-gray-400">
                            {card.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </section>

                {/* Bottom section */}
                <section className="mt-8 grid grid-cols-1 gap-5 xl:grid-cols-3">

                  {/* Completion progress */}
                  <div className="animate-fade-up rounded-2xl border border-gray-100 bg-white p-7 shadow-sm xl:col-span-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <TrendingUp size={19} className="text-[#BF3B50]" />
                          <h3 className="font-bold text-gray-800">
                            Task completion
                          </h3>
                        </div>

                        <p className="mt-1 text-sm text-gray-400">
                          Your overall task progress
                        </p>
                      </div>

                      <span className="rounded-lg bg-[#BF3B50]/10 px-3 py-1.5 text-sm font-bold text-[#BF3B50]">
                        {completionRate}%
                      </span>
                    </div>

                    <div className="mt-7">
                      <div className="mb-3 flex justify-between text-xs text-gray-500">
                        <span>Completed tasks</span>
                        <span>
                          {completedTasks} / {totalTasks}
                        </span>
                      </div>

                      <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#BF3B50] to-[#E17A88] transition-all duration-1000 ease-out"
                          style={{ width: `${completionRate}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-7 grid grid-cols-2 gap-4">
                      <div className="rounded-xl bg-green-50/80 p-4">
                        <div className="flex items-center gap-2 text-green-700">
                          <CheckCircle size={17} />
                          <span className="text-xs font-semibold">
                            Completed
                          </span>
                        </div>
                        <p className="mt-2 text-2xl font-bold text-gray-800">
                          {completedTasks}
                        </p>
                      </div>

                      <div className="rounded-xl bg-amber-50/80 p-4">
                        <div className="flex items-center gap-2 text-amber-700">
                          <Clock size={17} />
                          <span className="text-xs font-semibold">
                            Pending
                          </span>
                        </div>
                        <p className="mt-2 text-2xl font-bold text-gray-800">
                          {Number(stats.pending_tasks || 0)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Quick action card */}
                  <div className="animate-fade-up relative overflow-hidden rounded-2xl bg-white p-7 shadow-sm border border-gray-100">
                    <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#BF3B50]/[0.07] blur-2xl" />

                    <div className="relative">
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#BF3B50]/10 text-[#BF3B50]">
                        <FolderKanban size={23} />
                      </div>

                      <h3 className="text-lg font-bold text-gray-800">
                        Ready to get started?
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-gray-500">
                        Head over to your projects to manage work,
                        collaborate with members and track tasks.
                      </p>

                      <Link
                        to="/projects"
                        className="primary-button mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#BF3B50] px-4 py-3 text-sm font-semibold text-white"
                      >
                        View My Projects
                        <ArrowUpRight size={17} />
                      </Link>
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* No data state */}
            {!loading && !error && !stats && (
              <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm">
                <FolderKanban
                  size={36}
                  className="mx-auto text-[#BF3B50]"
                />
                <h3 className="mt-4 text-lg font-bold text-gray-800">
                  No dashboard data available
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Try refreshing the dashboard.
                </p>
                <button
                  onClick={loadDashboard}
                  className="primary-button mt-5 rounded-xl bg-[#BF3B50] px-5 py-3 text-sm font-semibold text-white"
                >
                  Refresh dashboard
                </button>
              </div>
            )}

            {/* Footer */}
            <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-gray-200/80 py-6 text-xs text-gray-400 sm:flex-row">
              <p>
                © {new Date().getFullYear()} ARTH Project Management.
                All rights reserved.
              </p>
              <p className="font-medium">
                Built for better project management.
              </p>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}

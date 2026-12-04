
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  Search,
  ListTodo,
  CalendarDays,
  UserRound,
  X,
  SlidersHorizontal,
  FolderKanban,
  Clock3,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { getProject } from "../services/projectService";
import { getProjectTasks, createTask } from "../services/taskService";

export default function ProjectTasks() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [creating, setCreating] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [hasNextPage, setHasNextPage] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
const pageSize = 10;

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    assignee_id: "",
    due_date: "",
  });

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [projectData, taskData] = await Promise.all([
        getProject(projectId),
        getProjectTasks(projectId, {
          search: search || undefined,
          status: status || undefined,
          priority: priority || undefined,
          skip: (currentPage - 1) * pageSize,
limit: pageSize + 1,
        }),
      ]);

      setProject(projectData);
      setTasks(taskData.slice(0, pageSize));
setHasNextPage(taskData.length > pageSize);

    } catch (err) {
      setError(err.response?.data?.detail || "Unable to load project tasks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  loadData();
}, [projectId, search, status, priority, currentPage]);

  const handleCreate = async (e) => {
    e.preventDefault();

    if (form.title.trim().length < 2) {
      setError("Task title must contain at least 2 characters.");
      return;
    }

    try {
      setCreating(true);
      setError("");

      await createTask(projectId, {
        title: form.title.trim(),
        description: form.description.trim() || null,
        priority: form.priority,
        assignee_id: form.assignee_id
          ? Number(form.assignee_id)
          : null,
        due_date: form.due_date || null,
      });

      setForm({
        title: "",
        description: "",
        priority: "Medium",
        assignee_id: "",
        due_date: "",
      });

      setShowForm(false);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to create task.");
    } finally {
      setCreating(false);
    }
  };

  const getPriorityStyle = (value) => {
    switch (value) {
      case "High":
        return "bg-red-50 text-red-700 border-red-100";
      case "Medium":
        return "bg-amber-50 text-amber-700 border-amber-100";
      case "Low":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      default:
        return "bg-gray-50 text-gray-600 border-gray-100";
    }
  };

  const getStatusStyle = (value) => {
    switch (value) {
      case "Completed":
        return "bg-emerald-50 text-emerald-700";
      case "In Progress":
        return "bg-blue-50 text-blue-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const completedCount = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const inProgressCount = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  if (loading && !project) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fffafa]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#BF3B50]/20 border-t-[#BF3B50]" />
          <p className="mt-4 text-sm font-medium text-gray-500">
            Loading project tasks...
          </p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fffafa] p-6">
        <div className="max-w-md rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-sm">
          <AlertCircle className="mx-auto text-[#BF3B50]" size={42} />
          <h2 className="mt-4 text-xl font-bold text-gray-900">
            Project not found
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            {error || "Unable to find this project."}
          </p>
          <button
            onClick={() => navigate("/projects")}
            className="mt-6 rounded-xl bg-[#BF3B50] px-5 py-3 text-sm font-bold text-white hover:bg-[#a82e43]"
          >
            Back to projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#fffafa] text-gray-800">
      <style>{`
        @keyframes taskFade {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes taskFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        .task-fade {
          animation: taskFade .6s ease-out both;
        }
        .task-float {
          animation: taskFloat 7s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .task-fade, .task-float {
            animation: none !important;
          }
        }
      `}</style>

      {/* Decorative background */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -right-36 -top-36 h-96 w-96 rounded-full bg-[#BF3B50]/[0.07] blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#BF3B50]/[0.06] blur-3xl" />

        <svg
          className="absolute right-0 top-0 h-[430px] w-[430px] opacity-[0.06]"
          viewBox="0 0 430 430"
          fill="none"
        >
          <circle cx="320" cy="90" r="100" stroke="#BF3B50" strokeWidth="2" />
          <circle cx="320" cy="90" r="70" stroke="#BF3B50" strokeWidth="2" />
          <path
            d="M180 0 C400 130 180 260 430 380"
            stroke="#BF3B50"
            strokeWidth="2"
          />
        </svg>

        <div className="task-float absolute left-[7%] top-[40%] h-5 w-5 rounded-md border-2 border-[#BF3B50]/20" />
        <div className="task-float absolute bottom-[15%] right-[8%] h-7 w-7 rounded-full border-2 border-[#BF3B50]/20" />
      </div>

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Back navigation */}
        <Link
          to={`/projects/${projectId}`}
          className="task-fade mb-7 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-[#BF3B50]"
        >
          <ArrowLeft size={18} />
          Back to project
        </Link>

        {/* Header */}
        <header className="task-fade mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#BF3B50]">
              <FolderKanban size={15} />
              {project.name}
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Project Tasks<span className="text-[#BF3B50]">.</span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500">
              Plan work, assign responsibilities, and track the progress of
              your project.
            </p>
          </div>

          <button
            onClick={() => {
              setShowForm((previous) => !previous);
              setError("");
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#BF3B50] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#BF3B50]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#a82e43]"
          >
            {showForm ? <X size={19} /> : <Plus size={19} />}
            {showForm ? "Close Form" : "Create Task"}
          </button>
        </header>

        {/* Overview cards */}
        <section className="task-fade mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">Total Tasks</p>
              <div className="rounded-xl bg-[#BF3B50]/10 p-2.5 text-[#BF3B50]">
                <ListTodo size={20} />
              </div>
            </div>
            <p className="mt-4 text-3xl font-extrabold text-gray-900">
              {tasks.length}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">In Progress</p>
              <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
                <Clock3 size={20} />
              </div>
            </div>
            <p className="mt-4 text-3xl font-extrabold text-gray-900">
              {inProgressCount}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">Completed</p>
              <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                <CheckCircle2 size={20} />
              </div>
            </div>
            <p className="mt-4 text-3xl font-extrabold text-gray-900">
              {completedCount}
            </p>
          </div>
        </section>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <p className="flex-1">{error}</p>
            <button
              onClick={() => setError("")}
              aria-label="Dismiss error"
              className="rounded-lg p-1 hover:bg-red-100"
            >
              <X size={17} />
            </button>
          </div>
        )}

        {/* Create task form */}
        {showForm && (
          <section className="task-fade mb-8 rounded-3xl border border-[#BF3B50]/10 bg-white p-6 shadow-[0_12px_40px_rgba(91,25,40,0.07)] sm:p-8">
            <div className="mb-7 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#BF3B50]/10 text-[#BF3B50]">
                <Plus size={24} />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-gray-900">
                  Create a New Task
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Add task details and assign responsibility.
                </p>
              </div>
            </div>

            <form onSubmit={handleCreate} className="space-y-5">
              <div>
                <label
                  htmlFor="task-title"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Task Title
                </label>
                <input
                  id="task-title"
                  required
                  minLength={2}
                  maxLength={200}
                  placeholder="e.g. Design homepage"
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm outline-none transition focus:border-[#BF3B50] focus:bg-white focus:ring-4 focus:ring-[#BF3B50]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="task-description"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Description
                </label>
                <textarea
                  id="task-description"
                  placeholder="Describe what needs to be done..."
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  rows={3}
                  className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm outline-none transition focus:border-[#BF3B50] focus:bg-white focus:ring-4 focus:ring-[#BF3B50]/10"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="task-priority"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Priority
                  </label>
                  <select
                    id="task-priority"
                    value={form.priority}
                    onChange={(e) =>
                      setForm({ ...form, priority: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm outline-none transition focus:border-[#BF3B50] focus:ring-4 focus:ring-[#BF3B50]/10"
                  >
                    <option value="Low">Low priority</option>
                    <option value="Medium">Medium priority</option>
                    <option value="High">High priority</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="task-assignee"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Assignee User ID
                  </label>
                  <input
                    id="task-assignee"
                    type="number"
                    min="1"
                    placeholder="Optional user ID"
                    value={form.assignee_id}
                    onChange={(e) =>
                      setForm({ ...form, assignee_id: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm outline-none transition focus:border-[#BF3B50] focus:ring-4 focus:ring-[#BF3B50]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="task-due-date"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Due Date
                  </label>
                  <input
                    id="task-due-date"
                    type="date"
                    value={form.due_date}
                    onChange={(e) =>
                      setForm({ ...form, due_date: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm outline-none transition focus:border-[#BF3B50] focus:ring-4 focus:ring-[#BF3B50]/10"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <button
                  type="submit"
                  disabled={creating || form.title.trim().length < 2}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#BF3B50] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#BF3B50]/15 transition hover:-translate-y-0.5 hover:bg-[#a82e43] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {creating ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <Plus size={18} />
                      Create Task
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  disabled={creating}
                  className="rounded-xl border border-gray-200 px-6 py-3.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Filters */}
        <section className="task-fade mb-7 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-2">
            <SlidersHorizontal size={19} className="text-[#BF3B50]" />
            <h2 className="font-extrabold text-gray-900">Find Tasks</h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => {
  setSearch(e.target.value);
  setCurrentPage(1);
}}
                aria-label="Search tasks"
                className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-[#BF3B50] focus:bg-white focus:ring-4 focus:ring-[#BF3B50]/10"
              />
            </div>

            <select
              value={status}
              onChange={(e) => {
  setStatus(e.target.value);
  setCurrentPage(1);
}}
              aria-label="Filter by status"
              className="rounded-xl border border-gray-200 bg-gray-50/70 px-3 py-3 text-sm outline-none transition focus:border-[#BF3B50] focus:ring-4 focus:ring-[#BF3B50]/10"
            >
              <option value="">All statuses</option>
              <option value="Todo">Todo</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <select
              value={priority}
              onChange={(e) => {
  setPriority(e.target.value);
  setCurrentPage(1);
}}
              aria-label="Filter by priority"
              className="rounded-xl border border-gray-200 bg-gray-50/70 px-3 py-3 text-sm outline-none transition focus:border-[#BF3B50] focus:ring-4 focus:ring-[#BF3B50]/10"
            >
              <option value="">All priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        </section>

        {/* Task list heading */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900">
              Task List
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {tasks.length} {tasks.length === 1 ? "task" : "tasks"} found
            </p>
          </div>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-2xl border border-gray-100 bg-white p-6"
              >
                <div className="h-5 w-1/3 rounded bg-gray-100" />
                <div className="mt-4 h-3 w-2/3 rounded bg-gray-100" />
                <div className="mt-5 h-7 w-40 rounded-full bg-gray-100" />
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && tasks.length === 0 && (
          <div className="rounded-3xl border border-dashed border-[#BF3B50]/25 bg-white px-6 py-14 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#BF3B50]/10 text-[#BF3B50]">
              <ListTodo size={38} />
            </div>
            <h3 className="mt-6 text-xl font-extrabold text-gray-900">
              No tasks found
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
              Create a task to get started, or change your filters to see
              existing tasks.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setStatus("");
                setPriority("");
                setShowForm(true);
              }}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#BF3B50] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#a82e43]"
            >
              <Plus size={18} />
              Create a Task
            </button>
          </div>
        )}

        {/* Task cards */}
        {!loading && tasks.length > 0 && (
          <div className="space-y-4">
            {tasks.map((task, index) => (
              <Link
                key={task.id}
                to={`/tasks/${task.id}`}
                className="task-fade group block rounded-2xl border border-gray-100 bg-white p-5 shadow-[0_5px_22px_rgba(91,25,40,0.035)] transition duration-300 hover:-translate-y-1 hover:border-[#BF3B50]/25 hover:shadow-[0_12px_32px_rgba(91,25,40,0.08)] sm:p-6"
                style={{ animationDelay: `${index * 55}ms` }}
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#BF3B50]/10 text-[#BF3B50] transition group-hover:scale-105">
                        <ListTodo size={20} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="break-words text-base font-extrabold text-gray-900 transition group-hover:text-[#BF3B50] sm:text-lg">
                          {task.title}
                        </h3>
                        <p className="mt-1 break-words text-sm leading-6 text-gray-500">
                          {task.description || "No description provided."}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2 sm:justify-end">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-bold ${getStatusStyle(task.status)}`}
                    >
                      {task.status}
                    </span>
                    <span
                      className={`rounded-full border px-3 py-1.5 text-xs font-bold ${getPriorityStyle(task.priority)}`}
                    >
                      {task.priority}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-gray-100 pt-4 text-xs text-gray-400">
                  <span className="font-semibold text-gray-500">
                    Task #{task.id}
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <UserRound size={14} />
                    {task.assignee_id ?? "Unassigned"}
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={14} />
                    {task.due_date || "No due date"}
                  </span>

                  <span className="ml-auto inline-flex items-center gap-1 font-bold text-[#BF3B50] transition group-hover:gap-2">
                    View details
                    <ArrowLeft className="rotate-180" size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
        {!loading && tasks.length > 0 && (
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => setCurrentPage((page) => page - 1)}
              disabled={currentPage === 1 || loading}
              className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <span className="text-sm font-semibold text-gray-500">
              Page {currentPage}
            </span>

            <button
              onClick={() => setCurrentPage((page) => page + 1)}
              disabled={!hasNextPage || loading}
              className="rounded-xl bg-[#BF3B50] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#a82e43] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
        <footer className="mt-14 border-t border-[#BF3B50]/10 py-6 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} ARTH Project Management Platform
          <span className="mx-2 text-[#BF3B50]">•</span>
          Organize. Collaborate. Achieve.
        </footer>
      </main>
    </div>
  );
}

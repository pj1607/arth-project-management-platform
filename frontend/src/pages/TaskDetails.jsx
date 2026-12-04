import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle,
  Trash2,
  Save,
  ListTodo,
  CalendarDays,
  UserRound,
  FolderKanban,
  AlertCircle,
  CheckCircle2,
  Clock3,
  Flag,
  ShieldCheck,
} from "lucide-react";
import {
  getTask,
  updateTask,
  deleteTask,
  completeTask,
} from "../services/taskService";
import { useAuth } from "../context/AuthContext";
import { getProject } from "../services/projectService";

export default function TaskDetails() {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [project, setProject] = useState(null);

  const [task, setTask] = useState(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "Todo",
    priority: "Medium",
    assignee_id: "",
    due_date: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const loadTask = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getTask(taskId);
      const projectData = await getProject(data.project_id);

      setTask(data);
      setProject(projectData);

      setForm({
        title: data.title,
        description: data.description || "",
        status: data.status,
        priority: data.priority,
        assignee_id: data.assignee_id ?? "",
        due_date: data.due_date || "",
      });
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to load task.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTask();
  }, [taskId]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (form.title.trim().length < 2) {
      setError("Task title must contain at least 2 characters.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const updated = await updateTask(taskId, {
        title: form.title.trim(),
        description: form.description.trim() || null,
        status: form.status,
        priority: form.priority,
        assignee_id: form.assignee_id
          ? Number(form.assignee_id)
          : null,
        due_date: form.due_date || null,
      });

      setTask(updated);
      setForm({
        title: updated.title,
        description: updated.description || "",
        status: updated.status,
        priority: updated.priority,
        assignee_id: updated.assignee_id ?? "",
        due_date: updated.due_date || "",
      });

      setMessage("Task updated successfully.");
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to update task.");
    } finally {
      setSaving(false);
    }
  };

  const handleComplete = async () => {
    try {
      setSaving(true);
      setError("");
      setMessage("");

      const updated = await completeTask(taskId);
      setTask(updated);

      setForm((previous) => ({
        ...previous,
        status: updated.status,
      }));

      setMessage("Task marked as completed.");
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to complete task.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      setSaving(true);
      setError("");

      await deleteTask(taskId);
      navigate(`/projects/${task.project_id}/tasks`);
    } catch (err) {
      setShowDeleteModal(false);
      setError(err.response?.data?.detail || "Unable to delete task.");
    } finally {
      setSaving(false);
    }
  };

  const getStatusStyle = (value) => {
    switch (value) {
      case "Completed":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "In Progress":
        return "bg-blue-50 text-blue-700 border-blue-100";
      default:
        return "bg-gray-100 text-gray-600 border-gray-200";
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

  // Task action permissions
  const canCompleteTask =
    task?.assignee_id === user?.id &&
    task?.status !== "Completed";

  const canDeleteTask =
    project?.owner_id === user?.id &&
    task?.status === "Todo";

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fffafa]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#BF3B50]/20 border-t-[#BF3B50]" />
          <p className="mt-4 text-sm font-medium text-gray-500">
            Loading task details...
          </p>
        </div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fffafa] p-6">
        <div className="max-w-md rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-sm">
          <AlertCircle className="mx-auto text-[#BF3B50]" size={42} />

          <h2 className="mt-4 text-xl font-bold text-gray-900">
            Task not found
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {error || "Unable to find this task."}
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
        @keyframes detailFade {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes detailFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        .detail-fade {
          animation: detailFade .65s ease-out both;
        }
        .detail-float {
          animation: detailFloat 7s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .detail-fade, .detail-float {
            animation: none !important;
          }
        }
      `}</style>

      {/* Background decoration */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -right-36 -top-36 h-96 w-96 rounded-full bg-[#BF3B50]/[0.07] blur-3xl" />
        <div className="absolute -bottom-36 -left-36 h-96 w-96 rounded-full bg-[#BF3B50]/[0.06] blur-3xl" />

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

        <div className="detail-float absolute left-[8%] top-[35%] h-5 w-5 rounded-md border-2 border-[#BF3B50]/20" />
        <div className="detail-float absolute bottom-[18%] right-[9%] h-7 w-7 rounded-full border-2 border-[#BF3B50]/20" />
      </div>

      <main className="relative z-10 mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Back navigation */}
        <Link
          to={`/projects/${task.project_id}/tasks`}
          className="detail-fade mb-7 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-[#BF3B50]"
        >
          <ArrowLeft size={18} />
          Back to tasks
        </Link>

        {/* Header */}
        <header className="detail-fade mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#BF3B50]">
              <ListTodo size={15} />
              Task #{task.id}
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Task Details<span className="text-[#BF3B50]">.</span>
            </h1>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              View, edit, and manage your task information.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span
              className={`rounded-full border px-3 py-2 text-xs font-bold ${getStatusStyle(task.status)}`}
            >
              {task.status}
            </span>

            <span
              className={`rounded-full border px-3 py-2 text-xs font-bold ${getPriorityStyle(task.priority)}`}
            >
              {task.priority} Priority
            </span>
          </div>
        </header>

        {/* Feedback messages */}
        {error && (
          <div
            role="alert"
            className="mb-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0" />

            <p className="flex-1">{error}</p>

            <button
              onClick={() => setError("")}
              aria-label="Dismiss error"
              className="rounded-lg p-1 hover:bg-red-100"
            >
              ×
            </button>
          </div>
        )}

        {message && (
          <div
            role="status"
            className="mb-5 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-700"
          >
            <CheckCircle2 size={18} />
            {message}
          </div>
        )}

        {/* Edit task card */}
        <section className="detail-fade rounded-3xl border border-gray-100 bg-white p-6 shadow-[0_12px_40px_rgba(91,25,40,0.06)] sm:p-8">
          <div className="mb-7 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#BF3B50]/10 text-[#BF3B50]">
              <ListTodo size={24} />
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-gray-900">
                Edit Task
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Update task information and progress.
              </p>
            </div>
          </div>

          <form onSubmit={handleUpdate} className="space-y-5">
            {/* Title */}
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
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
                className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm outline-none transition focus:border-[#BF3B50] focus:bg-white focus:ring-4 focus:ring-[#BF3B50]/10"
              />
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="task-description"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Description
              </label>

              <textarea
                id="task-description"
                rows={4}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm leading-6 outline-none transition focus:border-[#BF3B50] focus:bg-white focus:ring-4 focus:ring-[#BF3B50]/10"
                placeholder="Describe the task..."
              />
            </div>

            {/* Status and priority */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="task-status"
                  className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700"
                >
                  <CheckCircle2 size={16} className="text-[#BF3B50]" />
                  Status
                </label>

                <select
                  id="task-status"
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm outline-none transition focus:border-[#BF3B50] focus:ring-4 focus:ring-[#BF3B50]/10"
                >
                  <option value="Todo">Todo</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="task-priority"
                  className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700"
                >
                  <Flag size={16} className="text-[#BF3B50]" />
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
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              {/* Assignee */}
              <div>
                <label
                  htmlFor="task-assignee"
                  className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700"
                >
                  <UserRound size={16} className="text-[#BF3B50]" />
                  Assignee User ID
                </label>

                <input
                  id="task-assignee"
                  type="number"
                  min="1"
                  value={form.assignee_id}
                  onChange={(e) =>
                    setForm({ ...form, assignee_id: e.target.value })
                  }
                  placeholder="Optional user ID"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm outline-none transition focus:border-[#BF3B50] focus:ring-4 focus:ring-[#BF3B50]/10"
                />
              </div>

              {/* Due date */}
              <div>
                <label
                  htmlFor="task-due-date"
                  className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700"
                >
                  <CalendarDays size={16} className="text-[#BF3B50]" />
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

            {/* Save button */}
            <div className="border-t border-gray-100 pt-5">
              <button
                type="submit"
                disabled={saving || form.title.trim().length < 2}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#BF3B50] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#BF3B50]/15 transition hover:-translate-y-0.5 hover:bg-[#a82e43] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                {saving ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={18} />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* Task information */}
        <section className="detail-fade mt-6 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#BF3B50]/10 text-[#BF3B50]">
              <ShieldCheck size={22} />
            </div>

            <div>
              <h2 className="text-lg font-extrabold text-gray-900">
                Task Information
              </h2>

              <p className="text-sm text-gray-500">
                Reference details for this task.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-gray-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Created By
              </p>

              <p className="mt-2 font-bold text-gray-800">
                User #{task.creator_id}
              </p>
            </div>

            <div className="rounded-2xl bg-gray-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Assigned To
              </p>

              <p className="mt-2 font-bold text-gray-800">
                {task.assignee_id
                  ? `User #${task.assignee_id}`
                  : "Unassigned"}
              </p>
            </div>

            <div className="rounded-2xl bg-gray-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Due Date
              </p>

              <p className="mt-2 font-bold text-gray-800">
                {task.due_date || "No due date"}
              </p>
            </div>

            <div className="rounded-2xl bg-gray-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Project
              </p>

              <p className="mt-2 inline-flex items-center gap-2 font-bold text-gray-800">
                <FolderKanban size={16} className="text-[#BF3B50]" />
                Project #{task.project_id}
              </p>
            </div>
          </div>
        </section>

        {/* Task actions */}
        <section className="detail-fade mt-6 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-lg font-extrabold text-gray-900">
            Task Actions
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Actions depend on your role and the task's current status.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {canCompleteTask && (
              <button
                onClick={handleComplete}
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-emerald-700 disabled:opacity-50"
              >
                <CheckCircle size={18} />
                Mark Completed
              </button>
            )}

            {canDeleteTask && (
              <button
                onClick={() => setShowDeleteModal(true)}
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-bold text-red-600 transition hover:-translate-y-0.5 hover:bg-red-100 disabled:opacity-50"
              >
                <Trash2 size={18} />
                Delete Task
              </button>
            )}
          </div>
        </section>

        <footer className="mt-12 border-t border-[#BF3B50]/10 py-6 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} ARTH Project Management Platform
          <span className="mx-2 text-[#BF3B50]">•</span>
          Organize. Collaborate. Achieve.
        </footer>
      </main>

      {/* Delete confirmation modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
            className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
              <Trash2 size={26} />
            </div>

            <h2
              id="delete-modal-title"
              className="mt-5 text-center text-xl font-extrabold text-gray-900"
            >
              Delete this task?
            </h2>

            <p className="mt-3 text-center text-sm leading-6 text-gray-500">
              Are you sure you want to delete this task? This action cannot be
              undone.
            </p>

            <div className="mt-7 flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                disabled={saving}
                className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-bold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={saving}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {saving ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
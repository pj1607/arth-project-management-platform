
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle, Trash2, Save } from "lucide-react";
import {
  getTask,
  updateTask,
  deleteTask,
  completeTask,
} from "../services/taskService";

export default function TaskDetails() {
  const { taskId } = useParams();
  const navigate = useNavigate();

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

  const loadTask = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getTask(taskId);
      setTask(data);

      setForm({
  title: data.title,
  description: data.description || "",
  status: data.status,
  priority: data.priority,
  assignee_id: data.assignee_id ?? "",
  due_date: data.due_date || "",
});
    } catch (err) {
      setError(
        err.response?.data?.detail || "Unable to load task."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTask();
  }, [taskId]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const updated = await updateTask(taskId, {
        title: form.title,
        description: form.description || null,
        status: form.status,
        priority: form.priority,
        assignee_id: form.assignee_id
          ? Number(form.assignee_id)
          : null,
        due_date: form.due_date || null,
      });

      setTask(updated);
      setMessage("Task updated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.detail || "Unable to update task."
      );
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
      setMessage("Task marked as completed.");
    } catch (err) {
      setError(
        err.response?.data?.detail || "Unable to complete task."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      setSaving(true);
      setError("");

      await deleteTask(taskId);
      navigate(`/projects/${task.project_id}/tasks`);
    } catch (err) {
      setError(
        err.response?.data?.detail || "Unable to delete task."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading task...
      </div>
    );
  }

  if (!task) {
    return (
      <div className="p-8">
        <p className="text-red-600">{error || "Task not found."}</p>
        <button
          onClick={() => navigate("/projects")}
          className="mt-4 text-blue-600"
        >
          Back to projects
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-3xl mx-auto">
        <Link
          to={`/projects/${task.project_id}/tasks`}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-6"
        >
          <ArrowLeft size={18} />
          Back to tasks
        </Link>

        <div className="bg-white border rounded-xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
              <p className="text-sm text-gray-500">
                Task #{task.id}
              </p>
              <h1 className="text-2xl font-bold text-gray-900">
                Task Details
              </h1>
            </div>

            <span className="text-sm bg-gray-100 px-3 py-2 rounded-full">
              {task.status}
            </span>
          </div>

          {error && (
            <div className="bg-red-50 text-red-700 p-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          {message && (
            <div className="bg-green-50 text-green-700 p-3 rounded-lg mb-4">
              {message}
            </div>
          )}

          <form onSubmit={handleUpdate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Task title
              </label>
              <input
                required
                minLength={2}
                maxLength={200}
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Description
              </label>
              <textarea
                rows={4}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Priority
                </label>
                <select
                  value={form.priority}
                  onChange={(e) =>
                    setForm({ ...form, priority: e.target.value })
                  }
                  className="w-full border rounded-lg px-3 py-2"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
              <div>
  <label className="block text-sm font-medium mb-1">
    Status
  </label>
  <select
    value={form.status}
    onChange={(e) =>
      setForm({ ...form, status: e.target.value })
    }
    className="w-full border rounded-lg px-3 py-2"
  >
    <option value="Todo">Todo</option>
    <option value="In Progress">In Progress</option>
    <option value="Completed">Completed</option>
  </select>
</div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Assignee user ID
                </label>
                <input
                  type="number"
                  min="1"
                  value={form.assignee_id}
                  onChange={(e) =>
                    setForm({ ...form, assignee_id: e.target.value })
                  }
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
              <div>
  <label className="block text-sm font-medium mb-1">
    Due Date
  </label>
  <input
    type="date"
    value={form.due_date}
    onChange={(e) =>
      setForm({ ...form, due_date: e.target.value })
    }
    className="border rounded-lg px-3 py-2 w-full"
  />
</div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              <Save size={17} />
              {saving ? "Saving..." : "Save changes"}
            </button>
          </form>

          <div className="border-t mt-6 pt-5">
            <div className="text-sm text-gray-500 space-y-1 mb-5">
              <p>Created by user: {task.creator_id}</p>
              <p>Assigned to: {task.assignee_id ?? "Nobody"}</p>
                <p>Due Date: {task.due_date || "No due date"}</p>
              <p>Project ID: {task.project_id}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              {task.status !== "Completed" && (
                <button
                  onClick={handleComplete}
                  disabled={saving}
                  className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
                >
                  <CheckCircle size={17} />
                  Mark completed
                </button>
              )}

              <button
                onClick={handleDelete}
                disabled={saving}
                className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50"
              >
                <Trash2 size={17} />
                Delete task
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

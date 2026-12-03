
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Plus, Search, ListTodo } from "lucide-react";
import { getProject } from "../services/projectService";
import {
  getProjectTasks,
  createTask,
} from "../services/taskService";

export default function ProjectTasks() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [creating, setCreating] = useState(false);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");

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
          skip: 0,
          limit: 100,
        }),
      ]);

      setProject(projectData);
      setTasks(taskData);
    } catch (err) {
      setError(
        err.response?.data?.detail || "Unable to load project tasks."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [projectId, search, status, priority]);

  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      setCreating(true);
      setError("");

      await createTask(projectId, {
  title: form.title,
  description: form.description || null,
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

      await loadData();
    } catch (err) {
      setError(
        err.response?.data?.detail || "Unable to create task."
      );
    } finally {
      setCreating(false);
    }
  };

  if (loading && !project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading tasks...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="p-8">
        <p className="text-red-600">{error || "Project not found."}</p>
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
      <div className="max-w-6xl mx-auto">
        <Link
          to={`/projects/${projectId}`}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-6"
        >
          <ArrowLeft size={18} />
          Back to project
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div>
            <p className="text-sm text-gray-500">{project.name}</p>
            <h1 className="text-3xl font-bold text-gray-900">
              Tasks
            </h1>
          </div>
          <span className="text-sm text-gray-500">
            {tasks.length} tasks found
          </span>
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded-lg mb-5">
            {error}
          </div>
        )}

        <div className="bg-white border rounded-xl p-5 mb-6">
          <h2 className="font-semibold text-lg mb-4">
            Create a task
          </h2>

          <form onSubmit={handleCreate} className="space-y-4">
            <input
              required
              minLength={2}
              maxLength={200}
              placeholder="Task title"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
              className="w-full border rounded-lg px-3 py-2"
            />

            <textarea
              placeholder="Task description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full border rounded-lg px-3 py-2"
              rows={3}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <select
                value={form.priority}
                onChange={(e) =>
                  setForm({ ...form, priority: e.target.value })
                }
                className="border rounded-lg px-3 py-2"
              >
                <option value="Low">Low priority</option>
                <option value="Medium">Medium priority</option>
                <option value="High">High priority</option>
              </select>

              <input
                type="number"
                min="1"
                placeholder="Assignee user ID (optional)"
                value={form.assignee_id}
                onChange={(e) =>
                  setForm({ ...form, assignee_id: e.target.value })
                }
                className="border rounded-lg px-3 py-2"
              />
              <input
  type="date"
  value={form.due_date}
  onChange={(e) =>
    setForm({ ...form, due_date: e.target.value })
  }
  className="border rounded-lg px-3 py-2"
/>
            </div>

            <button
              type="submit"
              disabled={creating}
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              <Plus size={18} />
              {creating ? "Creating..." : "Create task"}
            </button>
          </form>
        </div>

        <div className="bg-white border rounded-xl p-5 mb-6">
          <h2 className="font-semibold mb-4">Find tasks</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-3 text-gray-400"
              />
              <input
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border rounded-lg pl-10 pr-3 py-2"
              />
            </div>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="border rounded-lg px-3 py-2"
            >
              <option value="">All statuses</option>
              <option value="Todo">Todo</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="border rounded-lg px-3 py-2"
            >
              <option value="">All priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        </div>

        <div className="space-y-3">
          {tasks.length === 0 ? (
            <div className="bg-white border rounded-xl p-10 text-center">
              <ListTodo
                size={35}
                className="mx-auto text-gray-400 mb-3"
              />
              <h3 className="font-semibold text-gray-800">
                No tasks found
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                Create a task or change your filters.
              </p>
            </div>
          ) : (
            tasks.map((task) => (
              <Link
                key={task.id}
                to={`/tasks/${task.id}`}
                className="block bg-white border rounded-xl p-4 hover:border-blue-400 hover:shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {task.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {task.description || "No description"}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="bg-gray-100 px-3 py-1 rounded-full">
                      {task.status}
                    </span>
                    <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                      {task.priority}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-gray-400 mt-3">
                  Task #{task.id} · Assignee:{" "}
                  {task.assignee_id ?? "Unassigned"}
                </p>
                <p className="text-sm text-gray-600 mt-2">
  Due: {task.due_date || "No due date"}
</p>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

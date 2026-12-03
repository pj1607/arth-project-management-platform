import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FolderKanban, Plus, ArrowRight } from "lucide-react";
import { getProjects, createProject } from "../services/projectService";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  const loadProjects = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getProjects();
      setProjects(data);
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to load projects.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setSaving(true);

      const newProject = await createProject({
        name,
        description: description || null,
      });

      setProjects((previous) => [newProject, ...previous]);
      setName("");
      setDescription("");
      setShowForm(false);
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to create project.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Projects</h1>
            <p className="mt-1 text-gray-500">
              Manage and organize your projects.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            <Plus size={18} />
            New Project
          </button>
        </div>

        {error && (
          <p className="mb-5 rounded-lg bg-red-100 p-3 text-red-700">
            {error}
          </p>
        )}

        {showForm && (
          <form
            onSubmit={handleCreate}
            className="mb-8 rounded-xl border bg-white p-6 shadow-sm"
          >
            <h2 className="mb-5 text-lg font-semibold">Create Project</h2>

            <div className="mb-4">
              <label className="mb-2 block text-sm font-medium">
                Project Name
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={150}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter project name"
                className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
              />
            </div>

            <div className="mb-5">
              <label className="mb-2 block text-sm font-medium">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your project"
                rows={3}
                className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-blue-600 px-5 py-2 text-white disabled:opacity-50"
              >
                {saving ? "Creating..." : "Create Project"}
              </button>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border px-5 py-2"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {loading && (
          <p className="rounded-lg bg-white p-6 text-gray-500">
            Loading projects...
          </p>
        )}

        {!loading && !error && projects.length === 0 && (
          <div className="rounded-xl border bg-white p-12 text-center">
            <FolderKanban className="mx-auto mb-4 text-gray-400" size={45} />
            <h2 className="text-lg font-semibold">No projects yet</h2>
            <p className="mt-2 text-gray-500">
              Create your first project to get started.
            </p>
          </div>
        )}

        {!loading && projects.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.id}
                className="rounded-xl border bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
                    <FolderKanban size={22} />
                  </div>
                  <span className="text-xs text-gray-400">
                    Project #{project.id}
                  </span>
                </div>

                <h2 className="text-lg font-semibold text-gray-800">
                  {project.name}
                </h2>

                <p className="mt-2 min-h-12 text-sm text-gray-500">
                  {project.description || "No description provided."}
                </p>

                <Link
                  to={`/projects/${project.id}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                >
                  View Project <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
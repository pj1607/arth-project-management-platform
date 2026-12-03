import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getProject,
  updateProject,
  deleteProject,
  addProjectMember,
} from "../services/projectService";
import { Link } from "react-router-dom";

export default function ProjectDetails() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");

  const loadProject = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getProject(projectId);

      setProject(data);
      setName(data.name);
      setDescription(data.description || "");
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to load project.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProject();
  }, [projectId]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const updated = await updateProject(projectId, {
        name,
        description: description || null,
      });

      setProject(updated);
      setMessage("Project updated successfully.");
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to update project.");
    } finally {
      setSaving(false);
    }
  };

  const handleAddMember = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      await addProjectMember(projectId, email);

      setEmail("");
      setMessage("Member added successfully.");
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to add member.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    try {
      await deleteProject(projectId);
      navigate("/projects");
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to delete project.");
    }
  };

  if (loading) {
    return <div className="p-8 text-gray-600">Loading project...</div>;
  }

  if (!project) {
    return (
      <div className="p-8">
        <p className="text-red-600">
          {error || "Project not found."}
        </p>
        <button
          onClick={() => navigate("/projects")}
          className="mt-4 text-blue-600 underline"
        >
          Back to Projects
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-4xl">

        <button
          onClick={() => navigate("/projects")}
          className="mb-5 text-sm font-medium text-blue-600"
        >
          ← Back to Projects
        </button>

        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h1 className="mb-6 text-2xl font-bold text-gray-800">
            Project Details
          </h1>
          <Link
  to={`/projects/${projectId}/tasks`}
  className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg"
>
  Manage Tasks
</Link>

          {error && (
            <p className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
              {error}
            </p>
          )}

          {message && (
            <p className="mb-4 rounded-lg bg-green-100 p-3 text-green-700">
              {message}
            </p>
          )}

          <form onSubmit={handleUpdate} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Project Name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                minLength={2}
                maxLength={150}
                required
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="w-full rounded-lg border p-3"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-blue-600 px-5 py-2 text-white disabled:opacity-50"
            >
              {saving ? "Saving..." : "Update Project"}
            </button>
          </form>

          <div className="my-8 border-t" />

          <h2 className="mb-4 text-lg font-semibold">
            Add Project Member
          </h2>

          <form onSubmit={handleAddMember} className="flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter member's registered email"
              className="flex-1 rounded-lg border p-3"
            />

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-green-600 px-5 py-3 text-white disabled:opacity-50"
            >
              Add Member
            </button>
          </form>

          <p className="mt-2 text-xs text-gray-500">
            Only the project owner can add members. The user must already
            have an ARTH account.
          </p>

          <div className="my-8 border-t" />

          <button
            onClick={handleDelete}
            className="rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700"
          >
            Delete Project
          </button>
        </div>
      </div>
    </div>
  );
}
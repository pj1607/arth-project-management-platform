
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getProject,
  updateProject,
  deleteProject,
  addProjectMember,
  getProjectMembers,
removeProjectMember,
} from "../services/projectService";
import { useAuth } from "../context/AuthContext";

export default function ProjectDetails() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
const [members, setMembers] = useState([]);
const [removingMemberId, setRemovingMemberId] = useState(null);

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");

  const loadProject = async () => {
    try {
      setLoading(true);
      setError("");

      const [data, memberData] = await Promise.all([
  getProject(projectId),
  getProjectMembers(projectId),
]);

setMembers(memberData);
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
        name: name.trim(),
        description: description.trim() || null,
      });

      setProject(updated);
      setName(updated.name);
      setDescription(updated.description || "");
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

      await addProjectMember(projectId, email.trim());
      const updatedMembers = await getProjectMembers(projectId);
setMembers(updatedMembers);

      setEmail("");
      setMessage("Member added successfully.");
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to add member.");
    } finally {
      setSaving(false);
    }
  };
  const handleRemoveMember = async (member) => {
  const confirmed = window.confirm(
    `Remove ${member.name} from this project?`
  );

  if (!confirmed) return;

  try {
    setRemovingMemberId(member.user_id);
    setError("");
    setMessage("");

    await removeProjectMember(projectId, member.user_id);

    setMembers((previous) =>
      previous.filter((item) => item.user_id !== member.user_id)
    );

    setMessage("Member removed successfully.");
  } catch (err) {
    setError(
      err.response?.data?.detail || "Unable to remove member."
    );
  } finally {
    setRemovingMemberId(null);
  }
};

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setDeleting(true);
      setError("");

      await deleteProject(projectId);
      navigate("/projects");
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to delete project.");
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fffafa]">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#BF3B50]/15 border-t-[#BF3B50]" />
          <p className="mt-4 text-sm font-medium text-gray-500">
            Loading your project...
          </p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fffafa] px-5">
        <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v5m0 3h.01" />
            </svg>
          </div>
          <h2 className="mt-5 text-xl font-bold text-gray-900">
            Project not found
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            {error || "This project may have been deleted or you don't have access."}
          </p>
          <button
            onClick={() => navigate("/projects")}
            className="mt-6 rounded-xl bg-[#BF3B50] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#a82e43]"
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#fffafa] text-gray-800">
      <style>{`
        @keyframes projectFade {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes projectFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .project-fade { animation: projectFade .65s ease-out both; }
        .project-float { animation: projectFloat 7s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .project-fade, .project-float { animation: none !important; }
        }
      `}</style>

      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-[#BF3B50]/[0.07] blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-[#BF3B50]/[0.06] blur-3xl" />

        <svg
          className="absolute right-0 top-0 h-[500px] w-[500px] opacity-[0.07]"
          viewBox="0 0 500 500"
          fill="none"
        >
          <circle cx="350" cy="100" r="100" stroke="#BF3B50" strokeWidth="2" />
          <circle cx="350" cy="100" r="70" stroke="#BF3B50" strokeWidth="2" />
          <path d="M250 0 C450 120 180 280 500 400" stroke="#BF3B50" strokeWidth="2" />
        </svg>

        <div className="project-float absolute left-[8%] top-[30%] h-5 w-5 rounded-md border-2 border-[#BF3B50]/20" />
        <div className="project-float absolute bottom-[20%] right-[12%] h-7 w-7 rounded-full border-2 border-[#BF3B50]/20" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Navigation */}
        <div className="project-fade mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#BF3B50] transition hover:gap-3"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m15 18-6-6 6-6" />
              </svg>
              Back to Projects
            </Link>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
              ARTH Workspace
            </p>
          </div>

          <Link
            to={`/projects/${projectId}/tasks`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#BF3B50] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#BF3B50]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#a82e43]"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />
            </svg>
            Manage Tasks
          </Link>
        </div>

        {/* Project header */}
        <div className="project-fade relative mb-8 overflow-hidden rounded-3xl bg-[#BF3B50] p-7 text-white shadow-xl shadow-[#BF3B50]/15 sm:p-10">
          <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/15" />
          <div className="absolute -right-5 -top-12 h-52 w-52 rounded-full border border-white/15" />
          <div className="absolute -bottom-28 left-[35%] h-64 w-64 rounded-full bg-white/[0.06]" />

          <div className="relative z-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider">
              <span className="h-2 w-2 rounded-full bg-white" />
              Project Overview
            </div>

            <h1 className="max-w-2xl break-words text-3xl font-extrabold leading-tight sm:text-4xl">
              {project.name}
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
              {project.description || "Manage your project details, team members, and tasks from one workspace."}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="rounded-xl border border-white/20 bg-white/10 px-4 py-3">
                <p className="text-xs text-white/65">Project ID</p>
                <p className="mt-1 font-semibold">#{projectId}</p>
              </div>
              <div className="rounded-xl border border-white/20 bg-white/10 px-4 py-3">
                <p className="text-xs text-white/65">Workspace</p>
                <p className="mt-1 font-semibold">ARTH Projects</p>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications */}
        {error && (
          <div role="alert" className="project-fade mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <svg className="mt-0.5 h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v5m0 3h.01" />
            </svg>
            {error}
          </div>
        )}

        {message && (
          <div role="status" className="project-fade mb-6 flex items-center gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
            <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m5 12 4 4L19 6" />
            </svg>
            {message}
          </div>
        )}

        <div className="grid gap-7 lg:grid-cols-[1.4fr_0.9fr]">

          {/* Edit project */}
          <section className="project-fade rounded-3xl border border-gray-100 bg-white p-6 shadow-[0_12px_40px_rgba(91,25,40,0.06)] sm:p-8">
            <div className="mb-7 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#BF3B50]/10 text-[#BF3B50]">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-gray-900">Project Settings</h2>
                <p className="mt-1 text-sm text-gray-500">Update your project information</p>
              </div>
            </div>

            <form onSubmit={handleUpdate} className="space-y-6">
              <div>
                <label htmlFor="project-name" className="mb-2 block text-sm font-semibold text-gray-700">
                  Project Name
                </label>
                <input
                  id="project-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  minLength={2}
                  maxLength={150}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm outline-none transition focus:border-[#BF3B50] focus:bg-white focus:ring-4 focus:ring-[#BF3B50]/10"
                  placeholder="Enter project name"
                />
              </div>

              <div>
                <label htmlFor="project-description" className="mb-2 block text-sm font-semibold text-gray-700">
                  Description
                </label>
                <textarea
                  id="project-description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={5}
                  maxLength={2000}
                  className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm leading-6 outline-none transition focus:border-[#BF3B50] focus:bg-white focus:ring-4 focus:ring-[#BF3B50]/10"
                  placeholder="Describe what this project is about..."
                />
                <p className="mt-2 text-right text-xs text-gray-400">
                  {description.length}/2000 characters
                </p>
              </div>

              <button
                type="submit"
                disabled={saving || !name.trim()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#BF3B50] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#BF3B50]/15 transition duration-300 hover:-translate-y-0.5 hover:bg-[#a82e43] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
              >
                {saving ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Saving...
                  </>
                ) : (
                  <>
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                    Save Changes
                  </>
                )}
              </button>
            </form>
          </section>

          {/* Team member section */}
          <div className="space-y-7">

            <section className="project-fade rounded-3xl border border-gray-100 bg-white p-6 shadow-[0_12px_40px_rgba(91,25,40,0.06)] sm:p-7">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#BF3B50]/10 text-[#BF3B50]">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="9" cy="8" r="3.5" />
                    <path d="M2.5 20v-1.5a6.5 6.5 0 0 1 13 0V20M16 5a3.5 3.5 0 0 1 0 7m2 2a5 5 0 0 1 3.5 4.8V20" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-gray-900">Team Members</h2>
                  <p className="mt-1 text-xs text-gray-500">Invite people to collaborate</p>
                </div>
              </div>

              <form onSubmit={handleAddMember} className="space-y-4">
                <div>
                  <label htmlFor="member-email" className="mb-2 block text-sm font-semibold text-gray-700">
                    Member's email
                  </label>
                  <input
                    id="member-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="colleague@example.com"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm outline-none transition focus:border-[#BF3B50] focus:bg-white focus:ring-4 focus:ring-[#BF3B50]/10"
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving || !email.trim()}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#BF3B50] bg-white px-5 py-3.5 text-sm font-bold text-[#BF3B50] transition duration-300 hover:bg-[#BF3B50] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14m-7-7h14" />
                  </svg>
                  {saving ? "Please wait..." : "Add Team Member"}
                </button>
              </form>
              <div className="mt-6 border-t border-gray-100 pt-5">
  <h3 className="mb-4 font-bold text-gray-900">
    Project Members ({members.length})
  </h3>

  {members.length === 0 ? (
    <p className="text-sm text-gray-500">
      No team members have been added yet.
    </p>
  ) : (
    <div className="space-y-3">
      {members.map((member) => (
        <div
          key={member.user_id}
          className="flex items-center justify-between gap-3 rounded-xl bg-gray-50 p-4"
        >
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-gray-800">
              {member.name}
            </p>
            <p className="truncate text-xs text-gray-500">
              {member.email}
            </p>
          </div>

          {project.owner_id === user?.id && (
            <button
              type="button"
              onClick={() => handleRemoveMember(member)}
              disabled={removingMemberId === member.user_id}
              className="shrink-0 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
            >
              {removingMemberId === member.user_id
                ? "Removing..."
                : "Remove"}
            </button>
          )}
        </div>
      ))}
    </div>
  )}
</div>

              <div className="mt-5 rounded-xl bg-[#BF3B50]/[0.05] p-4">
                <p className="text-xs leading-6 text-gray-600">
                  Only the project owner can add members. The person must already have a registered ARTH account.
                </p>
              </div>
            </section>

            {/* Task shortcut */}
            <section className="rounded-3xl border border-[#BF3B50]/10 bg-white p-6 shadow-[0_12px_40px_rgba(91,25,40,0.05)] sm:p-7">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#BF3B50]/10 text-[#BF3B50]">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="4" y="3" width="16" height="18" rx="2" />
                    <path d="M8 8h8M8 12h8M8 16h5" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Project Tasks</h3>
                  <p className="mt-1 text-xs text-gray-500">Track work and progress</p>
                </div>
              </div>

              <Link
                to={`/projects/${projectId}/tasks`}
                className="mt-5 flex w-full items-center justify-between rounded-xl bg-[#BF3B50]/[0.06] px-4 py-3 text-sm font-bold text-[#BF3B50] transition hover:bg-[#BF3B50]/10"
              >
                Open Task Manager
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </Link>
            </section>

            {/* Danger zone */}
            <section className="rounded-3xl border border-red-100 bg-white p-6 shadow-sm sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Danger Zone</h3>
                  <p className="mt-1 text-xs text-gray-500">Permanently remove this project</p>
                </div>
              </div>

              <button
                onClick={handleDelete}
                disabled={deleting}
                className="mt-5 w-full rounded-xl border border-red-200 px-5 py-3 text-sm font-bold text-red-600 transition hover:border-red-500 hover:bg-red-50 disabled:opacity-50"
              >
                {deleting ? "Deleting Project..." : "Delete Project"}
              </button>
            </section>
          </div>
        </div>

        <footer className="mt-12 pb-5 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} ARTH Project Management Platform
        </footer>
      </div>
    </div>
  );
}

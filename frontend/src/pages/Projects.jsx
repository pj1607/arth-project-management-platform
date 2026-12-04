
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FolderKanban,
  Plus,
  ArrowRight,
  X,
  FolderPlus,
  Search,
  RefreshCw,
  Layers3,
  Trash2,
} from "lucide-react";
import {
  getProjects,
  createProject,
  deleteProject,
} from "../services/projectService";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [deleting, setDeleting] = useState(false);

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

    if (name.trim().length < 2) {
      setError("Project name must contain at least 2 characters.");
      return;
    }

    try {
      setSaving(true);

      const newProject = await createProject({
        name: name.trim(),
        description: description.trim() || null,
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

  const handleDelete = async () => {
    if (!selectedProject) return;

    try {
      setDeleting(true);
      setError("");

      await deleteProject(selectedProject.id);

      setProjects((previous) =>
        previous.filter((project) => project.id !== selectedProject.id)
      );

      setShowDeleteModal(false);
      setSelectedProject(null);
    } catch (err) {
      setShowDeleteModal(false);
      setError(err.response?.data?.detail || "Unable to delete project.");
    } finally {
      setDeleting(false);
    }
  };

  const filteredProjects = projects.filter((project) =>
    `${project.name} ${project.description || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#fffafa] text-gray-800">
      <style>{`
        @keyframes projectsFade {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes projectsFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }
        @keyframes projectsSpin {
          to { transform: rotate(360deg); }
        }
        .projects-fade {
          animation: projectsFade .65s ease-out both;
        }
        .projects-float {
          animation: projectsFloat 7s ease-in-out infinite;
        }
        .projects-spin {
          animation: projectsSpin 1s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .projects-fade, .projects-float, .projects-spin {
            animation: none !important;
          }
          .project-card {
            transition: none !important;
          }
        }
      `}</style>

      {/* Decorative background */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-[#BF3B50]/[0.07] blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-[#BF3B50]/[0.06] blur-3xl" />

        <svg
          className="absolute right-0 top-0 h-[480px] w-[480px] opacity-[0.07]"
          viewBox="0 0 480 480"
          fill="none"
        >
          <circle cx="350" cy="100" r="100" stroke="#BF3B50" strokeWidth="2" />
          <circle cx="350" cy="100" r="70" stroke="#BF3B50" strokeWidth="2" />
          <path
            d="M240 0 C430 120 180 280 480 390"
            stroke="#BF3B50"
            strokeWidth="2"
          />
          <path
            d="M300 0 C460 150 260 280 480 340"
            stroke="#BF3B50"
            strokeWidth="1.5"
          />
        </svg>

        <div className="projects-float absolute left-[8%] top-[35%] h-5 w-5 rounded-md border-2 border-[#BF3B50]/20" />
        <div className="projects-float absolute bottom-[18%] right-[10%] h-7 w-7 rounded-full border-2 border-[#BF3B50]/20" />
      </div>

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="projects-fade mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#BF3B50]">
              ARTH Workspace
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Your Projects
              <span className="text-[#BF3B50]">.</span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
              Organize your work, collaborate with your team, and keep every
              project moving forward.
            </p>
          </div>

          <button
            onClick={() => {
              setShowForm((previous) => !previous);
              setError("");
            }}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#BF3B50] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#BF3B50]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#a82e43] active:translate-y-0"
          >
            {showForm ? <X size={19} /> : <Plus size={19} />}
            {showForm ? "Close Form" : "New Project"}
          </button>
        </header>

        {/* Summary banner */}
        <section className="projects-fade relative mb-8 overflow-hidden rounded-3xl bg-[#BF3B50] p-6 text-white shadow-xl shadow-[#BF3B50]/15 sm:p-8">
          <div className="absolute -right-12 -top-24 h-64 w-64 rounded-full border border-white/15" />
          <div className="absolute -right-2 -top-16 h-48 w-48 rounded-full border border-white/15" />
          <div className="absolute -bottom-24 left-[40%] h-52 w-52 rounded-full bg-white/[0.06]" />

          <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white/70">
                <Layers3 size={15} />
                Workspace overview
              </div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                Everything in one place.
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-white/75">
                Keep your projects organized and make progress with a
                collaborative workspace.
              </p>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                <FolderKanban size={25} />
              </div>
              <div>
                <p className="text-3xl font-extrabold">{projects.length}</p>
                <p className="text-xs font-medium text-white/70">
                  Total Projects
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Error message */}
        {error && (
          <div
            role="alert"
            className="projects-fade mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <span className="font-bold">!</span>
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

        {/* Create project form */}
        {showForm && (
          <section className="projects-fade mb-8 rounded-3xl border border-[#BF3B50]/10 bg-white p-6 shadow-[0_12px_40px_rgba(91,25,40,0.07)] sm:p-8">
            <div className="mb-7 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#BF3B50]/10 text-[#BF3B50]">
                <FolderPlus size={24} />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-gray-900">
                  Create a Project
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Add a new workspace to get started.
                </p>
              </div>
            </div>

            <form onSubmit={handleCreate} className="space-y-5">
              <div>
                <label
                  htmlFor="project-name"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Project Name
                </label>
                <input
                  id="project-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={150}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Website Redesign"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm outline-none transition focus:border-[#BF3B50] focus:bg-white focus:ring-4 focus:ring-[#BF3B50]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="project-description"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Description
                </label>
                <textarea
                  id="project-description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What is this project about?"
                  rows={3}
                  maxLength={2000}
                  className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm leading-6 outline-none transition focus:border-[#BF3B50] focus:bg-white focus:ring-4 focus:ring-[#BF3B50]/10"
                />
                <p className="mt-2 text-right text-xs text-gray-400">
                  {description.length}/2000 characters
                </p>
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <button
                  type="submit"
                  disabled={saving || name.trim().length < 2}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#BF3B50] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#BF3B50]/15 transition hover:-translate-y-0.5 hover:bg-[#a82e43] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <Plus size={18} />
                      Create Project
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setName("");
                    setDescription("");
                  }}
                  disabled={saving}
                  className="rounded-xl border border-gray-200 px-6 py-3.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Search and section heading */}
        <section className="projects-fade mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900">
              All Projects
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {projects.length} {projects.length === 1 ? "project" : "projects"}{" "}
              in your workspace
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#BF3B50] focus:ring-4 focus:ring-[#BF3B50]/10"
            />
          </div>
        </section>

        {/* Loading state */}
        {loading && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-3xl border border-gray-100 bg-white p-6 shadow-sm"
              >
                <div className="mb-5 h-12 w-12 rounded-xl bg-gray-100" />
                <div className="h-5 w-2/3 rounded bg-gray-100" />
                <div className="mt-4 h-3 w-full rounded bg-gray-100" />
                <div className="mt-2 h-3 w-4/5 rounded bg-gray-100" />
                <div className="mt-7 h-9 w-32 rounded-lg bg-gray-100" />
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && projects.length === 0 && !error && (
          <div className="projects-fade rounded-3xl border border-dashed border-[#BF3B50]/25 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#BF3B50]/10 text-[#BF3B50]">
              <FolderKanban size={38} />
            </div>
            <h2 className="mt-6 text-xl font-extrabold text-gray-900">
              No projects yet
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
              Your workspace is ready. Create your first project and start
              organizing your work.
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#BF3B50] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#a82e43]"
            >
              <Plus size={18} />
              Create First Project
            </button>
          </div>
        )}

        {/* No search results */}
        {!loading && projects.length > 0 && filteredProjects.length === 0 && (
          <div className="rounded-3xl border border-gray-100 bg-white px-6 py-14 text-center shadow-sm">
            <Search className="mx-auto text-gray-300" size={38} />
            <h2 className="mt-4 font-bold text-gray-800">
              No matching projects
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Try a different project name or description.
            </p>
            <button
              onClick={() => setSearch("")}
              className="mt-4 text-sm font-semibold text-[#BF3B50] hover:underline"
            >
              Clear search
            </button>
          </div>
        )}

        {/* Project cards */}
        {!loading && filteredProjects.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <article
                key={project.id}
                className="project-card projects-fade group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-[0_8px_30px_rgba(91,25,40,0.045)] transition duration-300 hover:-translate-y-2 hover:border-[#BF3B50]/20 hover:shadow-[0_18px_45px_rgba(91,25,40,0.10)]"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-[#BF3B50]/[0.035] transition duration-300 group-hover:scale-125" />

                <div className="relative z-10">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#BF3B50]/10 text-[#BF3B50] transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                      <FolderKanban size={23} />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-gray-50 px-3 py-1.5 text-[11px] font-bold text-gray-400">
                        PROJECT #{project.id}
                      </span>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedProject(project);
                          setShowDeleteModal(true);
                          setError("");
                        }}
                        aria-label={`Delete ${project.name}`}
                        title="Delete project"
                        className="rounded-lg border border-red-100 bg-red-50 p-2 text-red-500 transition hover:bg-red-100 hover:text-red-700"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <h3 className="break-words text-lg font-extrabold text-gray-900 transition group-hover:text-[#BF3B50]">
                    {project.name}
                  </h3>

                  <p className="mt-3 min-h-[60px] text-sm leading-6 text-gray-500">
                    {project.description || "No description provided."}
                  </p>

                  <div className="my-5 border-t border-gray-100" />

                  <Link
                    to={`/projects/${project.id}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#BF3B50] transition-all duration-300 hover:gap-3"
                  >
                    View Project
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-14 border-t border-[#BF3B50]/10 py-6 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} ARTH Project Management Platform
          <span className="mx-2 text-[#BF3B50]">•</span>
          Organize. Collaborate. Achieve.
        </footer>
      </main>

      {/* Delete confirmation modal */}
      {showDeleteModal && selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6 backdrop-blur-sm"
          onClick={() => {
            if (!deleting) {
              setShowDeleteModal(false);
              setSelectedProject(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-project-title"
            className="projects-fade w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
              <Trash2 size={30} />
            </div>

            <h2
              id="delete-project-title"
              className="mt-5 text-center text-xl font-extrabold text-gray-900"
            >
              Delete this project?
            </h2>

            <p className="mt-3 text-center text-sm leading-6 text-gray-500">
              Are you sure you want to delete{" "}
              <span className="font-bold text-gray-800">
                {selectedProject.name}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">
              <button
                type="button"
                disabled={deleting}
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedProject(null);
                }}
                className="flex-1 rounded-xl border border-gray-200 px-5 py-3.5 text-sm font-bold text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={deleting}
                onClick={handleDelete}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/20 transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deleting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={17} />
                    Yes, Delete
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

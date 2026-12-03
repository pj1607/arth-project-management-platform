import { useEffect, useState } from "react";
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
} from "lucide-react";

const statCards = [
  {
    key: "total_projects",
    label: "Total Projects",
    icon: FolderKanban,
    color: "bg-blue-100 text-blue-600",
  },
  {
    key: "active_projects",
    label: "Active Projects",
    icon: Activity,
    color: "bg-purple-100 text-purple-600",
  },
  {
    key: "total_tasks",
    label: "Total Tasks",
    icon: ListTodo,
    color: "bg-orange-100 text-orange-600",
  },
  {
    key: "completed_tasks",
    label: "Completed Tasks",
    icon: CheckCircle,
    color: "bg-green-100 text-green-600",
  },
  {
    key: "pending_tasks",
    label: "Pending Tasks",
    icon: Clock,
    color: "bg-yellow-100 text-yellow-700",
  },
];

export default function Dashboard() {
  const { user, logout } = useAuth();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="flex items-center justify-between border-b bg-white px-6 py-4">
        <div>
          <h1 className="text-2xl font-bold text-blue-700">ARTH</h1>
          <p className="text-sm text-gray-500">Project Management</p>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            Hello, {user?.name}
          </span>

          <button
            onClick={logout}
            className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600 hover:bg-red-100"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl p-6">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Dashboard
            </h2>
            <p className="mt-1 text-gray-500">
              Overview of your projects and tasks.
            </p>
          </div>

          <button
            onClick={loadDashboard}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {loading && (
          <p className="rounded-lg bg-white p-6 text-gray-600">
            Loading dashboard...
          </p>
        )}

        {error && (
          <div className="rounded-lg bg-red-50 p-4 text-red-700">
            <p>{error}</p>
            <button
              onClick={loadDashboard}
              className="mt-2 font-semibold underline"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && stats && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {statCards.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.key}
                  className="rounded-xl border bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">
                        {card.label}
                      </p>
                      <p className="mt-3 text-3xl font-bold text-gray-800">
                        {stats[card.key]}
                      </p>
                    </div>

                    <div className={`rounded-xl p-3 ${card.color}`}>
                      <Icon size={25} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
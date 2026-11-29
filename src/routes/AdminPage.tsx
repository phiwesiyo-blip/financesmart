import { Link } from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext";

export function AdminPage() {
  const { profile, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold text-emerald-400">
              FinanceSmart Admin
            </span>
            <Link
              to="/app"
              className="text-sm text-slate-300 hover:text-white"
            >
              User App
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-400">{profile?.email}</span>
            <button
              onClick={logout}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm hover:bg-slate-800"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="text-2xl font-bold">Admin Control Center</h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage users, upload courses &amp; trainings, and review account payments.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="font-semibold text-white">User Management</h2>
            <p className="mt-2 text-sm text-slate-400">
              View registered users, profile roles, and account statuses.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="font-semibold text-white">Content Upload</h2>
            <p className="mt-2 text-sm text-slate-400">
              Create and publish courses and trainings for member profiles.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="font-semibold text-white">Account &amp; Payment Management</h2>
            <p className="mt-2 text-sm text-slate-400">
              Track subscriptions, payment statuses, and access rights.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
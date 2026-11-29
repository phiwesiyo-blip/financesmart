import { Link } from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext";

export function LandingPage() {
  const { user, profile } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <span className="text-xl font-bold tracking-tight text-emerald-700">
          FinanceSmart
        </span>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link
                to="/app"
                className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
              >
                Go to My App
              </Link>
              {profile?.role === "admin" && (
                <Link
                  to="/admin"
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
                >
                  Admin
                </Link>
              )}
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Sign In / Register
            </Link>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Practical financial courses &amp; hands-on trainings in one place.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
          Build real money skills with structured courses, guided trainings, and
          a personal profile where you can launch trainings whenever you are ready.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/login"
            className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white shadow-sm hover:bg-emerald-700"
          >
            Get Started Free
          </Link>
        </div>
      </main>
    </div>
  );
}
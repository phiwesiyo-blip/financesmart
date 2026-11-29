import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext";
import type { TrainingItem } from "../types/app";

const SAMPLE_TRAININGS: TrainingItem[] = [
    {
        id: "budget-basics",
        title: "Monthly Budgeting & Cash Flow Sprint",
        category: "Training",
        duration: "25 mins",
        summary: "Set up a practical monthly budget and track recurring expenses.",
    },
    {
        id: "emergency-fund",
        title: "Building Your Emergency Reserve",
        category: "Course Module",
        duration: "40 mins",
        summary: "Calculate your target buffer and automate consistent savings.",
    },
];

export function UserAppPage() {
    const { profile, logout } = useAuth();
    const [activeTraining, setActiveTraining] = useState<TrainingItem | null>(
        null
    );

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <nav className="border-b border-slate-200 bg-white">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                    <Link to="/" className="text-lg font-bold text-emerald-700">
                        FinanceSmart
                    </Link>
                    <div className="flex items-center gap-4">
                        {profile?.role === "admin" && (
                            <Link
                                to="/admin"
                                className="text-sm font-medium text-emerald-700 hover:underline"
                            >
                                Admin Panel
                            </Link>
                        )}
                        <button
                            onClick={logout}
                            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium hover:bg-slate-100"
                        >
                            Sign Out
                        </button>
                    </div>
                </div>
            </nav>

            <main className="mx-auto grid max-w-6xl gap-8 px-6 py-10 lg:grid-cols-3">
                <aside className="rounded-2xl border border-slate-200 bg-white p-6 h-fit">
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                        Profile
                    </h2>
                    <p className="mt-3 text-xl font-bold">
                        {profile?.displayName ?? "Member"}
                    </p>
                    <p className="text-sm text-slate-600">{profile?.email}</p>
                    <span className="mt-3 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                        Role: {profile?.role ?? "user"}
                    </span>
                </aside>

                <section className="lg:col-span-2 space-y-6">
                    <div>
                        <h1 className="text-2xl font-bold">Your Courses &amp; Trainings</h1>
                        <p className="text-sm text-slate-600">
                            Select a training on your profile to start right away.
                        </p>
                    </div>

                    {activeTraining && (
                        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
                            <p className="text-xs font-semibold uppercase text-emerald-700">
                                Training Active
                            </p>
                            <h3 className="mt-1 text-lg font-bold">{activeTraining.title}</h3>
                            <p className="mt-1 text-sm text-slate-700">
                                {activeTraining.summary}
                            </p>
                            <button
                                onClick={() => setActiveTraining(null)}
                                className="mt-4 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 border border-slate-300"
                            >
                                Close Session
                            </button>
                        </div>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                        {SAMPLE_TRAININGS.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
                            >
                                <div>
                                    <span className="text-xs font-semibold text-emerald-700">
                                        {item.category} • {item.duration}
                                    </span>
                                    <h3 className="mt-1 text-lg font-bold">{item.title}</h3>
                                    <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
                                </div>
                                <button
                                    onClick={() => setActiveTraining(item)}
                                    className="mt-5 w-full rounded-lg bg-emerald-600 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                                >
                                    Start Training
                                </button>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}
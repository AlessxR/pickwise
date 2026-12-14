"use client";

import CreateComparisonDialog from "@/components/ui/CreateComparisonDialog";
import { getDashboardData } from "@/lib/db";
import { Loader } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const updatedAtFormatter = new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
});

const Dashboard = () => {
    const [dashboardData, setDashboardData] = useState<Awaited<
        ReturnType<typeof getDashboardData>
    > | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        getDashboardData()
            .then((data) => {
                setDashboardData(data);
            })
            .catch((err) => {
                console.error("Error fetching dashboard data:", err);
                setError("Could not load comparisons.");
            });
    }, []);

    const panel = "rounded-fourteen border border-border bg-surface";
    if (error)
        return (
            <p role="alert" className="p-8">
                {error}
            </p>
        );
    if (!dashboardData)
        return (
            <p role="status" className="flex items-center gap-2 p-8">
                <Loader className="animate-spin" />
                Loading dashboard…
            </p>
        );

    const metrics = [
        ["Active comparisons", dashboardData.active],
        ["Archived comparisons", dashboardData.archived],
        ["Saved templates", dashboardData.templates],
    ] as const;

    return (
        <div className="@container px-4 py-7 sm:px-8 sm:py-8">
            <div className="flex flex-col items-start gap-4 @lg:flex-row @lg:justify-between">
                <div>
                    <h1 className="text-3xl font-semibold tracking-tight sm:text-display">
                        Good morning, Jamie
                    </h1>
                    <p className="mt-2 text-muted">
                        Make better decisions, one comparison at a time.
                    </p>
                </div>
                <CreateComparisonDialog />
            </div>
            <dl className="mt-6 grid gap-4 @2xl:grid-cols-3">
                {metrics.map(([label, value]) => (
                    <div key={label} className={panel + " p-5"}>
                        <dt className="text-sm text-muted">{label}</dt>
                        <dd className="my-1 text-4xl font-semibold tabular-nums">
                            {String(value).padStart(2, "0")}
                        </dd>
                        <dd className="text-xs text-muted">Your workspace</dd>
                    </div>
                ))}
            </dl>
            <section className="mt-8">
                <h2 className="mb-4 text-heading font-semibold">
                    Continue comparing
                </h2>
                {dashboardData.recent.length ? (
                    <ul className="grid gap-4 @lg:grid-cols-2 @3xl:grid-cols-3">
                        {dashboardData.recent.map((item) => (
                            <li
                                key={item.id}
                                className={
                                    panel +
                                    " flex min-w-0 flex-col items-start p-5"
                                }
                            >
                                <span className="text-xs font-semibold uppercase text-accent">
                                    {item.status}
                                </span>
                                <h3 className="mt-3 break-words text-lg font-semibold">
                                    {item.title}
                                </h3>
                                <p className="mt-2 mb-5 text-sm text-muted">
                                    {item.options}{" "}
                                    {item.options === 1 ? "option" : "options"}{" "}
                                    · {item.criteria}{" "}
                                    {item.criteria === 1
                                        ? "criterion"
                                        : "criteria"}
                                </p>
                                <Link
                                    aria-label={
                                        "Open comparison: " + item.title
                                    }
                                    className="mt-auto inline-flex h-11 items-center rounded-ten border border-border px-4 text-sm font-semibold hover:bg-main focus-visible:outline-accent"
                                    href={"/comparisons/" + item.id}
                                >
                                    Open comparison
                                </Link>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className={panel + " p-5 text-sm text-muted"}>
                        Create your first comparison to get started.
                    </p>
                )}
            </section>
            <section className={panel + " mt-8 p-5"}>
                <h2 className="mb-3 text-xl font-semibold">Recent activity</h2>
                {dashboardData.recent.length ? (
                    <ul>
                        {dashboardData.recent.map((item) => (
                            <li
                                key={item.id}
                                className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 border-b border-border py-3 text-sm"
                            >
                                <span className="min-w-0 break-words">
                                    {item.createdAt === item.updatedAt
                                        ? "Created"
                                        : "Updated"}{" "}
                                    {item.title}
                                </span>
                                <time
                                    dateTime={item.updatedAt}
                                    className="text-muted"
                                >
                                    {updatedAtFormatter.format(
                                        new Date(item.updatedAt),
                                    )}
                                </time>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-sm text-muted">No activity yet.</p>
                )}
            </section>
        </div>
    );
};

export default Dashboard;

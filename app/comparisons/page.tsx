"use client";

import Link from "next/link";
import { liveQuery } from "dexie";
import { useEffect, useState } from "react";
import CreateComparisonDialog from "@/components/ui/CreateComparisonDialog";
import Badge from "@/components/ui/Badge";
import Input from "@/components/ui/Input";
import { ArrowRight, LayoutGrid, List } from "lucide-react";
import { getComparisonsList } from "@/lib/db";

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });

export default function ComparisonsPage() {
    const [items, setItems] = useState<Awaited<
        ReturnType<typeof getComparisonsList>
    > | null>(null);
    const [failed, setFailed] = useState(false);
    const [view, setView] = useState<"Grid" | "List">("Grid");

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [sort, setSort] = useState("recent");
    const categories = Array.from(
        new Set(items?.map((item) => item.category)),
    ).sort();
    const query = search.trim().toLocaleLowerCase();
    const results = (items ?? []).filter(
        (item) =>
            (!category || item.category === category) &&
            item.title.toLocaleLowerCase().includes(query),
    );
    if (sort === "title")
        results.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "oldest") results.reverse();
    const selectStyle =
        "h-11 rounded-ten border border-border bg-surface px-4 text-sm font-semibold";
    useEffect(() => {
        const subscription = liveQuery(getComparisonsList).subscribe({
            next: setItems,
            error: () => setFailed(true),
        });
        return () => subscription.unsubscribe();
    }, []);

    return (
        <section className="space-y-6 p-4 sm:p-8">
            <header className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-display font-semibold tracking-tight">
                        Comparisons
                    </h1>
                    <p className="mt-1 text-muted">
                        Find, organize and revisit your decisions.
                    </p>
                </div>
                <CreateComparisonDialog />
            </header>
            <div className="flex flex-wrap items-end gap-4">
                <div className="w-full sm:w-[22rem]">
                    <Input
                        type="search"
                        label="Search"
                        placeholder="Search comparisons..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <select
                    className={selectStyle}
                    aria-label="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="">All categories</option>
                    {categories.map((name) => (
                        <option key={name}>{name}</option>
                    ))}
                </select>
                <select
                    className={selectStyle}
                    aria-label="Sort comparisons"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                >
                    <option value="recent">Recently updated</option>
                    <option value="oldest">Oldest updated</option>
                    <option value="title">Title A–Z</option>
                </select>
            </div>
            <div className="flex items-center justify-between pt-2">
                <p role="status" className="text-muted">
                    {items &&
                        !failed &&
                        results.length +
                            (results.length === 1
                                ? " comparison"
                                : " comparisons")}
                </p>
                <div
                    role="group"
                    aria-label="Display mode"
                    className="flex gap-1"
                >
                    {(["Grid", "List"] as const).map((mode) => (
                        <button
                            key={mode}
                            type="button"
                            onClick={() => setView(mode)}
                            aria-label={mode + " view"}
                            title={mode + " view"}
                            aria-pressed={view === mode}
                            className="rounded-ten p-2 text-muted hover:bg-surface aria-pressed:bg-soft aria-pressed:text-accent"
                        >
                            {mode === "Grid" ? (
                                <LayoutGrid size={16} />
                            ) : (
                                <List size={16} />
                            )}
                        </button>
                    ))}
                </div>
            </div>
            {failed ? (
                <p role="alert">Could not load comparisons.</p>
            ) : items === null ? (
                <p role="status">Loading comparisons…</p>
            ) : items.length === 0 ? (
                <p className="rounded-fourteen border border-border bg-surface p-6">
                    Create your first comparison to get started.
                </p>
            ) : results.length === 0 ? (
                <p className="text-muted">No comparisons match your filters.</p>
            ) : view === "Grid" ? (
                <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {results.map((item) => (
                        <li key={item.id} className="min-w-0">
                            <Link
                                href={"/comparisons/" + item.id}
                                className="flex h-full min-h-48 flex-col gap-2 rounded-fourteen border border-border bg-surface p-5 hover:border-accent focus-visible:outline-accent"
                            >
                                <span className="break-words text-xs font-semibold uppercase text-accent">
                                    {item.category}
                                </span>
                                <h2 className="mt-2 break-words text-xl font-semibold">
                                    {item.title}
                                </h2>
                                <p className="text-sm text-muted">
                                    {item.options}{" "}
                                    {item.options === 1 ? "option" : "options"}{" "}
                                    · {item.criteria}{" "}
                                    {item.criteria === 1
                                        ? "criterion"
                                        : "criteria"}
                                </p>
                                <Badge
                                    className="mt-1"
                                    variant={
                                        item.status === "active"
                                            ? "success"
                                            : "neutral"
                                    }
                                    text={
                                        item.status === "active"
                                            ? "In progress"
                                            : "Archived"
                                    }
                                />
                                <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                                    <time
                                        className="text-xs text-muted"
                                        dateTime={item.updatedAt}
                                    >
                                        {dateFormat.format(
                                            new Date(item.updatedAt),
                                        )}
                                    </time>
                                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                                        Open <ArrowRight size={16} />
                                    </span>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="overflow-x-auto rounded-fourteen border border-border bg-surface">
                    <table
                        aria-label="Comparisons"
                        className="w-full text-left text-sm"
                    >
                        <thead>
                            <tr>
                                {[
                                    "Title",
                                    "Category",
                                    "Status",
                                    "Options",
                                    "Updated",
                                ].map((label) => (
                                    <th key={label} scope="col" className="p-4">
                                        {label}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {results.map((item) => (
                                <tr
                                    key={item.id}
                                    className="border-t border-border"
                                >
                                    <th scope="row" className="p-4">
                                        <Link
                                            className="text-accent hover:underline"
                                            href={"/comparisons/" + item.id}
                                        >
                                            {item.title}
                                        </Link>
                                    </th>
                                    <td className="p-4">{item.category}</td>
                                    <td className="p-4 capitalize">
                                        {item.status}
                                    </td>
                                    <td className="p-4">{item.options}</td>
                                    <td className="whitespace-nowrap p-4">
                                        <time dateTime={item.updatedAt}>
                                            {dateFormat.format(
                                                new Date(item.updatedAt),
                                            )}
                                        </time>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}

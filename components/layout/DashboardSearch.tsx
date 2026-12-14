"use client";

import { Dialog } from "radix-ui";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getDb } from "@/lib/db";
import type { Comparison } from "@/types/comparison";
import Input from "@/components/ui/Input";

export default function DashboardSearch() {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [items, setItems] = useState<Comparison[]>([]);
    const [error, setError] = useState(false);
    useEffect(() => {
        function shortcut(event: KeyboardEvent) {
            if (
                (event.metaKey || event.ctrlKey) &&
                event.key.toLowerCase() === "k"
            ) {
                event.preventDefault();
                setOpen(true);
            }
        }
        window.addEventListener("keydown", shortcut);
        return () => window.removeEventListener("keydown", shortcut);
    }, []);
    useEffect(() => {
        if (!open) return;
        let current = true;
        async function load() {
            try {
                const results = await getDb()
                    .comparisons.orderBy("updatedAt")
                    .reverse()
                    .toArray();
                if (current) setItems(results);
            } catch {
                if (current) setError(true);
            }
        }
        void load();
        return () => {
            current = false;
        };
    }, [open]);
    const matches = items.filter((item) =>
        item.title.toLowerCase().includes(query.trim().toLowerCase()),
    );
    return (
        <Dialog.Root
            open={open}
            onOpenChange={(value) => {
                setOpen(value);
                setQuery("");
                setError(false);
            }}
        >
            <Dialog.Trigger className="ml-auto rounded-ten border border-border px-4 py-2 text-sm font-semibold hover:bg-main">
                Search <kbd className="ml-1 font-sans">⌘ K</kbd>
            </Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50" />
                <Dialog.Content
                    aria-describedby={undefined}
                    className="fixed left-1/2 top-[15%] z-50 w-[min(28rem,90vw)] -translate-x-1/2 rounded-fourteen border border-border bg-surface p-5"
                >
                    <div className="mb-4 flex items-center justify-between">
                        <Dialog.Title className="font-semibold">
                            Search comparisons
                        </Dialog.Title>
                        <Dialog.Close
                            aria-label="Close search"
                            className="px-2"
                        >
                            ✕
                        </Dialog.Close>
                    </div>
                    <Input
                        aria-label="Comparison title"
                        placeholder="Search by title"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <ul className="mt-3 max-h-[45vh] overflow-auto">
                        {matches.map((item) => (
                            <li key={item.id}>
                                <Link
                                    className="block rounded-ten p-2 hover:bg-main"
                                    href={"/comparisons/" + item.id}
                                    onClick={() => setOpen(false)}
                                >
                                    {item.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    {error ? (
                        <p role="alert">Could not load comparisons.</p>
                    ) : (
                        !matches.length && (
                            <p className="text-sm text-muted">
                                No matching comparisons.
                            </p>
                        )
                    )}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import SidebarNav from "../ui/SidebarNav";

interface SidebarProps {
    variant: "desktop" | "mobile";
    onNavigate?: () => void;
}

const Sidebar = ({ variant, onNavigate }: SidebarProps) => {
    return (
        <aside
            className={`min-h-0 flex-col gap-8 overflow-y-auto bg-surface p-4 ${variant === "desktop" ? "sticky top-0 hidden h-dvh w-64 shrink-0 border-r border-border lg:flex" : "flex h-full w-full"}`}
        >
            <Link
                href="/overview"
                onClick={onNavigate}
                className="flex items-center gap-3 rounded-ten text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
                <Image src="/logo.svg" alt="" width={36} height={36} />
                <span className="text-xl font-semibold">pickwise.</span>
            </Link>

            <nav aria-label="Workspace navigation">
                <h2 className="mb-3 px-4 text-caption font-semibold text-muted">
                    WORKSPACE
                </h2>
                <ul className="flex flex-col gap-2">
                    <SidebarNav
                        href="/overview"
                        title="Overview"
                        onNavigate={onNavigate}
                    />
                    <SidebarNav
                        href="/comparisons"
                        title="Comparisons"
                        onNavigate={onNavigate}
                    />
                    <SidebarNav
                        href="/templates"
                        title="Templates"
                        onNavigate={onNavigate}
                    />
                    <SidebarNav
                        href="/decision-history"
                        title="Decision history"
                        onNavigate={onNavigate}
                    />
                    <SidebarNav
                        href="/settings"
                        title="Settings"
                        onNavigate={onNavigate}
                    />
                </ul>
            </nav>

            <section
                className="border-t border-border pt-6"
                aria-labelledby="recent-title"
            >
                <h2
                    id="recent-title"
                    className="mb-3 px-4 text-caption font-semibold text-muted"
                >
                    RECENT
                </h2>
                <ul className="flex flex-col gap-2 px-4 text-body text-muted">
                    <li>Choosing my next laptop</li>
                    <li>Job offer comparison</li>
                </ul>
            </section>

            <div className="mt-auto border-t border-border pt-4">
                <p className="text-body font-semibold text-ink">
                    Personal workspace
                </p>
                <p className="text-caption text-muted">Local storage</p>
            </div>
        </aside>
    );
};

export default Sidebar;

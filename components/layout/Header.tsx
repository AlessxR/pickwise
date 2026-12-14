"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import MobileNavigation from "./MobileNavigation";

import DashboardSearch from "./DashboardSearch";

const pageTitles: Record<string, string> = {
    "/": "UI components",
    "/dashboard": "Overview",
    "/overview": "Overview",
    "/comparisons": "Comparisons",
    "/templates": "Templates",
    "/decision-history": "Decision history",
    "/settings": "Settings",
};

const Header = () => {
    const pathname = usePathname();
    const title = pageTitles[pathname] ?? "Workspace";
    const showParent = pathname !== "/" && pathname !== "/overview";

    return (
        <header className="flex h-16 min-w-0 shrink-0 items-center gap-3 border-b border-border bg-surface px-4 lg:px-6">
            <MobileNavigation />
            <nav aria-label="Breadcrumbs" className="min-w-0">
                <ol className="flex min-w-0 items-center gap-grid text-body">
                    {showParent && (
                        <>
                            <li className="hidden shrink-0 sm:list-item">
                                <Link
                                    href="/overview"
                                    className="rounded text-muted hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                                >
                                    {pathname === "/dashboard"
                                        ? "Workspace"
                                        : "Overview"}
                                </Link>
                            </li>
                            <li
                                aria-hidden="true"
                                className="hidden shrink-0 text-muted sm:list-item"
                            >
                                /
                            </li>
                        </>
                    )}
                    <li className="min-w-0">
                        <span
                            aria-current="page"
                            className="block truncate font-semibold text-ink"
                        >
                            {title}
                        </span>
                    </li>
                </ol>
            </nav>
            {pathname === "/dashboard" && <DashboardSearch />}
        </header>
    );
};

export default Header;

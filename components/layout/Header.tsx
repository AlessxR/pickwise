"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import MobileNavigation from "./MobileNavigation";

const pageTitles: Record<string, string> = {
    "/": "UI components",
    "/dashboard": "Dashboard",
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
        <header className="flex h-16 min-w-0 shrink-0 items-center gap-3 border-b border-border bg-white px-4 lg:px-6">
            <MobileNavigation />
            <nav aria-label="Breadcrumbs" className="min-w-0">
                <ol className="flex min-w-0 items-center gap-grid text-body">
                    {showParent && (
                        <>
                            <li className="hidden shrink-0 sm:list-item">
                                <Link
                                    href="/overview"
                                    className="rounded text-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                >
                                    Overview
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
        </header>
    );
};

export default Header;

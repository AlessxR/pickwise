"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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
        <header className="flex h-16 shrink-0 items-center border-b border-border bg-white px-6">
            <nav aria-label="Breadcrumbs">
                <ol className="flex items-center gap-grid text-body">
                    {showParent && (
                        <>
                            <li>
                                <Link
                                    href="/overview"
                                    className="rounded text-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                >
                                    Overview
                                </Link>
                            </li>
                            <li aria-hidden="true" className="text-muted">
                                /
                            </li>
                        </>
                    )}
                    <li>
                        <span
                            aria-current="page"
                            className="font-semibold text-ink"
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

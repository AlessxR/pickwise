"use client";

import { SquarePlus } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarNavProps {
    title: string;
    href: string;
    onNavigate?: () => void;
}

const SidebarNav = ({ title, href, onNavigate }: SidebarNavProps) => {
    const pathname = usePathname();
    const isActive = pathname === href;

    return (
        <li>
            <Link
                href={href}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                className={`group flex min-h-10 items-center gap-3 rounded-ten px-4 text-body transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${isActive ? "bg-soft font-semibold text-primary" : "text-muted hover:bg-main hover:text-ink"}`}
            >
                <SquarePlus aria-hidden="true" className="size-5 shrink-0" />
                {title}
            </Link>
        </li>
    );
};

export default SidebarNav;

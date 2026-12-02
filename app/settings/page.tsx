"use client";

import Button from "@/components/ui/Button";
import TitlePage from "@/components/ui/TitlePage";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const THEME_OPTIONS = [
    { id: "light", label: "Light" },
    { id: "dark", label: "Dark" },
    { id: "system", label: "System" },
] as const;

const subscribe = () => () => {};

const SettingsPage = () => {
    const { theme, setTheme } = useTheme();
    const mounted = useSyncExternalStore(
        subscribe,
        () => true,
        () => false,
    );

    return (
        <section className="flex flex-col gap-6 p-6">
            <TitlePage
                title="Settings"
                subtitle="Manage your account and application settings"
            />
            <div className="flex flex-col gap-4 rounded-fourteen border border-border bg-surface px-4 py-5 lg:px-6">
                <h2 className="text-lg font-semibold text-ink">Appearance</h2>
                <div className="flex flex-col gap-2">
                    <h3 className="text-body font-semibold text-ink">Theme</h3>
                    <p className="text-caption text-muted">
                        Choose how Pickwise looks on this device. System follows
                        your device setting.
                    </p>
                </div>
                <div
                    className={`flex flex-wrap gap-4 ${mounted ? "" : "invisible"}`}
                    role="group"
                    aria-label="Theme"
                >
                    {THEME_OPTIONS.map((option) => {
                        const isActive = mounted && theme === option.id;

                        return (
                            <Button
                                key={option.id}
                                type="button"
                                variant={isActive ? "primary" : "secondary"}
                                aria-pressed={isActive}
                                onClick={() => setTheme(option.id)}
                            >
                                {option.label}
                            </Button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default SettingsPage;

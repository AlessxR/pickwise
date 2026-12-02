"use client";

import { Cross2Icon, HamburgerMenuIcon } from "@radix-ui/react-icons";
import { Dialog } from "radix-ui";
import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";

const MobileNavigation = () => {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const desktop = window.matchMedia("(min-width: 1024px)");
        const closeOnDesktop = () => {
            if (desktop.matches) setOpen(false);
        };

        desktop.addEventListener("change", closeOnDesktop);
        return () => desktop.removeEventListener("change", closeOnDesktop);
    }, []);

    return (
        <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
                <button
                    type="button"
                    className="inline-flex size-11 shrink-0 items-center justify-center rounded-ten text-ink hover:bg-main focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden"
                    aria-label="Open navigation"
                >
                    <HamburgerMenuIcon aria-hidden="true" className="size-5" />
                </button>
            </Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50 lg:hidden" />
                <Dialog.Content className="fixed inset-y-0 left-0 z-50 flex w-[min(18rem,calc(100vw-3rem))] flex-col bg-surface shadow-xl focus:outline-none lg:hidden">
                    <Dialog.Title className="sr-only">
                        Workspace navigation
                    </Dialog.Title>
                    <Dialog.Description className="sr-only">
                        Choose a section of Pickwise.
                    </Dialog.Description>
                    <div className="flex shrink-0 justify-end border-b border-border p-2">
                        <Dialog.Close asChild>
                            <button
                                type="button"
                                className="inline-flex size-11 items-center justify-center rounded-ten text-ink hover:bg-main focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                                aria-label="Close navigation"
                            >
                                <Cross2Icon
                                    aria-hidden="true"
                                    className="size-5"
                                />
                            </button>
                        </Dialog.Close>
                    </div>
                    <Sidebar
                        variant="mobile"
                        onNavigate={() => setOpen(false)}
                    />
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};

export default MobileNavigation;

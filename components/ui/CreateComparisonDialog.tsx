"use client";

import { Cross2Icon } from "@radix-ui/react-icons";
import { Dialog } from "radix-ui";

import Button from "./Button";
import Input from "./Input";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createComparison } from "@/lib/db";

const CreateComparisonDialog = () => {
    const [title, setTitle] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const name = title.trim();
        if (!name || isSaving) return;

        setError("");
        setIsSaving(true);
        try {
            const comparison = await createComparison(name);
            router.push("/comparisons/" + comparison.id);
        } catch {
            setError("Could not save the comparison. Please try again.");
            setIsSaving(false);
        }
    }

    return (
        <Dialog.Root>
            <Dialog.Trigger asChild>
                <Button>+ New comparison</Button>
            </Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50 motion-safe:data-[state=open]:animate-overlayShow" />
                <Dialog.Content
                    aria-describedby={undefined}
                    className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[min(28rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-fourteen border border-border bg-surface p-6 shadow-xl focus:outline-none motion-safe:data-[state=open]:animate-contentShow"
                >
                    <Dialog.Title className="pr-8 text-heading font-semibold text-ink">
                        New comparison
                    </Dialog.Title>
                    <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
                        <Input
                            name="title"
                            disabled={isSaving}
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            label="Name"
                        />
                        {error && <p role="alert">{error}</p>}
                        <div className="flex justify-end">
                            <Button
                                type="submit"
                                isLoading={isSaving}
                                disabled={title.trim() === ""}
                            >
                                Create
                            </Button>
                        </div>
                    </form>
                    <Dialog.Close asChild>
                        <button
                            className="absolute top-4 right-4 inline-flex size-8 items-center justify-center rounded-ten text-muted transition-colors hover:bg-main hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                            aria-label="Close dialog"
                        >
                            <Cross2Icon aria-hidden="true" />
                        </button>
                    </Dialog.Close>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};

export default CreateComparisonDialog;

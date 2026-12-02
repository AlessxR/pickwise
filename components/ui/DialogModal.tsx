import { Cross2Icon } from "@radix-ui/react-icons";
import { Dialog } from "radix-ui";

const DialogModal = () => (
    <Dialog.Root>
        <Dialog.Trigger asChild>
            <button className="inline-flex h-11 items-center justify-center rounded-ten border border-border bg-surface px-4 text-body font-medium text-ink transition-colors hover:bg-main focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                About comparisons
            </button>
        </Dialog.Trigger>
        <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50 motion-safe:data-[state=open]:animate-overlayShow" />
            <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[min(28rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-fourteen border border-border bg-surface p-6 shadow-xl focus:outline-none motion-safe:data-[state=open]:animate-contentShow">
                <Dialog.Title className="pr-8 text-heading font-semibold text-ink">
                    Compare with confidence
                </Dialog.Title>
                <Dialog.Description className="mt-3 text-body leading-6 text-muted">
                    Add alternatives, choose what matters to you, and compare
                    everything in one place.
                </Dialog.Description>
                <div className="mt-6 flex justify-end">
                    <Dialog.Close asChild>
                        <button className="inline-flex h-11 items-center justify-center rounded-ten bg-primary px-4 text-body font-medium text-white transition-[filter] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                            Got it
                        </button>
                    </Dialog.Close>
                </div>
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

export default DialogModal;

import { Cross2Icon, InfoCircledIcon } from "@radix-ui/react-icons";
import { Popover } from "radix-ui";

const PopoverMenu = () => (
    <Popover.Root>
        <Popover.Trigger asChild>
            <button className="inline-flex h-11 items-center justify-center gap-grid rounded-ten border border-border bg-surface px-4 text-body font-medium text-ink transition-colors hover:bg-main focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                <InfoCircledIcon aria-hidden="true" />
                Comparison tip
            </button>
        </Popover.Trigger>
        <Popover.Portal>
            <Popover.Content
                className="z-50 w-72 max-w-[calc(100vw-2rem)] rounded-twelve border border-border bg-surface p-4 pr-10 shadow-xl outline-none"
                sideOffset={8}
                collisionPadding={16}
            >
                <h3 className="text-body font-semibold text-ink">Quick tip</h3>
                <p className="mt-2 text-body leading-5 text-muted">
                    Add at least two alternatives and a few criteria to see
                    which option fits you best.
                </p>
                <Popover.Close asChild>
                    <button
                        className="absolute top-2 right-2 inline-flex size-8 items-center justify-center rounded-ten text-muted transition-colors hover:bg-main hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        aria-label="Close tip"
                    >
                        <Cross2Icon aria-hidden="true" />
                    </button>
                </Popover.Close>
                <Popover.Arrow className="fill-surface" />
            </Popover.Content>
        </Popover.Portal>
    </Popover.Root>
);

export default PopoverMenu;

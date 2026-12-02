import { PlusIcon } from "@radix-ui/react-icons";
import { Tooltip } from "radix-ui";

const TooltipMenu = () => (
    <Tooltip.Provider>
        <Tooltip.Root>
            <Tooltip.Trigger asChild>
                <button
                    className="inline-flex size-11 items-center justify-center rounded-ten bg-primary text-white transition-[filter] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    aria-label="Create comparison"
                >
                    <PlusIcon aria-hidden="true" />
                </button>
            </Tooltip.Trigger>
            <Tooltip.Portal>
                <Tooltip.Content
                    className="z-50 rounded-ten bg-ink px-3 py-2 text-caption font-medium text-surface shadow-lg"
                    sideOffset={8}
                    collisionPadding={16}
                >
                    Create comparison
                    <Tooltip.Arrow className="fill-ink" />
                </Tooltip.Content>
            </Tooltip.Portal>
        </Tooltip.Root>
    </Tooltip.Provider>
);

export default TooltipMenu;

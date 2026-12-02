import { HamburgerMenuIcon } from "@radix-ui/react-icons";
import { DropdownMenu } from "radix-ui";

const itemClassName =
    "flex min-h-10 cursor-pointer select-none items-center rounded-ten px-3 text-body text-ink outline-none data-[highlighted]:bg-soft data-[highlighted]:text-accent";

const Dropdown = () => (
    <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
            <button
                className="inline-flex h-11 items-center justify-center gap-grid rounded-ten border border-border bg-surface px-4 text-body font-medium text-ink transition-colors hover:bg-main focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                aria-label="Open comparison menu"
            >
                <HamburgerMenuIcon aria-hidden="true" />
                Comparison menu
            </button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
            <DropdownMenu.Content
                className="z-50 min-w-48 rounded-twelve border border-border bg-surface p-1 shadow-xl"
                sideOffset={8}
                collisionPadding={16}
            >
                <DropdownMenu.Label className="px-3 py-2 text-caption font-medium text-muted">
                    Comparison sections
                </DropdownMenu.Label>
                <DropdownMenu.Item className={itemClassName}>
                    Alternatives
                </DropdownMenu.Item>
                <DropdownMenu.Item className={itemClassName}>
                    Criteria
                </DropdownMenu.Item>
                <DropdownMenu.Item className={itemClassName}>
                    Results
                </DropdownMenu.Item>
            </DropdownMenu.Content>
        </DropdownMenu.Portal>
    </DropdownMenu.Root>
);

export default Dropdown;

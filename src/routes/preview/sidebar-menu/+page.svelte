<script lang="ts">
    import { resolve } from "$app/paths";
    import HouseIcon from "@lucide/svelte/icons/house";
    import InboxIcon from "@lucide/svelte/icons/inbox";
    import SettingsIcon from "@lucide/svelte/icons/settings";
    import UsersIcon from "@lucide/svelte/icons/users";

    import { renderSnippet } from "$lib/registry/components/flex-render.svelte";
    import SidebarMenu, { type Item } from "$lib/registry/components/sidebar/sidebar-menu.svelte";
    import SidebarProvider from "$lib/registry/ui/sidebar/sidebar-provider.svelte";

    const plain: Item[] = [
        { label: "Overview", href: "#", active: true },
        { label: "Activity", href: "#" },
        { label: "Settings", href: "#" },
    ];

    const withIcons: Item[] = [
        { label: "Dashboard", icon: HouseIcon, href: "#", active: true },
        { label: "Inbox", icon: InboxIcon, href: "#", badge: "12" },
        { label: "Team", icon: UsersIcon, href: "#", badge: "3" },
        { label: "Settings", icon: SettingsIcon, href: "#" },
    ];

    const withSubs: Item[] = [
        {
            label: "Inbox",
            icon: InboxIcon,
            href: "#",
            badge: "12",
            items: [
                { label: "Unread", href: "#", active: true },
                { label: "Assigned", href: "#" },
                { label: "Archived", href: "#" },
            ],
        },
        {
            label: "Team",
            icon: UsersIcon,
            href: "#",
            items: [
                { label: "Members", href: "#" },
                { label: "Invitations", href: "#" },
            ],
        },
    ];

    const deep: Item[] = [
        {
            label: "Inbox",
            icon: InboxIcon,
            href: "#",
            badge: "12",
            items: [
                {
                    label: "Unread",
                    href: "#",
                    active: true,
                    items: [
                        { label: "Mentions", href: "#", items: [{ label: "Today", href: "#" }] },
                        { label: "Assigned to me", href: "#" },
                    ],
                },
                { label: "Archived", href: "#" },
            ],
        },
        { label: "Signatures", href: "#" },
    ];

    const mixed: Item[] = [
        {
            label: "Settings",
            icon: SettingsIcon,
            href: "#",
            items: [
                { label: "Profile", href: "#" },
                { label: "Billing", href: "#" },
            ],
        },
        {
            label: "Account",
            icon: UsersIcon,
            href: "#",
            submenu: "popover",
            items: [{ label: "Switch team" }, { label: "Sign out" }],
        },
    ];

    const mixedPopover: Item[] = [
        {
            label: "Team",
            icon: UsersIcon,
            href: "#",
            items: [
                { label: "Members", href: "#" },
                {
                    label: "Filters",
                    submenu: "collapsible",
                    items: [
                        { label: "Status", href: "#" },
                        { label: "Owner", href: "#" },
                    ],
                },
            ],
        },
    ];

    const actions: Item[] = [
        { label: "Export CSV", onSelect: () => {} },
        { label: "Duplicate view", onSelect: () => {} },
    ];
</script>

{#snippet liveDotSnippet()}
    <span class="size-2 rounded-full bg-success" aria-hidden="true"></span>
{/snippet}

<svelte:head>
    <title>Sidebar Menu · specimen</title>
</svelte:head>

<main class="mx-auto max-w-7xl px-6 py-10">
    <header class="mb-8">
        <div class="flex flex-wrap items-center justify-between gap-2">
            <h1 class="text-2xl font-semibold tracking-tight">Sidebar Menu · specimen</h1>
            <div class="flex flex-wrap items-center gap-4 text-sm">
                <a
                    href={resolve("/preview/component/[name]", { name: "sidebar-menu" })}
                    class="text-muted-foreground hover:text-foreground"
                >
                    ← Component demo
                </a>
                <a
                    href={resolve("/preview/sidebar-menu/shell")}
                    class="text-muted-foreground hover:text-foreground"
                >
                    Full app shell →
                </a>
            </div>
        </div>
        <p class="mt-1 text-sm text-muted-foreground">
            Every state of <code class="font-mono text-xs">sidebar-menu.svelte</code>, rendered on
            its own.
        </p>
    </header>

    <SidebarProvider class="min-h-0">
        <div class="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <section class="rounded-xl border p-4">
                <h2 class="text-sm font-medium">Default</h2>
                <p class="mb-3 text-xs text-muted-foreground">Labels only, one row active.</p>
                <div class="rounded-lg bg-sidebar p-2 text-sidebar-foreground">
                    <SidebarMenu items={plain} />
                </div>
            </section>

            <section class="rounded-xl border p-4">
                <h2 class="text-sm font-medium">Icons and badges</h2>
                <p class="mb-3 text-xs text-muted-foreground">
                    Component icons, badge counts on the right.
                </p>
                <div class="rounded-lg bg-sidebar p-2 text-sidebar-foreground">
                    <SidebarMenu items={withIcons} />
                </div>
            </section>

            <section class="rounded-xl border p-4">
                <h2 class="text-sm font-medium">Small</h2>
                <p class="mb-3 text-xs text-muted-foreground">
                    <code class="font-mono text-xs">size="sm"</code> for dense lists.
                </p>
                <div class="rounded-lg bg-sidebar p-2 text-sidebar-foreground">
                    <SidebarMenu items={withIcons} size="sm" />
                </div>
            </section>

            <section class="rounded-xl border p-4">
                <h2 class="text-sm font-medium">Collapsible variant</h2>
                <p class="mb-3 text-xs text-muted-foreground">
                    Rows with <code class="font-mono text-xs">items</code> expand inline, nested up
                    to three levels. In the inline list the sub-rows run the full width of the
                    parent row, indented by text rather than by a narrower list; badges move inline
                    next to the chevron, and the group with an active child starts open.
                </p>
                <div class="rounded-lg bg-sidebar p-2 text-sidebar-foreground">
                    <SidebarMenu items={withSubs} />
                </div>
            </section>

            <section class="rounded-xl border p-4">
                <h2 class="text-sm font-medium">Popover variant</h2>
                <p class="mb-3 text-xs text-muted-foreground">
                    <code class="font-mono text-xs">submenu="popover"</code> opens the sub-rows in a
                    flyout instead of expanding inline — the shape that still works once the sidebar
                    is collapsed to icons.
                </p>
                <div class="rounded-lg bg-sidebar p-2 text-sidebar-foreground">
                    <SidebarMenu items={deep} submenu="popover" />
                </div>
            </section>

            <section class="rounded-xl border p-4">
                <h2 class="text-sm font-medium">Depth</h2>
                <p class="mb-3 text-xs text-muted-foreground">
                    Sub-rows recurse to <code class="font-mono text-xs">maxDepth</code> row levels —
                    three by default, so the deepest row here is a leaf; the third list raises it to
                    four.
                </p>
                <div class="grid gap-2">
                    <div class="rounded-lg bg-sidebar p-2 text-sidebar-foreground">
                        <SidebarMenu items={deep} />
                    </div>
                    <div class="rounded-lg bg-sidebar p-2 text-sidebar-foreground">
                        <SidebarMenu items={deep} submenu="popover" />
                    </div>
                    <p class="text-xs text-muted-foreground">
                        Same data with <code class="font-mono text-xs">maxDepth={4}</code>:
                    </p>
                    <div class="rounded-lg bg-sidebar p-2 text-sidebar-foreground">
                        <SidebarMenu items={deep} maxDepth={4} />
                    </div>
                </div>
            </section>

            <section class="rounded-xl border p-4">
                <h2 class="text-sm font-medium">Mixed</h2>
                <p class="mb-3 text-xs text-muted-foreground">
                    One row expands inline, the next opens a flyout — set
                    <code class="font-mono text-xs">submenu</code> on the item to override the
                    menu's default.
                </p>
                <div class="grid gap-2">
                    <div class="rounded-lg bg-sidebar p-2 text-sidebar-foreground">
                        <SidebarMenu items={mixed} />
                    </div>
                    <p class="text-xs text-muted-foreground">
                        Default <code class="font-mono text-xs">submenu="popover"</code>, one row
                        inline:
                    </p>
                    <div class="rounded-lg bg-sidebar p-2 text-sidebar-foreground">
                        <SidebarMenu items={mixedPopover} submenu="popover" />
                    </div>
                </div>
            </section>

            <section class="rounded-xl border p-4">
                <h2 class="text-sm font-medium">Snippet icon</h2>
                <p class="mb-3 text-xs text-muted-foreground">
                    Icons may be marked snippets, not only components.
                </p>
                <div class="rounded-lg bg-sidebar p-2 text-sidebar-foreground">
                    <SidebarMenu
                        items={[
                            {
                                label: "Service status",
                                icon: renderSnippet(liveDotSnippet),
                                href: "#",
                            },
                            { label: "Dashboard", icon: HouseIcon, href: "#" },
                        ]}
                    />
                </div>
            </section>

            <section class="rounded-xl border p-4">
                <h2 class="text-sm font-medium">Actions</h2>
                <p class="mb-3 text-xs text-muted-foreground">
                    No <code class="font-mono text-xs">href</code> → renders a button and calls
                    <code class="font-mono text-xs">onSelect</code>.
                </p>
                <div class="rounded-lg bg-sidebar p-2 text-sidebar-foreground">
                    <SidebarMenu items={actions} />
                </div>
            </section>
        </div>
    </SidebarProvider>
</main>

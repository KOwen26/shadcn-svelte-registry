<script lang="ts">
    import { resolve } from "$app/paths";
    import BuildingIcon from "@lucide/svelte/icons/building";
    import HouseIcon from "@lucide/svelte/icons/house";
    import InboxIcon from "@lucide/svelte/icons/inbox";
    import UsersIcon from "@lucide/svelte/icons/users";

    import Avatar from "$lib/registry/components/avatar.svelte";
    import SidebarGroup from "$lib/registry/components/sidebar/sidebar-group.svelte";
    import SidebarMenu, { type Item } from "$lib/registry/components/sidebar/sidebar-menu.svelte";
    import SidebarContent from "$lib/registry/ui/sidebar/sidebar-content.svelte";
    import SidebarFooter from "$lib/registry/ui/sidebar/sidebar-footer.svelte";
    import SidebarHeader from "$lib/registry/ui/sidebar/sidebar-header.svelte";
    import SidebarInset from "$lib/registry/ui/sidebar/sidebar-inset.svelte";
    import SidebarProvider from "$lib/registry/ui/sidebar/sidebar-provider.svelte";
    import SidebarTrigger from "$lib/registry/ui/sidebar/sidebar-trigger.svelte";
    import Sidebar from "$lib/registry/ui/sidebar/sidebar.svelte";

    const platform: Item[] = [
        { label: "Dashboard", icon: HouseIcon, href: "#", active: true },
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

    const projects: Item[] = [
        { label: "Website", href: "#" },
        { label: "Mobile app", href: "#", badge: "2" },
        { label: "Design system", href: "#" },
    ];

    const stats = [
        { label: "Open tickets", value: "24" },
        { label: "Deploys today", value: "7" },
        { label: "Uptime", value: "99.98%" },
    ];
</script>

<svelte:head>
    <title>Sidebar Menu · app shell</title>
</svelte:head>

<SidebarProvider>
    <Sidebar collapsible="icon">
        <SidebarHeader>
            <SidebarMenu
                items={[{ label: "Acme Inc", icon: BuildingIcon, href: "#", tooltip: "Acme Inc" }]}
                size="lg"
                variant="outline"
            />
        </SidebarHeader>
        <SidebarContent>
            <SidebarGroup label="Platform">
                <SidebarMenu items={platform} />
            </SidebarGroup>
            <SidebarGroup label="Projects">
                <SidebarMenu items={projects} size="sm" />
            </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
            <div class="flex items-center gap-2 p-2">
                <Avatar name="Ada Lovelace" status="online" size="sm" />
                <div class="grid text-sm leading-tight">
                    <span class="font-medium">Ada Lovelace</span>
                    <span class="text-xs text-muted-foreground">ada@acme.com</span>
                </div>
            </div>
        </SidebarFooter>
    </Sidebar>

    <SidebarInset>
        <header class="flex h-14 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger />
            <span class="h-4 w-px bg-border" aria-hidden="true"></span>
            <span class="text-sm font-medium">Dashboard</span>
            <a
                href={resolve("/preview/sidebar-menu")}
                class="ml-auto text-sm text-muted-foreground hover:text-foreground"
            >
                ← Specimen
            </a>
        </header>
        <div class="grid gap-6 p-6">
            <div>
                <h1 class="text-2xl font-semibold tracking-tight">Good afternoon, Ada</h1>
                <p class="mt-1 text-sm text-muted-foreground">
                    Collapse the sidebar to icons — each row's tooltip is its label, no
                    configuration needed.
                </p>
            </div>
            <div class="grid gap-3 sm:grid-cols-3">
                {#each stats as stat (stat.label)}
                    <div class="rounded-xl border p-4">
                        <p class="text-xs text-muted-foreground">{stat.label}</p>
                        <p class="mt-1 text-xl font-semibold">{stat.value}</p>
                    </div>
                {/each}
            </div>
        </div>
    </SidebarInset>
</SidebarProvider>

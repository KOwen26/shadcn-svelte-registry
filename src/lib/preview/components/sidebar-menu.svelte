<script lang="ts">
    import { resolve } from "$app/paths";
    import HouseIcon from "@lucide/svelte/icons/house";
    import InboxIcon from "@lucide/svelte/icons/inbox";
    import SettingsIcon from "@lucide/svelte/icons/settings";
    import UsersIcon from "@lucide/svelte/icons/users";

    import { renderSnippet } from "$lib/registry/components/flex-render.svelte";
    import SidebarMenu, { type Item } from "$lib/registry/components/sidebar/sidebar-menu.svelte";
    import SidebarContent from "$lib/registry/ui/sidebar/sidebar-content.svelte";
    import SidebarGroupLabel from "$lib/registry/ui/sidebar/sidebar-group-label.svelte";
    import SidebarGroup from "$lib/registry/ui/sidebar/sidebar-group.svelte";
    import SidebarProvider from "$lib/registry/ui/sidebar/sidebar-provider.svelte";
    import Sidebar from "$lib/registry/ui/sidebar/sidebar.svelte";

    const items: Item[] = [
        { label: "Dashboard", icon: HouseIcon, href: "#", active: true },
        {
            label: "Inbox",
            icon: InboxIcon,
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
            items: [{ label: "Members" }, { label: "Invitations" }],
        },
        { label: "Settings", icon: SettingsIcon, href: "#" },
    ];
</script>

{#snippet liveDotSnippet()}
    <span class="size-2 rounded-full bg-success" aria-hidden="true"></span>
{/snippet}

<div class="h-[420px] overflow-hidden rounded-xl border">
    <SidebarProvider class="h-full min-h-0">
        <Sidebar collapsible="none" class="border-e">
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Workspace</SidebarGroupLabel>
                    <SidebarMenu {items} />
                    <SidebarMenu
                        items={[
                            {
                                label: "Service status",
                                icon: renderSnippet(liveDotSnippet),
                                href: "#",
                            },
                        ]}
                    />
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
        <div class="p-4 text-sm text-muted-foreground">Content area</div>
    </SidebarProvider>
</div>

<p class="mt-3 text-sm text-muted-foreground">
    <a
        href={resolve("/preview/sidebar-menu")}
        class="underline-offset-4 hover:text-foreground hover:underline"
    >
        Specimen page →
    </a>
</p>

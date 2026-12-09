<script lang="ts">
    import PlusIcon from "@lucide/svelte/icons/plus";

    import SidebarGroup from "$lib/registry/components/sidebar/sidebar-group.svelte";
    import SidebarMenu, { type Item } from "$lib/registry/components/sidebar/sidebar-menu.svelte";
    import SidebarProvider from "$lib/registry/ui/sidebar/sidebar-provider.svelte";

    const platform: Item[] = [
        { label: "Dashboard", href: "#", active: true },
        { label: "Inbox", href: "#", badge: "12" },
    ];

    const projects: Item[] = [
        { label: "Website", href: "#" },
        { label: "Mobile app", href: "#" },
    ];

    const unlabelled: Item[] = [{ label: "Settings", href: "#" }];
</script>

{#snippet addProject()}
    <PlusIcon />
{/snippet}

<SidebarProvider class="min-h-0">
    <div class="w-64 bg-sidebar text-sidebar-foreground">
        <SidebarGroup label="Platform">
            <SidebarMenu items={platform} />
        </SidebarGroup>
        <SidebarGroup label="Projects" action={addProject}>
            <SidebarMenu items={projects} size="sm" />
        </SidebarGroup>
        <SidebarGroup>
            <SidebarMenu items={unlabelled} />
        </SidebarGroup>
    </div>
</SidebarProvider>

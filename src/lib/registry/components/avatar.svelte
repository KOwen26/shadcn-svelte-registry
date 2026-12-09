<script lang="ts" module>
    export type AvatarStatus = "online" | "away" | "busy" | "offline";
</script>

<script lang="ts">
    import type { Snippet } from "svelte";

    import AvatarBadge from "$lib/registry/ui/avatar/avatar-badge.svelte";
    import AvatarFallback from "$lib/registry/ui/avatar/avatar-fallback.svelte";
    import AvatarImage from "$lib/registry/ui/avatar/avatar-image.svelte";
    import AvatarRoot from "$lib/registry/ui/avatar/avatar.svelte";
    import { cn } from "$lib/utils.js";

    const statusClass: Record<AvatarStatus, string> = {
        online: "bg-success",
        away: "bg-warning",
        busy: "bg-error",
        offline: "bg-muted-foreground",
    };

    let {
        src,
        alt,
        name,
        size = "default",
        status,
        class: className,
        children,
        ...restProps
    }: {
        src?: string;
        alt?: string;
        name?: string;
        size?: "default" | "sm" | "lg";
        status?: AvatarStatus;
        class?: string;
        children?: Snippet;
    } = $props();

    const initials = $derived(
        (name ?? "")
            .split(/\s+/)
            .filter(Boolean)
            .map((word) => word[0])
            .slice(0, 2)
            .join("")
            .toUpperCase()
    );
</script>

<AvatarRoot {size} class={cn(className)} {...restProps}>
    {#if src}
        <AvatarImage {src} {alt} />
    {/if}
    <AvatarFallback>
        {#if children}
            {@render children()}
        {:else}
            {initials}
        {/if}
    </AvatarFallback>
    {#if status}
        <AvatarBadge class={cn(statusClass[status], "ring-background")} />
    {/if}
</AvatarRoot>

<script lang="ts">
    import type { Snippet } from "svelte";
    import type { HTMLAttributes } from "svelte/elements";

    import GroupAction from "$lib/registry/ui/sidebar/sidebar-group-action.svelte";
    import GroupContent from "$lib/registry/ui/sidebar/sidebar-group-content.svelte";
    import GroupLabel from "$lib/registry/ui/sidebar/sidebar-group-label.svelte";
    import Group from "$lib/registry/ui/sidebar/sidebar-group.svelte";
    import { cn } from "$lib/utils.js";

    let {
        label,
        action,
        children,
        class: className,
        ...restProps
    }: HTMLAttributes<HTMLDivElement> & {
        label?: string;
        action?: Snippet;
        children?: Snippet;
        class?: string;
    } = $props();
</script>

<Group class={cn(className)} {...restProps}>
    {#if label}
        <GroupLabel>{label}</GroupLabel>
    {/if}
    {#if action}
        <GroupAction>{@render action()}</GroupAction>
    {/if}
    {#if children}
        <GroupContent>{@render children()}</GroupContent>
    {/if}
</Group>

<script lang="ts">
    import type { Snippet } from "svelte";
    import type { HTMLAttributes } from "svelte/elements";

    import EmptyContent from "$lib/registry/ui/empty/empty-content.svelte";
    import EmptyDescription from "$lib/registry/ui/empty/empty-description.svelte";
    import EmptyHeader from "$lib/registry/ui/empty/empty-header.svelte";
    import EmptyMedia from "$lib/registry/ui/empty/empty-media.svelte";
    import EmptyTitle from "$lib/registry/ui/empty/empty-title.svelte";
    import EmptyRoot from "$lib/registry/ui/empty/empty.svelte";
    import { cn } from "$lib/utils.js";

    let {
        class: className,
        icon,
        title,
        description,
        action,
        children,
        ...restProps
    }: HTMLAttributes<HTMLDivElement> & {
        icon?: Snippet;
        title: string;
        description?: string;
        action?: Snippet;
        children?: Snippet;
    } = $props();
</script>

<EmptyRoot class={cn(className)} {...restProps}>
    <EmptyHeader>
        {#if icon}
            <EmptyMedia variant="icon">{@render icon()}</EmptyMedia>
        {/if}
        <EmptyTitle>{title}</EmptyTitle>
        {#if description}
            <EmptyDescription>{description}</EmptyDescription>
        {/if}
    </EmptyHeader>
    {#if action || children}
        <EmptyContent>
            {@render children?.()}
            {@render action?.()}
        </EmptyContent>
    {/if}
</EmptyRoot>

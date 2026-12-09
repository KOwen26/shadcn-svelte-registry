<script lang="ts">
    import type { Snippet } from "svelte";
    import type { HTMLAttributes } from "svelte/elements";

    import CardAction from "$lib/registry/ui/card/card-action.svelte";
    import CardContent from "$lib/registry/ui/card/card-content.svelte";
    import CardDescription from "$lib/registry/ui/card/card-description.svelte";
    import CardFooter from "$lib/registry/ui/card/card-footer.svelte";
    import CardHeader from "$lib/registry/ui/card/card-header.svelte";
    import CardTitle from "$lib/registry/ui/card/card-title.svelte";
    import CardRoot from "$lib/registry/ui/card/card.svelte";
    import { cn } from "$lib/utils.js";

    let {
        class: className,
        title,
        description,
        action,
        children,
        footer,
        ...restProps
    }: HTMLAttributes<HTMLDivElement> & {
        title?: string;
        description?: string;
        action?: Snippet;
        children?: Snippet;
        footer?: Snippet;
    } = $props();
</script>

<CardRoot class={cn(className)} {...restProps}>
    {#if title || description || action}
        <CardHeader>
            {#if title}
                <CardTitle>{title}</CardTitle>
            {/if}
            {#if description}
                <CardDescription>{description}</CardDescription>
            {/if}
            {#if action}
                <CardAction>{@render action()}</CardAction>
            {/if}
        </CardHeader>
    {/if}
    {#if children}
        <CardContent>{@render children()}</CardContent>
    {/if}
    {#if footer}
        <CardFooter>{@render footer()}</CardFooter>
    {/if}
</CardRoot>

<script lang="ts">
    import { Pagination as PaginationPrimitive } from "bits-ui";

    import { IconChevronLeft } from "$lib/registry/lib/icons.js";
    import { buttonVariants } from "$lib/registry/ui/button.svelte";
    import { cn } from "$lib/utils.js";

    let {
        ref = $bindable(null),
        class: className,
        children,
        ...restProps
    }: PaginationPrimitive.PrevButtonProps = $props();
</script>

{#snippet Fallback()}
    <IconChevronLeft class={cn("cn-rtl-flip size-4", className)} />
    <span>Previous</span>
{/snippet}

<PaginationPrimitive.PrevButton
    bind:ref
    aria-label="Go to previous page"
    class={cn(buttonVariants({ variant: "ghost" }), "pl-2!", className)}
    {...restProps}
>
    {#if children}
        {@render children?.()}
    {:else}
        {@render Fallback()}
    {/if}
</PaginationPrimitive.PrevButton>

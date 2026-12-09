<script lang="ts">
    import type { Popover as PopoverPrimitive } from "bits-ui";
    import type { Snippet } from "svelte";

    import Button from "$lib/registry/ui/button.svelte";
    import PopoverClose from "$lib/registry/ui/popover/popover-close.svelte";
    import PopoverContent from "$lib/registry/ui/popover/popover-content.svelte";
    import PopoverDescription from "$lib/registry/ui/popover/popover-description.svelte";
    import PopoverHeader from "$lib/registry/ui/popover/popover-header.svelte";
    import PopoverTitle from "$lib/registry/ui/popover/popover-title.svelte";
    import PopoverTrigger from "$lib/registry/ui/popover/popover-trigger.svelte";
    import Popover from "$lib/registry/ui/popover/popover.svelte";
    import { cn } from "$lib/utils.js";

    let {
        open = $bindable(false),
        title,
        description,
        trigger,
        children,
        footer,
        closeLabel,
        class: className,
        ...restProps
    }: Omit<PopoverPrimitive.ContentProps, "children" | "class"> & {
        open?: boolean;
        title?: string;
        description?: string;
        trigger?: Snippet<[Record<string, unknown>]>;
        children?: Snippet;
        footer?: Snippet;
        closeLabel?: string;
        class?: string;
    } = $props();
</script>

<Popover bind:open>
    {#if trigger}
        <PopoverTrigger>
            {#snippet child({ props })}
                {@render trigger(props)}
            {/snippet}
        </PopoverTrigger>
    {/if}
    <PopoverContent class={cn(className)} {...restProps}>
        {#if title || description}
            <PopoverHeader>
                {#if title}
                    <PopoverTitle>{title}</PopoverTitle>
                {/if}
                {#if description}
                    <PopoverDescription>{description}</PopoverDescription>
                {/if}
            </PopoverHeader>
        {/if}
        {@render children?.()}
        {#if footer || closeLabel}
            <div class="flex items-center justify-end gap-2">
                {@render footer?.()}
                {#if closeLabel}
                    <PopoverClose>
                        {#snippet child({ props })}
                            <Button variant="outline" size="sm" {...props}>{closeLabel}</Button>
                        {/snippet}
                    </PopoverClose>
                {/if}
            </div>
        {/if}
    </PopoverContent>
</Popover>

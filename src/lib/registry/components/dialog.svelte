<script lang="ts">
    import type { Dialog as DialogPrimitive } from "bits-ui";
    import type { Snippet } from "svelte";

    import Button from "$lib/registry/ui/button.svelte";
    import DialogClose from "$lib/registry/ui/dialog/dialog-close.svelte";
    import DialogContent from "$lib/registry/ui/dialog/dialog-content.svelte";
    import DialogDescription from "$lib/registry/ui/dialog/dialog-description.svelte";
    import DialogFooter from "$lib/registry/ui/dialog/dialog-footer.svelte";
    import DialogHeader from "$lib/registry/ui/dialog/dialog-header.svelte";
    import DialogTitle from "$lib/registry/ui/dialog/dialog-title.svelte";
    import DialogTrigger from "$lib/registry/ui/dialog/dialog-trigger.svelte";
    import DialogRoot from "$lib/registry/ui/dialog/dialog.svelte";
    import { cn } from "$lib/utils.js";

    let {
        open = $bindable(false),
        title,
        description,
        trigger,
        children,
        footer,
        closeLabel,
        showCloseButton = true,
        class: className,
        ...restProps
    }: Omit<DialogPrimitive.ContentProps, "children" | "class"> & {
        open?: boolean;
        title?: string;
        description?: string;
        trigger?: Snippet<[Record<string, unknown>]>;
        children?: Snippet;
        footer?: Snippet;
        closeLabel?: string;
        showCloseButton?: boolean;
        class?: string;
    } = $props();
</script>

<DialogRoot bind:open>
    {#if trigger}
        <DialogTrigger>
            {#snippet child({ props })}
                {@render trigger(props)}
            {/snippet}
        </DialogTrigger>
    {/if}
    <DialogContent class={cn(className)} {showCloseButton} {...restProps}>
        {#if title || description}
            <DialogHeader>
                {#if title}
                    <DialogTitle>{title}</DialogTitle>
                {/if}
                {#if description}
                    <DialogDescription>{description}</DialogDescription>
                {/if}
            </DialogHeader>
        {/if}
        {@render children?.()}
        {#if footer || closeLabel}
            <DialogFooter>
                {#if closeLabel}
                    <DialogClose>
                        {#snippet child({ props })}
                            <Button variant="outline" {...props}>{closeLabel}</Button>
                        {/snippet}
                    </DialogClose>
                {/if}
                {@render footer?.()}
            </DialogFooter>
        {/if}
    </DialogContent>
</DialogRoot>

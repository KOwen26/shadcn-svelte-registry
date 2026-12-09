<script lang="ts">
    import type { Snippet } from "svelte";
    import type { ComponentProps } from "svelte";

    import DialogOverlay from "./dialog-overlay.svelte";
    import DialogPortal from "./dialog-portal.svelte";

    import { Dialog as DialogPrimitive } from "bits-ui";

    import { IconX } from "$lib/registry/lib/icons.js";
    import Button from "$lib/registry/ui/button.svelte";
    import { cn, type WithoutChildrenOrChild } from "$lib/utils.js";

    let {
        ref = $bindable(null),
        class: className,
        portalProps,
        children,
        showCloseButton = true,
        ...restProps
    }: WithoutChildrenOrChild<DialogPrimitive.ContentProps> & {
        portalProps?: WithoutChildrenOrChild<ComponentProps<typeof DialogPortal>>;
        children: Snippet;
        showCloseButton?: boolean;
    } = $props();
</script>

<DialogPortal {...portalProps}>
    <DialogOverlay />
    <DialogPrimitive.Content
        bind:ref
        data-slot="dialog-content"
        class={cn(
            "fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%_-_2rem)] -translate-x-1/2 -translate-y-1/2 gap-6 rounded-4xl bg-popover p-6 text-sm text-popover-foreground shadow-xl ring-1 ring-foreground/5 duration-100 outline-none sm:max-w-md dark:ring-foreground/10 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            className
        )}
        {...restProps}
    >
        {@render children?.()}
        {#if showCloseButton}
            <DialogPrimitive.Close data-slot="dialog-close">
                {#snippet child({ props })}
                    <Button
                        variant="ghost"
                        class="absolute top-4 right-4 bg-secondary"
                        size="icon-sm"
                        {...props}
                    >
                        <IconX />
                        <span class="sr-only">Close</span>
                    </Button>
                {/snippet}
            </DialogPrimitive.Close>
        {/if}
    </DialogPrimitive.Content>
</DialogPortal>

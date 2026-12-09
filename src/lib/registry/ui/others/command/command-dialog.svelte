<script lang="ts">
    import type { Command as CommandPrimitive, Dialog as DialogPrimitive } from "bits-ui";
    import type { Snippet } from "svelte";

    import Command from "./command.svelte";

    import DialogContent from "$lib/registry/ui/dialog/dialog-content.svelte";
    import DialogDescription from "$lib/registry/ui/dialog/dialog-description.svelte";
    import DialogHeader from "$lib/registry/ui/dialog/dialog-header.svelte";
    import DialogTitle from "$lib/registry/ui/dialog/dialog-title.svelte";
    import DialogRoot from "$lib/registry/ui/dialog/dialog.svelte";
    import { cn, type WithoutChildrenOrChild } from "$lib/utils.js";

    let {
        open = $bindable(false),
        ref = $bindable(null),
        value = $bindable(""),
        title = "Command Palette",
        description = "Search for a command to run...",
        showCloseButton = false,
        portalProps,
        children,
        class: className,
        ...restProps
    }: WithoutChildrenOrChild<DialogPrimitive.RootProps> &
        WithoutChildrenOrChild<CommandPrimitive.RootProps> & {
            portalProps?: DialogPrimitive.PortalProps;
            children: Snippet;
            title?: string;
            description?: string;
            showCloseButton?: boolean;
            class?: string;
        } = $props();
</script>

<DialogRoot bind:open {...restProps}>
    <DialogHeader class="sr-only">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
    </DialogHeader>
    <DialogContent
        class={cn("top-1/3 translate-y-0 overflow-hidden rounded-4xl! p-0 p-0", className)}
        {showCloseButton}
        {portalProps}
    >
        <Command {...restProps} bind:value bind:ref {children} />
    </DialogContent>
</DialogRoot>

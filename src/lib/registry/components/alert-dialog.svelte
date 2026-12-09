<script lang="ts">
    import type { AlertDialog as AlertDialogPrimitive } from "bits-ui";
    import type { Snippet } from "svelte";

    import AlertDialogAction from "$lib/registry/ui/alert-dialog/alert-dialog-action.svelte";
    import AlertDialogCancel from "$lib/registry/ui/alert-dialog/alert-dialog-cancel.svelte";
    import AlertDialogContent from "$lib/registry/ui/alert-dialog/alert-dialog-content.svelte";
    import AlertDialogDescription from "$lib/registry/ui/alert-dialog/alert-dialog-description.svelte";
    import AlertDialogFooter from "$lib/registry/ui/alert-dialog/alert-dialog-footer.svelte";
    import AlertDialogHeader from "$lib/registry/ui/alert-dialog/alert-dialog-header.svelte";
    import AlertDialogTitle from "$lib/registry/ui/alert-dialog/alert-dialog-title.svelte";
    import AlertDialogTrigger from "$lib/registry/ui/alert-dialog/alert-dialog-trigger.svelte";
    import AlertDialogRoot from "$lib/registry/ui/alert-dialog/alert-dialog.svelte";
    import Spinner from "$lib/registry/ui/spinner.svelte";
    import { cn } from "$lib/utils.js";

    let {
        open = $bindable(false),
        title,
        description,
        confirmLabel = "Continue",
        cancelLabel = "Cancel",
        variant = "default",
        pending = false,
        onConfirm,
        trigger,
        children,
        class: className,
        ...restProps
    }: Omit<AlertDialogPrimitive.ContentProps, "children" | "class"> & {
        open?: boolean;
        title: string;
        description?: string;
        confirmLabel?: string;
        cancelLabel?: string;
        variant?: "default" | "error";
        pending?: boolean;
        onConfirm?: (event: MouseEvent) => void;
        trigger?: Snippet<[Record<string, unknown>]>;
        children?: Snippet;
        class?: string;
    } = $props();
</script>

<AlertDialogRoot bind:open>
    {#if trigger}
        <AlertDialogTrigger>
            {#snippet child({ props })}
                {@render trigger(props)}
            {/snippet}
        </AlertDialogTrigger>
    {/if}
    <AlertDialogContent class={cn(className)} {...restProps}>
        <AlertDialogHeader>
            <AlertDialogTitle>{title}</AlertDialogTitle>
            {#if description}
                <AlertDialogDescription>{description}</AlertDialogDescription>
            {/if}
        </AlertDialogHeader>
        {@render children?.()}
        <AlertDialogFooter>
            <AlertDialogCancel>{cancelLabel}</AlertDialogCancel>
            <AlertDialogAction
                {variant}
                disabled={pending}
                onclick={(event) => {
                    // the dialog never closes itself: you own `open`
                    event.preventDefault();
                    onConfirm?.(event);
                }}
            >
                {#if pending}
                    <Spinner class="size-4" />
                {/if}
                {confirmLabel}
            </AlertDialogAction>
        </AlertDialogFooter>
    </AlertDialogContent>
</AlertDialogRoot>

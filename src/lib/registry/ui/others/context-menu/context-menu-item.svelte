<script lang="ts">
    import { ContextMenu as ContextMenuPrimitive } from "bits-ui";

    import { cn } from "$lib/utils.js";

    let {
        ref = $bindable(null),
        class: className,
        inset,
        variant = "default",
        ...restProps
    }: ContextMenuPrimitive.ItemProps & {
        inset?: boolean;
        variant?: "default" | "error";
    } = $props();
</script>

<ContextMenuPrimitive.Item
    bind:ref
    data-slot="context-menu-item"
    data-inset={inset}
    data-variant={variant}
    class={cn(
        "group/context-menu-item relative flex cursor-default items-center gap-2.5 rounded-2xl px-3 py-2 text-sm font-medium outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-inset:pl-9.5 data-[variant=error]:text-error data-[variant=error]:focus:bg-error/10 data-[variant=error]:focus:text-error dark:data-[variant=error]:focus:bg-error/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 focus:*:[svg]:text-accent-foreground data-[variant=error]:*:[svg]:text-error",
        className
    )}
    {...restProps}
/>

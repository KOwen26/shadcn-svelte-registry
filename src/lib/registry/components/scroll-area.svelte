<script lang="ts">
    import type { ScrollArea as ScrollAreaPrimitive } from "bits-ui";
    import type { Snippet } from "svelte";

    import ScrollAreaRoot from "$lib/registry/ui/scroll-area/scroll-area.svelte";
    import { cn } from "$lib/utils.js";

    let {
        class: className,
        orientation = "vertical",
        maxHeight,
        viewportRef = $bindable(null),
        children,
        ...restProps
    }: Omit<ScrollAreaPrimitive.RootProps, "children"> & {
        orientation?: "vertical" | "horizontal" | "both";
        maxHeight?: string;
        viewportRef?: HTMLElement | null;
        children?: Snippet;
        class?: string;
    } = $props();
</script>

<ScrollAreaRoot
    bind:viewportRef
    {orientation}
    class={cn("min-h-0", className)}
    style={maxHeight ? `max-height: ${maxHeight}` : undefined}
    {...restProps}
>
    {@render children?.()}
</ScrollAreaRoot>

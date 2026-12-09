<script lang="ts">
    import type { ComponentProps } from "svelte";

    import Separator from "$lib/registry/ui/separator.svelte";
    import { cn } from "$lib/utils.js";

    let {
        ref = $bindable(null),
        class: className,
        orientation = "vertical",
        ...restProps
    }: ComponentProps<typeof Separator> = $props();
</script>

<Separator
    bind:ref
    data-slot="button-group-separator"
    {orientation}
    class={cn(
        "relative self-stretch bg-input data-horizontal:mx-px data-horizontal:w-auto data-vertical:my-px data-vertical:h-auto",
        className
    )}
    {...restProps}
/>

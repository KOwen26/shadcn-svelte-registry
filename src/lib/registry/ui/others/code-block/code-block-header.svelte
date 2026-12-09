<script lang="ts">
    import type { HTMLAttributes } from "svelte/elements";

    import { cn, type WithElementRef } from "$lib/utils.js";

    let {
        ref = $bindable(null),
        class: className,
        children,
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
    bind:this={ref}
    data-slot="code-block-header"
    class={cn(
        "flex min-w-0 shrink-0 items-center gap-2 px-5 pt-5 text-muted-foreground group-data-[size=sm]/code-block:px-3 group-data-[size=sm]/code-block:pt-3 group-data-[variant=error]/code-block:text-error *:has-[>[data-slot=code-block-title]]:min-w-0",
        className
    )}
    {...restProps}
>
    {@render children?.()}
</div>

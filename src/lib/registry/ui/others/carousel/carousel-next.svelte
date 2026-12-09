<script lang="ts">
    import type { WithoutChildren } from "bits-ui";

    import { getEmblaContext } from "./context.js";

    import { IconChevronRight } from "$lib/registry/lib/icons.js";
    import Button, { type ButtonProps as Props } from "$lib/registry/ui/button.svelte";
    import { cn } from "$lib/utils.js";

    let {
        ref = $bindable(null),
        class: className,
        variant = "outline",
        size = "icon-sm",
        ...restProps
    }: WithoutChildren<Props> = $props();

    const emblaCtx = getEmblaContext("<Carousel.Next/>");
</script>

<Button
    data-slot="carousel-next"
    {variant}
    {size}
    aria-disabled={!emblaCtx.canScrollNext}
    disabled={!emblaCtx.canScrollNext}
    class={cn(
        "absolute touch-manipulation rounded-full",
        emblaCtx.orientation === "horizontal"
            ? "inset-y-0 -end-12 my-auto"
            : "start-1/2 -bottom-12 -translate-x-1/2 rotate-90",
        className
    )}
    onclick={emblaCtx.scrollNext}
    onkeydown={emblaCtx.handleKeyDown}
    bind:ref
    {...restProps}
>
    <IconChevronRight class="cn-rtl-flip" />
    <span class="sr-only">Next slide</span>
</Button>

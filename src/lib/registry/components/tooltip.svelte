<script lang="ts">
    import type { Snippet } from "svelte";

    import Kbd from "$lib/registry/ui/others/kbd/kbd.svelte";
    import TooltipContent from "$lib/registry/ui/tooltip/tooltip-content.svelte";
    import TooltipProvider from "$lib/registry/ui/tooltip/tooltip-provider.svelte";
    import TooltipTrigger from "$lib/registry/ui/tooltip/tooltip-trigger.svelte";
    import TooltipRoot from "$lib/registry/ui/tooltip/tooltip.svelte";

    let {
        text,
        kbd,
        side = "top",
        align,
        delayDuration = 0,
        trigger,
        content,
        class: className,
        ...restProps
    }: {
        text?: string;
        kbd?: string;
        side?: "top" | "right" | "bottom" | "left";
        align?: "start" | "center" | "end";
        delayDuration?: number;
        trigger: Snippet<[Record<string, unknown>]>;
        content?: Snippet;
        class?: string;
    } = $props();
</script>

<TooltipProvider {delayDuration}>
    <TooltipRoot>
        <TooltipTrigger>
            {#snippet child({ props })}
                {@render trigger(props)}
            {/snippet}
        </TooltipTrigger>
        <TooltipContent {side} {align} class={className} {...restProps}>
            {#if content}
                {@render content()}
            {:else}
                {text}
            {/if}
            {#if kbd}
                <Kbd>{kbd}</Kbd>
            {/if}
        </TooltipContent>
    </TooltipRoot>
</TooltipProvider>

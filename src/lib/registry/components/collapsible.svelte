<script lang="ts">
    import type { Snippet } from "svelte";

    import CollapsibleContent from "$lib/registry/ui/collapsible/collapsible-content.svelte";
    import CollapsibleTrigger from "$lib/registry/ui/collapsible/collapsible-trigger.svelte";
    import CollapsibleRoot from "$lib/registry/ui/collapsible/collapsible.svelte";
    import { cn } from "$lib/utils.js";

    let {
        open = $bindable(false),
        trigger,
        children,
        class: className,
        ...restProps
    }: {
        open?: boolean;
        trigger: Snippet<[Record<string, unknown>]>;
        children?: Snippet;
        class?: string;
    } = $props();
</script>

<CollapsibleRoot bind:open class={cn(className)} {...restProps}>
    <CollapsibleTrigger>
        {#snippet child({ props })}
            {@render trigger(props)}
        {/snippet}
    </CollapsibleTrigger>
    <CollapsibleContent>
        {@render children?.()}
    </CollapsibleContent>
</CollapsibleRoot>

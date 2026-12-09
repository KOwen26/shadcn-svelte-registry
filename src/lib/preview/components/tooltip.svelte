<script lang="ts">
    import Tooltip from "$lib/registry/components/tooltip.svelte";
    import Button from "$lib/registry/ui/button.svelte";
</script>

<div class="flex flex-wrap items-center gap-3">
    <Tooltip text="Copy to clipboard">
        {#snippet trigger(props)}
            <Button variant="outline" {...props}>Hover me</Button>
        {/snippet}
    </Tooltip>
    <Tooltip text="Duplicate" kbd="⌘D" side="right">
        {#snippet trigger(props)}
            <Button variant="secondary" {...props}>With shortcut</Button>
        {/snippet}
    </Tooltip>
    <Tooltip side="bottom">
        {#snippet trigger(props)}
            <Button variant="ghost" {...props}>Custom content</Button>
        {/snippet}
        {#snippet content()}
            Rendered from a <strong>snippet</strong>
        {/snippet}
    </Tooltip>
</div>

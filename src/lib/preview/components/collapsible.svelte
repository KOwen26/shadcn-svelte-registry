<script lang="ts">
    import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";

    import Collapsible from "$lib/registry/components/collapsible.svelte";
    import Button from "$lib/registry/ui/button.svelte";
</script>

<div class="max-w-md">
    <Collapsible>
        {#snippet trigger(props)}
            <Button variant="outline" class="w-full justify-between" {...props}>
                Advanced settings
                <ChevronDownIcon class="size-4" />
            </Button>
        {/snippet}
        <div class="mt-3 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
            Hidden content, revealed by the trigger above.
        </div>
    </Collapsible>
</div>

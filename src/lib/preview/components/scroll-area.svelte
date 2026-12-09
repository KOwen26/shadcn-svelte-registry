<script lang="ts">
    import ScrollArea from "$lib/registry/components/scroll-area.svelte";

    const items = Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`);
</script>

<ScrollArea class="w-56 rounded-lg border" maxHeight="12rem">
    <div class="p-3">
        {#each items as item (item)}
            <div class="border-b py-1.5 text-sm last:border-b-0">{item}</div>
        {/each}
    </div>
</ScrollArea>

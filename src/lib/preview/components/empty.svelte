<script lang="ts">
    import InboxIcon from "@lucide/svelte/icons/inbox";

    import Empty from "$lib/registry/components/empty.svelte";
    import Button from "$lib/registry/ui/button.svelte";
</script>

<div class="grid max-w-md gap-4">
    <Empty title="No messages" description="Nothing has arrived yet. New messages show up here.">
        {#snippet icon()}
            <InboxIcon />
        {/snippet}
        {#snippet action()}
            <Button variant="outline" size="sm">Refresh</Button>
        {/snippet}
    </Empty>
    <Empty title="No results" description="Try a different search term." />
</div>

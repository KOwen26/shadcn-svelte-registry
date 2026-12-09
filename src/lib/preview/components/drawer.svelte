<script lang="ts">
    import Drawer from "$lib/registry/components/drawer.svelte";
    import Button from "$lib/registry/ui/button.svelte";
</script>

<Drawer title="Notifications" description="Choose what you want to hear about." closeLabel="Close">
    {#snippet trigger(props)}
        <Button variant="outline" {...props}>Open drawer</Button>
    {/snippet}
    <div class="px-4 pb-2 text-sm text-muted-foreground">Drawer body content goes here.</div>
    {#snippet footer()}
        <Button>Save preferences</Button>
    {/snippet}
</Drawer>

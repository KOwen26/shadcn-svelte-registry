<script lang="ts">
    import Card from "$lib/registry/components/card.svelte";
    import Badge from "$lib/registry/ui/badge.svelte";
    import Button from "$lib/registry/ui/button.svelte";
</script>

<Card class="max-w-sm" title="Deployments" description="Your most recent deploys.">
    {#snippet action()}
        <Badge variant="success">Live</Badge>
    {/snippet}
    <div class="grid gap-2 text-sm">
        <div class="flex items-center justify-between">
            <span>main</span>
            <span class="text-muted-foreground">2m ago</span>
        </div>
        <div class="flex items-center justify-between">
            <span>feat/auth</span>
            <span class="text-muted-foreground">1h ago</span>
        </div>
    </div>
    {#snippet footer()}
        <Button variant="outline" size="sm">View all</Button>
    {/snippet}
</Card>

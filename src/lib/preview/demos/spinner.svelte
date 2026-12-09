<script lang="ts">
    import Spinner from "$lib/registry/ui/spinner.svelte";
</script>

<div class="flex items-center gap-6">
    <Spinner />
    <Spinner class="size-6" />
    <div class="flex items-center gap-2 text-sm text-muted-foreground">
        <Spinner />
        Loading…
    </div>
</div>

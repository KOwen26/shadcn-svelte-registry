<script lang="ts">
    import Progress from "$lib/registry/ui/progress.svelte";
</script>

<div class="grid max-w-sm gap-3">
    <Progress value={25} />
    <Progress value={60} />
    <Progress value={100} />
</div>

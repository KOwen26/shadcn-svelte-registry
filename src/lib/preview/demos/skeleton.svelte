<script lang="ts">
    import Skeleton from "$lib/registry/ui/skeleton.svelte";
</script>

<div class="flex max-w-sm items-center gap-3">
    <Skeleton class="size-10 rounded-full" />
    <div class="grid flex-1 gap-2">
        <Skeleton class="h-3 w-40" />
        <Skeleton class="h-3 w-24" />
    </div>
</div>

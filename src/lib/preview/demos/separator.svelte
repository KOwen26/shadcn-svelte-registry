<script lang="ts">
    import Separator from "$lib/registry/ui/separator.svelte";
</script>

<div class="max-w-sm space-y-3">
    <div class="text-sm">Above the separator</div>
    <Separator />
    <div class="text-sm">Below the separator</div>
    <div class="flex h-5 items-center gap-3 text-sm">
        <span>Blog</span>
        <Separator orientation="vertical" />
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Source</span>
    </div>
</div>

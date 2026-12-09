<script lang="ts">
    import Toggle from "$lib/registry/ui/toggle.svelte";
</script>

<div class="flex flex-wrap items-center gap-2">
    <Toggle aria-label="Toggle bold">Bold</Toggle>
    <Toggle variant="outline" aria-label="Toggle italic">Italic</Toggle>
    <Toggle variant="outline" size="sm" aria-label="Toggle small">S</Toggle>
    <Toggle disabled aria-label="Toggle disabled">Disabled</Toggle>
</div>

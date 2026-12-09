<script lang="ts">
    import Button from "$lib/registry/ui/button.svelte";
</script>

<div class="flex flex-wrap items-center gap-2">
    <Button>Default</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="outline">Outline</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="error">Error</Button>
    <Button variant="success">Success</Button>
    <Button variant="info">Info</Button>
    <Button variant="warning">Warning</Button>
    <Button variant="link">Link</Button>
    <Button size="sm">Small</Button>
    <Button size="lg">Large</Button>
    <Button disabled>Disabled</Button>
</div>

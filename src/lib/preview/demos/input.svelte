<script lang="ts">
    import Input from "$lib/registry/ui/input.svelte";
    import Label from "$lib/registry/ui/label.svelte";
</script>

<div class="grid max-w-sm gap-4">
    <div class="grid gap-2">
        <Label for="preview-email">Email</Label>
        <Input id="preview-email" type="email" placeholder="you@example.com" />
    </div>
    <Input placeholder="Disabled" disabled />
</div>

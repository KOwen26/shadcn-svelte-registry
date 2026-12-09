<script lang="ts">
    import Dialog from "$lib/registry/components/dialog.svelte";
    import Button from "$lib/registry/ui/button.svelte";
    import Input from "$lib/registry/ui/input.svelte";
    import Label from "$lib/registry/ui/label.svelte";
</script>

<Dialog title="Edit profile" description="Update your display name." closeLabel="Cancel">
    {#snippet trigger(props)}
        <Button {...props}>Open dialog</Button>
    {/snippet}
    <div class="grid gap-2">
        <Label for="demo-name">Name</Label>
        <Input id="demo-name" value="Ada Lovelace" />
    </div>
    {#snippet footer()}
        <Button>Save changes</Button>
    {/snippet}
</Dialog>

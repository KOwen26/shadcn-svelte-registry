<script lang="ts">
    import AlertDialog from "$lib/registry/components/alert-dialog.svelte";
    import Button from "$lib/registry/ui/button.svelte";

    let open = $state(false);
    let pending = $state(false);

    async function confirm() {
        pending = true;
        await new Promise((resolve) => setTimeout(resolve, 1200));
        pending = false;
        open = false;
    }
</script>

<AlertDialog
    bind:open
    title="Delete project?"
    description="This permanently removes the project and all of its deployments."
    confirmLabel="Delete project"
    cancelLabel="Keep it"
    variant="error"
    {pending}
    onConfirm={confirm}
>
    {#snippet trigger(props)}
        <Button variant="error" {...props}>Delete project…</Button>
    {/snippet}
</AlertDialog>

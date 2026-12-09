<script lang="ts">
    import Alert from "$lib/registry/components/alert.svelte";
    import Button from "$lib/registry/ui/button.svelte";
</script>

<div class="grid max-w-xl gap-3">
    <Alert variant="info" title="Heads up">
        This registry ships primitives and composed components.
    </Alert>
    <Alert variant="success" title="Deployed">Your changes are live.</Alert>
    <Alert variant="warning" title="Storage almost full">You have used 92% of your quota.</Alert>
    <Alert variant="error" title="Payment failed">Update your card to continue.</Alert>
    <Alert variant="info" title="Update available">
        Version 2.0 is ready to install.
        {#snippet action()}
            <Button variant="outline" size="sm">Update</Button>
        {/snippet}
    </Alert>
    <Alert variant="success">A banner without a title.</Alert>
</div>

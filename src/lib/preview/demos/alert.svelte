<script lang="ts">
	import Alert from "$lib/registry/ui/alert/alert.svelte";
	import AlertTitle from "$lib/registry/ui/alert/alert-title.svelte";
	import AlertDescription from "$lib/registry/ui/alert/alert-description.svelte";
</script>

<div class="grid max-w-md gap-3">
	<Alert>
		<AlertTitle>Heads up</AlertTitle>
		<AlertDescription>You can add components to your library from the registry.</AlertDescription>
	</Alert>
	<Alert variant="destructive">
		<AlertTitle>Something broke</AlertTitle>
		<AlertDescription>The request failed with status 500.</AlertDescription>
	</Alert>
</div>
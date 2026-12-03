<script lang="ts">
	import Spinner from "$lib/registry/ui/spinner.svelte";
</script>

<div class="flex items-center gap-6">
	<Spinner />
	<Spinner class="size-6" />
	<div class="text-muted-foreground flex items-center gap-2 text-sm">
		<Spinner />
		Loading…
	</div>
</div>
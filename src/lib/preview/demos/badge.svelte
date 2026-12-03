<script lang="ts">
	import Badge from "$lib/registry/ui/badge/badge.svelte";
</script>

<div class="flex flex-wrap items-center gap-2">
	<Badge>Default</Badge>
	<Badge variant="secondary">Secondary</Badge>
	<Badge variant="outline">Outline</Badge>
	<Badge variant="destructive">Destructive</Badge>
	<Badge variant="ghost">Ghost</Badge>
	<Badge variant="link">Link</Badge>
</div>
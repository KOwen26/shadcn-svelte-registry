<script lang="ts">
	import Card from "$lib/registry/ui/card/card.svelte";
	import CardHeader from "$lib/registry/ui/card/card-header.svelte";
	import CardTitle from "$lib/registry/ui/card/card-title.svelte";
	import CardDescription from "$lib/registry/ui/card/card-description.svelte";
	import CardContent from "$lib/registry/ui/card/card-content.svelte";
	import CardFooter from "$lib/registry/ui/card/card-footer.svelte";
	import Button from "$lib/registry/ui/button/button.svelte";
</script>

<Card class="max-w-sm">
	<CardHeader>
		<CardTitle>Create project</CardTitle>
		<CardDescription>Deploy your new project in one click.</CardDescription>
	</CardHeader>
	<CardContent>
		<p class="text-muted-foreground text-sm">Card content goes here.</p>
	</CardContent>
	<CardFooter class="gap-2">
		<Button variant="outline">Cancel</Button>
		<Button>Deploy</Button>
	</CardFooter>
</Card>
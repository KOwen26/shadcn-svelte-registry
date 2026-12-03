<script lang="ts">
	// We are using one of our custom/local `ui` components here
	import StepperRoot from "$lib/registry/ui/stepper/stepper.svelte";
	import StepperItem from "$lib/registry/ui/stepper/stepper-item.svelte";
</script>

<StepperRoot>
	{#each { length: 5 } as _, i (i)}
		<StepperItem step={i + 1} />
	{/each}
</StepperRoot>

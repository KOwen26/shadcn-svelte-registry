<script lang="ts">
	import Separator from "$lib/registry/ui/separator/separator.svelte";
	import { cn } from "$lib/utils.js";
	import type { Separator as SeparatorPrimitive } from "bits-ui";

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: SeparatorPrimitive.RootProps = $props();
</script>

<Separator
	bind:ref
	data-slot="select-separator"
	class={cn("bg-border -mx-1.5 my-1.5 h-px pointer-events-none", className)}
	{...restProps}
/>

<script lang="ts">
	import { getPokemon } from "$lib/registry/lib/pokemon.js";
	import CardRoot from "$lib/registry/ui/card/card.svelte";
	import CardContent from "$lib/registry/ui/card/card-content.svelte";
	import PokemonImage from "$lib/registry/components/pokemon-image.svelte";

	let { name }: { name: string } = $props();
</script>

{#await getPokemon(name)}
	<div>Loading...</div>
{:then pokemon}
	{#if pokemon}
		<CardRoot>
			<CardContent class="flex flex-col items-center p-2">
				<div>
					<PokemonImage name={pokemon.name} number={pokemon.id} />
				</div>
				<div class="text-center font-medium">{pokemon.name}</div>
			</CardContent>
		</CardRoot>
	{/if}
{:catch}
	<div>Error loading pokemon</div>
{/await}

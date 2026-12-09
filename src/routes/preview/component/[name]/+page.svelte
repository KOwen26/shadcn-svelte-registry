<script lang="ts">
    import { resolve } from "$app/paths";

    import { componentDemos, primitiveLabel } from "$lib/preview/index.js";

    let { data } = $props();

    const Demo = $derived(componentDemos[data.name]);
    const label = $derived(primitiveLabel(data.name));
</script>

<svelte:head>
    <title>{label} · component preview</title>
</svelte:head>

<main class="mx-auto max-w-3xl px-6 py-10">
    <nav class="mb-8 flex flex-wrap items-center justify-between gap-2">
        <a
            href={resolve("/preview/component")}
            class="text-sm text-muted-foreground hover:text-foreground"
        >
            ← All components
        </a>
        <code class="font-mono text-xs text-muted-foreground">
            $lib/registry/components/{data.name}.svelte
        </code>
    </nav>

    <h1 class="mb-6 text-xl font-semibold tracking-tight">{label}</h1>

    {#if Demo}
        <Demo />
    {:else}
        <div class="rounded-xl border border-dashed p-8 text-center">
            <p class="text-sm font-medium">No demo for “{label}” yet.</p>
            <p class="mt-2 text-sm text-muted-foreground">
                Add <code class="font-mono">src/lib/preview/components/{data.name}.svelte</code> and
                register it in <code class="font-mono">src/lib/preview/index.ts</code>.
            </p>
        </div>
    {/if}
</main>

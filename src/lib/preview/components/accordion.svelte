<script lang="ts">
    import Accordion from "$lib/registry/components/accordion.svelte";

    const items = [
        {
            value: "one",
            title: "What is a registry?",
            content: "A set of JSON files the CLI installs from.",
        },
        { value: "two", title: "Do I need a server?", content: "No — static files are enough." },
        {
            value: "three",
            title: "Can I edit the output?",
            content: "Better not; rebuild instead.",
        },
    ];
</script>

<div class="max-w-md">
    <Accordion {items} />
</div>

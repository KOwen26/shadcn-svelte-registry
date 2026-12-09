<script lang="ts">
    import KbdGroup from "$lib/registry/ui/others/kbd/kbd-group.svelte";
    import Kbd from "$lib/registry/ui/others/kbd/kbd.svelte";
</script>

<div class="flex flex-wrap items-center gap-3">
    <Kbd>K</Kbd>
    <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>
    <KbdGroup><Kbd>Ctrl</Kbd><Kbd>Shift</Kbd><Kbd>P</Kbd></KbdGroup>
</div>

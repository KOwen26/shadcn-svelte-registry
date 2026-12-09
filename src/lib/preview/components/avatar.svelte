<script lang="ts">
    import Avatar from "$lib/registry/components/avatar.svelte";
</script>

<div class="flex flex-wrap items-end gap-4">
    <Avatar src="https://github.com/KOwen26.png" alt="KOwen26" name="KOwen26" status="online" />
    <Avatar name="Ada Lovelace" status="away" />
    <Avatar name="Grace Hopper" status="busy" />
    <Avatar name="Alan Turing" status="offline" size="sm" />
    <Avatar size="lg">
        <strong>LG</strong>
    </Avatar>
    <Avatar name="No Status" />
</div>

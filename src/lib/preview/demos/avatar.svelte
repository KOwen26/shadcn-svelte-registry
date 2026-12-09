<script lang="ts">
    import AvatarFallback from "$lib/registry/ui/avatar/avatar-fallback.svelte";
    import AvatarImage from "$lib/registry/ui/avatar/avatar-image.svelte";
    import Avatar from "$lib/registry/ui/avatar/avatar.svelte";
</script>

<div class="flex items-center gap-3">
    <Avatar>
        <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
        <AvatarFallback>CN</AvatarFallback>
    </Avatar>
    <Avatar size="sm">
        <AvatarFallback>SM</AvatarFallback>
    </Avatar>
    <Avatar size="lg">
        <AvatarFallback>LG</AvatarFallback>
    </Avatar>
</div>

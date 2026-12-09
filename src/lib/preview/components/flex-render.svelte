<script lang="ts">
    import Avatar, { type AvatarStatus } from "$lib/registry/components/avatar.svelte";
    import FlexRender, {
        renderComponent,
        renderSnippet,
    } from "$lib/registry/components/flex-render.svelte";
    import Badge from "$lib/registry/ui/badge.svelte";

    type Member = { name: string; status: AvatarStatus; seats: number };
    type Ctx = { row: Member };

    const members: Member[] = [
        { name: "Ada Lovelace", status: "online", seats: 3 },
        { name: "Grace Hopper", status: "away", seats: 1 },
        { name: "Alan Turing", status: "offline", seats: 5 },
    ];

    const memberCell = (ctx: Ctx) =>
        renderComponent(Avatar, { name: ctx.row.name, status: ctx.row.status, size: "sm" });
    const seatsCell = (ctx: Ctx) => renderSnippet(seatsSnippet, { seats: ctx.row.seats });
    const nameCell = (ctx: Ctx) => ctx.row.name;
</script>

{#snippet seatsSnippet({ seats }: { seats: number })}
    <Badge variant="secondary">{seats} seats</Badge>
{/snippet}

<div class="grid gap-2">
    {#each members as member (member.name)}
        <div class="flex items-center justify-between gap-3 rounded-xl border p-2">
            <div class="flex items-center gap-2">
                <FlexRender content={memberCell} context={{ row: member }} />
                <FlexRender content={nameCell} context={{ row: member }} />
            </div>
            <FlexRender content={seatsCell} context={{ row: member }} />
        </div>
    {/each}
    <div class="text-sm text-muted-foreground">
        <FlexRender content="Static content needs no helper." />
    </div>
</div>

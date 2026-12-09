<script lang="ts">
    import Field from "$lib/registry/components/field.svelte";
    import Input from "$lib/registry/ui/input.svelte";
    import Textarea from "$lib/registry/ui/textarea.svelte";
</script>

<div class="grid max-w-sm gap-6">
    <Field label="Email" description="We never share it." htmlFor="demo-field-email" required>
        <Input id="demo-field-email" type="email" placeholder="you@example.com" />
    </Field>
    <Field label="Username" error="That username is taken." htmlFor="demo-field-user">
        <Input id="demo-field-user" value="ada" aria-invalid="true" />
    </Field>
    <Field
        label="Bio"
        orientation="vertical"
        error={["Too short.", "Avoid links."]}
        htmlFor="demo-field-bio"
    >
        <Textarea id="demo-field-bio" aria-invalid="true" value="hi" />
    </Field>
</div>

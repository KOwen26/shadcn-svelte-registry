<script lang="ts" module>
    import type { Component, ComponentProps, Snippet } from "svelte";

    /** Marks a component for `FlexRender`, so it can be told apart from a snippet. */
    export class RenderComponentConfig<TComponent extends Component<any, any, any>> {
        component: TComponent;
        props?: ComponentProps<TComponent>;

        constructor(component: TComponent, props?: ComponentProps<TComponent>) {
            this.component = component;
            this.props = props;
        }
    }

    /** Marks a snippet for `FlexRender`, so it can be told apart from a component. */
    export class RenderSnippetConfig<TProps = Record<string, unknown>> {
        snippet: Snippet<[TProps]>;
        params?: TProps;

        constructor(snippet: Snippet<[TProps]>, params?: TProps) {
            this.snippet = snippet;
            this.params = params;
        }
    }

    /** Renders `component` with `props`. Use `renderSnippet` for snippets. */
    export function renderComponent<TComponent extends Component<any, any, any>>(
        component: TComponent,
        props?: ComponentProps<TComponent>
    ) {
        return new RenderComponentConfig(component, props);
    }

    /** Renders `snippet` with `params`. Use `renderComponent` for components. */
    export function renderSnippet<TProps>(snippet: Snippet<[TProps]>, params?: TProps) {
        return new RenderSnippetConfig(snippet, params);
    }

    export type Renderable =
        | string
        | number
        | RenderComponentConfig<any>
        | RenderSnippetConfig<any>
        | undefined;

    /** Static content, a marker instance, or a function of the context returning either. */
    export type FlexContent<Ctx> = Renderable | ((context: Ctx) => Renderable);
</script>

<script lang="ts" generics="Ctx = Record<string, unknown>">
    let {
        content,
        context = {} as Ctx,
    }: {
        content?: FlexContent<Ctx>;
        context?: Ctx;
    } = $props();

    const value = $derived(typeof content === "function" ? content(context) : content);
</script>

{#if typeof value === "string" || typeof value === "number"}
    {value}
{:else if value instanceof RenderComponentConfig}
    {@const Component = value.component}

    <Component {...value.props} />
{:else if value instanceof RenderSnippetConfig}
    {@render value.snippet(value.params as never)}
{/if}

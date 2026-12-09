import { MediaQuery } from "svelte/reactivity";

const DEFAULT_MOBILE_BREAKPOINT = 768;

/**
 * Reactive `max-width` test that is safe to construct during SSR.
 *
 * `MediaQuery` calls `window.matchMedia` in its constructor, so it must not run on
 * the server — the query is only created in the browser. `current` stays `false`
 * until after hydration, so the first client render matches the server's HTML
 * instead of swapping the desktop sidebar for the mobile sheet mid-hydration.
 */
export class IsMobile {
    #query: MediaQuery | null = null;
    #ready = $state(false);

    constructor(breakpoint: number = DEFAULT_MOBILE_BREAKPOINT) {
        if (typeof window === "undefined") return;

        this.#query = new MediaQuery(`max-width: ${breakpoint - 1}px`);
        queueMicrotask(() => {
            this.#ready = true;
        });
    }

    get current(): boolean {
        return this.#ready ? (this.#query?.current ?? false) : false;
    }
}

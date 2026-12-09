import type { EntryGenerator, PageLoad } from "./$types";

import { allComponents } from "$lib/preview/index.js";

export const entries: EntryGenerator = () => allComponents.map((name) => ({ name }));

export const load: PageLoad = ({ params }) => {
    return { name: params.name };
};

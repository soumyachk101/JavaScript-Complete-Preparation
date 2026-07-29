// Helper ES module: imports a dependency, then announces its own body.

import { childReady } from "./load-order-child.mjs";

console.log("  [parent] body runs, childReady =", childReady);

export const parentReady = true;

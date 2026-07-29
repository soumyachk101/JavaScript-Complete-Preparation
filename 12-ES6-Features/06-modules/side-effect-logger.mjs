// Helper ES module whose top-level code runs exactly once per process.

console.log("[side-effect-logger] module body is running now");

export const moduleLabel = "side-effect-logger";

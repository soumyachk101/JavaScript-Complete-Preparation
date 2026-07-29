// Helper ES module: demonstrates top-level await (legal only inside a module).

const loadedSettings = await Promise.resolve({ theme: "dark", pageSize: 25 });

console.log("[config-loader] top-level await finished");

export default loadedSettings;
export const settingsSource = "top-level await";

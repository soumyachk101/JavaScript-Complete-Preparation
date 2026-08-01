/* =============================================================
   14-Error-Handling / 07-defensive-code / Q07
   ============================================================= */

// ---- QUESTION ----
// What real bug appears when you use `||` instead of `??` to apply default
// values?

// ---- EXPLANATION ----
// `||` falls back for every falsy value: 0, "", false, NaN, null and undefined.
// So a user who deliberately asks for 0 retries, an empty separator or a
// disabled feature silently gets your default instead of their choice.
// This is one of the most common quiet bugs in configuration code, because the
// program never errors - it just does the wrong thing.

// ---- CODE ----
const requestedConfig = { pageSize: 0, separator: "", cacheEnabled: false };

const configWithOr = {
  pageSize: requestedConfig.pageSize || 25,
  separator: requestedConfig.separator || ", ",
  cacheEnabled: requestedConfig.cacheEnabled || true,
};

const configWithNullish = {
  pageSize: requestedConfig.pageSize ?? 25,
  separator: requestedConfig.separator ?? ", ",
  cacheEnabled: requestedConfig.cacheEnabled ?? true,
};

console.log("requested   :", JSON.stringify(requestedConfig));
console.log("with ||     :", JSON.stringify(configWithOr));
console.log("with ??     :", JSON.stringify(configWithNullish));

const missingConfig = {};
console.log("missing with ||:", missingConfig.pageSize || 25);
console.log("missing with ??:", missingConfig.pageSize ?? 25);

const overriddenKeys = Object.keys(requestedConfig).filter(
  (settingName) => configWithOr[settingName] !== requestedConfig[settingName]
);
console.log("settings quietly overridden by ||:", overriddenKeys.join(", "));

// ---- OUTPUT ----
// requested   : {"pageSize":0,"separator":"","cacheEnabled":false}
// with ||     : {"pageSize":25,"separator":", ","cacheEnabled":true}
// with ??     : {"pageSize":0,"separator":"","cacheEnabled":false}
// missing with ||: 25
// missing with ??: 25
// settings quietly overridden by ||: pageSize, separator, cacheEnabled

// ---- ANSWER ----
// `||` overrides any falsy value, so use `??` for defaults unless you really do
// want 0, "" and false replaced.

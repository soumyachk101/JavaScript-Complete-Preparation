/* =============================================================
   12-ES6-Features / 04-destructuring / Q21
   ============================================================= */

// ---- QUESTION ----
// If a nested object is provided but is missing one of its own inner keys,
// does a default on that inner key still fill it in?

// ---- EXPLANATION ----
// A default only fires at the exact level where the value it is attached to is
// undefined - it has no idea what happened one level up.
// If the outer key is present and its value is an object, destructuring uses
// that object exactly as given; it never merges it with some other "default
// object" field by field.
// So an inner default only rescues you when the outer key itself is missing
// (making the whole nested object undefined) or when that inner key is
// individually missing from whatever nested object was actually provided.
// The trap is assuming { theme: { mode = "dark" } = {} } behaves like a deep
// merge of user settings over defaults - it does not; a partially-provided
// nested object simply keeps whatever inner keys it has and leaves the rest as
// undefined unless each of THOSE keys carries its own default too.

// ---- CODE ----
function readTheme({ theme: { mode = "dark", fontSize = 14 } = {} } = {}) {
  console.log("mode:", mode, "| fontSize:", fontSize);
}

// outer key missing entirely - the {} default kicks in, then both inner
// defaults apply because the whole nested object was never there to begin with
readTheme({});
readTheme();

// outer key present, inner object fully specified - no defaults needed
readTheme({ theme: { mode: "light", fontSize: 18 } });

// outer key present, but the nested object is only partially specified -
// fontSize is genuinely missing from THIS object, so its own default still
// fires; this is not deep merging, each missing key defaults independently
readTheme({ theme: { mode: "light" } });

// the well-known trap: people expect the object below to end up like the
// fully specified case above by "merging" with some baseline, but there is no
// merge - only the keys present in the given nested object survive as-is, and
// undefined ones still fall back to their own inner default
readTheme({ theme: {} });

// ---- OUTPUT ----
// mode: dark | fontSize: 14
// mode: dark | fontSize: 14
// mode: light | fontSize: 18
// mode: light | fontSize: 14
// mode: dark | fontSize: 14

// ---- ANSWER ----
// A default fills in only its own exact slot when that slot is undefined; a
// provided nested object is used as-is, so any inner key it is missing still
// falls back to that key's own default - nothing about this "deep merges" a
// partial object with a fuller default.

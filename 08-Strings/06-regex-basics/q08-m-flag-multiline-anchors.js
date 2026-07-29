/* =============================================================
   08-Strings / 06-regex-basics / Q08
   ============================================================= */

// ---- QUESTION ----
// How does the m flag change the meaning of the ^ and $ anchors?

// ---- BEKKHA (Bangla) ----
// m chara ^ mane PURA string-er shuru ar $ mane pura string-er shesh.
// m flag dile prottek LINE-er shuru ar shesh-e o oi anchor kaj kore.
// Tai multi-line text-e line-wise rule check korte /m lage.
// Mone rakhbe: m shudhu ^ ar $ ke bodlay, dot (.) ke noy - dot ekhono
// newline match kore na.

// ---- CODE ----
const multiLineText = "apple\nbanana\ncherry";

console.log("without m, /^\\w+/g ->", JSON.stringify(multiLineText.match(/^\w+/g)));
console.log("with m,    /^\\w+/gm ->", JSON.stringify(multiLineText.match(/^\w+/gm)));
console.log("lines ending with a ->", JSON.stringify(multiLineText.match(/^\w+a$/gm)));
console.log("dot still skips newline ->", /apple.banana/.test(multiLineText));
console.log("m does not help dot     ->", /apple.banana/m.test(multiLineText));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// m dile ^ ar $ prottek line-e kaj kore; dot-er byabohar bodlay na.

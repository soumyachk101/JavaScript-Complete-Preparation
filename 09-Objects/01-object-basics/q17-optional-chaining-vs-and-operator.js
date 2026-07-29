/* =============================================================
   09-Objects / 01-object-basics / Q17
   ============================================================= */

// ---- QUESTION ----
// How is `a && a.b` different from `a?.b` when `a` is 0 or an empty string?

// ---- BEKKHA (Bangla) ----
// Purano style-e a && a.b likhto. Kintu && falsy value (0, "", false) pele-o
// theme jay ar sei falsy value-tai return kore - undefined noy.
// ?. sudhu null ar undefined dekhe, baki shob falsy value-r upor kaj chalie jay.
// Tai count 0 ba naam "" hole && bhul answer dey, ?. thik thake.

// ---- CODE ----
const statsHolder = {
  visitorCount: 0,
  label: "",
};

console.log("&& diye count =", statsHolder.visitorCount && statsHolder.visitorCount.toFixed(2));
console.log("?. diye count =", statsHolder.visitorCount?.toFixed(2));
console.log("&& diye label =", statsHolder.label && statsHolder.label.length);
console.log("?. diye label =", statsHolder.label?.length);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// && shob falsy value-te thame, ?. sudhu null/undefined-e thame - tai ?. besi thik.

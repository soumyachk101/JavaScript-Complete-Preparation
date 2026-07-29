/* =============================================================
   09-Objects / 01-object-basics / Q16
   ============================================================= */

// ---- QUESTION ----
// How does optional chaining (?.) protect deep property access?

// ---- BEKKHA (Bangla) ----
// a?.b mane: a jodi null ba undefined hoy, puro expression sathe sathe undefined
// hoye jay ar baki chain evaluate-i hoy na (short-circuit).
// Tai crash-er bodole undefined pao. Kintu mone rakho - jodi a ekta object hoy
// kintu b na thake, tao undefined-i pabe, kono error noy.
// ?. sudhu null/undefined theke bachay, bhul key theke noy.

// ---- CODE ----
const orderData = {
  status: "shipped",
  customer: { name: "Nilima" },
};

console.log("thaka chain =", orderData.customer?.name);
console.log("na thaka chain =", orderData.payment?.method);
console.log("aro gobhire =", orderData.payment?.card?.lastFour);
console.log("crash holo na, undefined pelam");

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// ?. null/undefined pele chain thamie undefined dey, TypeError hoy na.

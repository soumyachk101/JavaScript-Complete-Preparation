/* =============================================================
   04-Conditionals / 06-logical-operators / Q15
   ============================================================= */

// ---- QUESTION ----
// How do optional chaining `?.` and nullish coalescing `??` work together to
// read a deeply nested value safely and still give a sensible default?

// ---- BEKKHA (Bangla) ----
// ?. mane: bam pash null ba undefined hole puro expression undefined dey, crash na kore.
// Kintu undefined display korle bhalo dekhay na, tai sathe ?? diye default dao.
// obj?.a?.b ?? "default" -> chain-er kothao missing hole default pabe.
// ?. chain-ke choto kore, purono obj && obj.a && obj.a.b likhon-er bodole.

// ---- CODE ----
const orderWithAddress = { customer: { address: { city: "Kolkata" } } };
const orderWithoutAddress = { customer: {} };
const emptyOrder = null;

console.log("old style:", orderWithAddress.customer && orderWithAddress.customer.address && orderWithAddress.customer.address.city);
console.log("new style:", orderWithAddress.customer?.address?.city);

console.log("missing address ->", orderWithoutAddress.customer?.address?.city);
console.log("missing address + default ->", orderWithoutAddress.customer?.address?.city ?? "city unknown");
console.log("null order + default      ->", emptyOrder?.customer?.address?.city ?? "city unknown");

const configuredCity = orderWithAddress.customer?.address?.city ?? "city unknown";
console.log("configuredCity =", configuredCity);

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// ?. missing hole crash na kore undefined dey, ?? sei undefined-ke default-e bodle dey.
// Jodi obj?.a?.b ?? "default" - ei jugol shobcheye kaje lage.

/* =============================================================
   08-Strings / 05-split-join-templates / Q02
   ============================================================= */

// ---- QUESTION ----
// What happens when you split a comma separated string on "," only?

// ---- BEKKHA (Bangla) ----
// Separator "," dile shudhu comma-tei cut hoy, comma-r porer space
// item-er sathe theke jay. Tai "apple, mango" -> " mango" hoy, space soho.
// Ei extra space pore comparison-e bug kore, tai trim() kora lage.
// Niche dui version pashapashi dekhano hoyeche.

// ---- CODE ----
const fruitCsv = "apple, mango, litchi";
const rawParts = fruitCsv.split(",");
const cleanParts = fruitCsv.split(",").map((part) => part.trim());

console.log("raw split       :", JSON.stringify(rawParts));
console.log("trim kora       :", JSON.stringify(cleanParts));
console.log("raw item 1 len  :", rawParts[1].length);
console.log("clean item 1 len:", cleanParts[1].length);

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// split(",") shudhu comma katey, space item-e reh jay - map(trim) diye porishkar korte hoy.

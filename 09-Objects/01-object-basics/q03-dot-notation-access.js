/* =============================================================
   09-Objects / 01-object-basics / Q03
   ============================================================= */

// ---- QUESTION ----
// How do you read and write object properties using dot notation?

// ---- BEKKHA (Bangla) ----
// Dot notation shob cheye common: objectName.keyName.
// Read korte parbo, abar sei same syntax diye value change o korte parbo.
// Mone rakho dot-er pore ja likhcho ta literal key naam, kono variable noy.
// Tai key-ta code lekhar somoy-i jana thakte hobe.

// ---- CODE ----
const laptopSpec = {
  brand: "Dell",
  ramInGb: 8,
  price: 55000,
};

console.log("brand pori =", laptopSpec.brand);
laptopSpec.ramInGb = 16;
console.log("ram update korlam =", laptopSpec.ramInGb);
console.log("update-er por object =", laptopSpec);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// obj.key diye read o write dutoi hoy, kintu key-ta hardcoded thakte hobe.

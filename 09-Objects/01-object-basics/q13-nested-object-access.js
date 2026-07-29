/* =============================================================
   09-Objects / 01-object-basics / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you read a value that sits inside an object inside another object?

// ---- BEKKHA (Bangla) ----
// Object-er bhitor object thakle dot chain kore nabte hoy: a.b.c.
// Prottek dot ekta step - age a evaluate hoy, tarpor tar b, tarpor tar c.
// Array bhitore thakle index-o mix kora jay: a.list[0].name.
// Chain-er kono step undefined hole porer dot-e error khabe - eta mone rakho.

// ---- CODE ----
const companyProfile = {
  name: "TechCorp",
  address: {
    city: "Bengaluru",
    pin: 560001,
  },
  founders: [{ name: "Meera" }, { name: "Karan" }],
};

console.log("city =", companyProfile.address.city);
console.log("pin =", companyProfile.address.pin);
console.log("prothom founder =", companyProfile.founders[0].name);
console.log("ditiyo founder =", companyProfile.founders[1].name);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Dot ba bracket chain kore ek ek step nabte hoy: obj.inner.key.

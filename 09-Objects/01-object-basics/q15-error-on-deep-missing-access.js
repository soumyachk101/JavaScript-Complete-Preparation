/* =============================================================
   09-Objects / 01-object-basics / Q15
   ============================================================= */

// ---- QUESTION ----
// Why does reading two levels deep on a missing property throw a TypeError?

// ---- BEKKHA (Bangla) ----
// obj.a undefined hole obj.a.b mane undefined.b - ar undefined-er kono property nei.
// Tai JS TypeError chhore: "Cannot read properties of undefined".
// Ek level safe, dui level theke bipod - ei ta shob cheye common runtime crash.
// Solution: optional chaining (?.) ba age theke check kora.

// ---- CODE ----
const apiResponse = {
  status: "ok",
};

console.log("ek level =", apiResponse.data);

try {
  console.log(apiResponse.data.userName);
} catch (accessError) {
  console.log("error dhorlam =", accessError.constructor.name);
  console.log("message =", accessError.message);
}

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// undefined-er upor dot dile TypeError hoy, tai deep access-e guard lage.

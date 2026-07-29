/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q06
   ============================================================= */

// ---- QUESTION ----
// Why does `const taxRate;` fail immediately, while `let taxRate;` is fine?

// ---- BEKKHA (Bangla) ----
// const mane "ei binding ar kokhono badlabe na". Tai jodi toirir somoy value
// na dao, pore to deoa-i jabe na -- variable-ta chirokal fanka thakto.
// Sei karone JavaScript eta PARSE korar somoy-i SyntaxError dey.
// SyntaxError try/catch dhorte pare na (file-i load hoy na), tai ekhane
// eval() diye dekhachchi jate file-ta chole.

// ---- CODE ----
try {
  eval("const taxRate;");
} catch (thrownError) {
  console.log("const without a value threw:", thrownError.name);
  console.log("message:", thrownError.message);
}

let discountRate;
console.log("let without a value is fine, discountRate =", discountRate);

const taxRate = 0.18;
console.log("const with a value works, taxRate =", taxRate);

// ---- OUTPUT ----
// const without a value threw: SyntaxError
// message: Missing initializer in const declaration
// let without a value is fine, discountRate = undefined
// const with a value works, taxRate = 0.18

// ---- UTTOR (short answer) ----
// const pore assign kora jay na, tai toirir somoy value deoa BADHYOTAMULOK.

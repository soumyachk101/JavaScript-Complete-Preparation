/* =============================================================
   09-Objects / 01-object-basics / Q20
   ============================================================= */

// ---- QUESTION ----
// Why is `obj.key === undefined` a bad way to test whether a property exists?

// ---- BEKKHA (Bangla) ----
// Duita alada obostha ek-i undefined dey: (1) key ta nei, (2) key ache kintu
// value-tai undefined. === undefined check ei duita-ke alada korte pare na.
// Tai "user ki middleName dey ni" naki "middleName field-i nei" bujhbe na.
// Existence dekhte hole Object.hasOwn ba in operator lagbe.

// ---- CODE ----
const formInput = {
  firstName: "Rahul",
  middleName: undefined,
};

console.log("middleName === undefined ->", formInput.middleName === undefined);
console.log("lastName  === undefined ->", formInput.lastName === undefined);
console.log("hasOwn middleName ->", Object.hasOwn(formInput, "middleName"));
console.log("hasOwn lastName   ->", Object.hasOwn(formInput, "lastName"));

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// undefined check "key nei" ar "value undefined" alada korte pare na; hasOwn use koro.

/* =============================================================
   09-Objects / 01-object-basics / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you remove a property from an object, and what does `delete` return?

// ---- BEKKHA (Bangla) ----
// delete obj.key likhle property purapuri chole jay, sudhu undefined hoy na.
// Difference-ta boro: undefined set korle key ta "in" check-e ekhono thakbe,
// kintu delete korle key ta puro list theke uthe jay.
// delete ekta boolean return kore - na thaka key delete korleo true dey.

// ---- CODE ----
const userAccount = {
  username: "soumya",
  password: "secret123",
  email: "soumya@example.com",
};

const deleteResult = delete userAccount.password;
console.log("delete return korlo =", deleteResult);
console.log("delete-er por =", userAccount);
console.log("'password' in userAccount ->", "password" in userAccount);
console.log("na thaka key delete ->", delete userAccount.nothingHere);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// delete obj.key property-take puro sorai dey ar prai shob somoy true return kore.

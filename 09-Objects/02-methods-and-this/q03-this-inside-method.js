/* =============================================================
   09-Objects / 02-methods-and-this / Q03
   ============================================================= */

// ---- QUESTION ----
// What does `this` refer to inside a normal object method?

// ---- BEKKHA (Bangla) ----
// Normal method-e this mane "dot-er baa dike je object ta chilo".
// Tai obj.method() call korle this === obj. Object-er naam hardcode korar cheye
// this use korai bhalo, karon object-er naam palte gele-o code chalbe.
// Mone rakho this decide hoy CALL korar somoy, define korar somoy noy.

// ---- CODE ----
const bankAccount = {
  ownerName: "Soumya",
  balance: 5000,
  showSummary() {
    console.log("this === bankAccount ->", this === bankAccount);
    return this.ownerName + " er balance " + this.balance;
  },
};

console.log(bankAccount.showSummary());

const renamedAccount = bankAccount;
console.log(renamedAccount.showSummary());

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Normal method-e this = dot-er age-r object, jake diye call kora hoyeche.

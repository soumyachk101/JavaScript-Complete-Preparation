/* =============================================================
   06-Functions / 03-arrow-functions / Q09
   ============================================================= */

// ---- QUESTION ----
// What does it mean that an arrow function has no `this` of its own and uses lexical `this` instead?

// ---- BEKKHA (Bangla) ----
// Normal function call howar shomoy nijer `this` toiri kore, ja depend kore ke call korche.
// Arrow function nijer `this` banay NA -- je scope e likha hoyeche, sekhan theke `this` newa hoy.
// Er mane call/apply/bind diyeo arrow function er `this` change kora jay na.
// Common bug: keu bhabe `arrowFn.call(userObject)` diye this set kore felbe, kintu kichui hoy na
// ar undefined property ashe. Emon khetre normal function use korte hobe.

// ---- CODE ----
const profileData = { userName: "Soumya" };

function normalShow() {
  console.log("normal function this.userName:", this.userName);
}
const arrowShow = () => {
  console.log("arrow function this.userName:", this.userName);
};

normalShow.call(profileData);
arrowShow.call(profileData);

const boundArrow = arrowShow.bind(profileData);
boundArrow();

console.log("module level this is:", this);

// ---- OUTPUT ----
// normal function this.userName: Soumya
// arrow function this.userName: undefined
// arrow function this.userName: undefined
// module level this is: {}

// ---- UTTOR (short answer) ----
// Arrow function er nijer `this` nei, outer scope theke `this` neya hoy.
// Tai call/apply/bind diye arrow er `this` bodlano jay na.

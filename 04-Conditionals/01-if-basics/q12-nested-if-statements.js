/* =============================================================
   04-Conditionals / 01-if-basics / Q12
   ============================================================= */

// ---- QUESTION ----
// How do nested `if` statements work, and what happens to the inner checks
// when the outer condition is false?

// ---- BEKKHA (Bangla) ----
// Nested if mane ekta if-er block-er bhitore aro ekta if.
// Baire-r condition true na hole bhitore-r kono if-i evaluate hoy na - pura skip.
// Eta useful jokhon ek ta check pass korar por-i porer check-er mane thake.
// Trap: khub gobhir nesting (3-4 level) code para kothin kore dey.
// Ei khetre guard clause (Q21) ba && operator diye flat kora bhalo.

// ---- CODE ----
const isLoggedIn = true;
const accountBalance = 1200;
const itemPrice = 999;

if (isLoggedIn) {
  console.log("Step 1: user logged in");

  if (accountBalance >= itemPrice) {
    console.log("Step 2: balance jothesto");

    if (itemPrice > 500) {
      console.log("Step 3: boro order -> free delivery");
    }
  }
}

const guestUser = false;

if (guestUser) {
  console.log("Ei line chhapbe na");
  if (accountBalance > 0) {
    console.log("Bhitore-r line-o evaluate hobe na");
  }
}

console.log("Baire-r if false hole bhitore-r sob skip hoy");

// ---- OUTPUT ----
// Step 1: user logged in
// Step 2: balance jothesto
// Step 3: boro order -> free delivery
// Baire-r if false hole bhitore-r sob skip hoy

// ---- UTTOR (short answer) ----
// Nested if mane if-er bhitore if, bhitore-r ta bairer ta true holé tobe cholé.
// Beshi nesting holé guard clause ba && diye flat kore felo.

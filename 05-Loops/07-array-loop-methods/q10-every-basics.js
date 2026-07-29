/* =============================================================
   05-Loops / 07-array-loop-methods / Q10
   ============================================================= */

// ---- QUESTION ----
// What does every() return for an empty array, and why?

// ---- BEKKHA (Bangla) ----
// every() jiggesh kore "SOB element ki shorto meets kore?". Prothom false
// paoyar sathe sathe thame. Boro trap: khali array-te every() TRUE dey.
// Eta bug na — math-e eke "vacuously true" bole, mane "kono element nei,
// tai kono element rule bhange ni". Validation code-e ei case alada kore
// handle koro.

// ---- CODE ----
const ageList = [22, 30, 17];

const isEveryoneAdult = ageList.every((currentAge) => {
  console.log("Check korchi:", currentAge);
  return currentAge >= 18;
});

console.log("Sobai adult?", isEveryoneAdult);
console.log("Khali array-te every:", [].every((currentAge) => currentAge >= 18));

// ---- OUTPUT ----
// Check korchi: 22
// Check korchi: 30
// Check korchi: 17
// Sobai adult? false
// Khali array-te every: true

// ---- UTTOR (short answer) ----
// every = "sob element?" -> boolean; khali array-e always true, tai alada check koro.

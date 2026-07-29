/* =============================================================
   05-Loops / 03-do-while-loop / Q03
   ============================================================= */

// ---- QUESTION ----
// Give a realistic use case where do-while is the right choice.

// ---- BEKKHA (Bangla) ----
// Jekhane kaj-ta onto ek bar korte-i hobe, tarpor bojha jabe abar lagbe kina:
//   - menu dekhano (age to dekhate hobe, tarpor user chose korbe)
//   - input chaowa (age to chaite hobe)
//   - retry logic (age to ekbar try korte hobe)
// Niche retry-r simulation.

// ---- CODE ----
const serverResponses = ["error", "error", "success"];
let responseIndex = 0;
let currentResponse;
let tryCount = 0;

do {
  currentResponse = serverResponses[responseIndex];
  tryCount++;
  console.log("try", tryCount, "-> server bollo:", currentResponse);
  responseIndex++;
} while (currentResponse !== "success" && responseIndex < serverResponses.length);

console.log("moot try:", tryCount);

// ---- OUTPUT ----
// try 1 -> server bollo: error
// try 2 -> server bollo: error
// try 3 -> server bollo: success
// moot try: 3

// ---- UTTOR (short answer) ----
// Onto ek bar korte-i hobe emon kaj-e (menu, input, retry) do-while thik.

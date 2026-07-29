/* =============================================================
   05-Loops / 03-do-while-loop / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you keep showing a menu until the user chooses to quit?

// ---- EXPLANATION ----
// A menu must be printed at least once before any choice can exist, which is
// exactly what do-while guarantees.
// The loop repeats while the chosen option is not the quit option, so the quit
// choice is the single exit condition.
// The pretend choices come from a fixed array instead of prompt(), and the loop
// also stops if the array runs out, so it can never hang.
// Real-world use: command line tools and simple text based applications.

// ---- CODE ----
const simulatedChoiceList = ["1", "2", "9", "3"];
let choiceIndex = 0;
let selectedOption;

do {
  console.log("--- MENU ---");
  console.log("1) show balance");
  console.log("2) deposit money");
  console.log("3) quit");

  selectedOption = simulatedChoiceList[choiceIndex];
  choiceIndex++;
  console.log("user picked:", selectedOption);

  if (selectedOption === "1") {
    console.log("balance is 1200");
  } else if (selectedOption === "2") {
    console.log("deposit recorded");
  } else if (selectedOption === "3") {
    console.log("goodbye");
  } else {
    console.log("unknown option, please try again");
  }
} while (selectedOption !== "3" && choiceIndex < simulatedChoiceList.length);

console.log("menu loop finished after", choiceIndex, "choices");

// ---- OUTPUT ----
// --- MENU ---
// 1) show balance
// 2) deposit money
// 3) quit
// user picked: 1
// balance is 1200
// --- MENU ---
// 1) show balance
// 2) deposit money
// 3) quit
// user picked: 2
// deposit recorded
// --- MENU ---
// 1) show balance
// 2) deposit money
// 3) quit
// user picked: 9
// unknown option, please try again
// --- MENU ---
// 1) show balance
// 2) deposit money
// 3) quit
// user picked: 3
// goodbye
// menu loop finished after 4 choices

// ---- ANSWER ----
// Print the menu and read the choice inside the do block, then loop while the
// choice is not the quit option.

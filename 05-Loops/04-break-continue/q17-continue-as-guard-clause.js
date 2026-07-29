/* =============================================================
   05-Loops / 04-break-continue / Q17
   ============================================================= */

// ---- QUESTION ----
// How does continue keep a loop body flat instead of deeply nested?

// ---- EXPLANATION ----
// Without continue, every condition becomes another wrapping if block and the
// real work sinks four or five levels deep. With continue, each condition is
// written as a small guard at the top that rejects the item and moves on.
// The main work then stays at the outermost level, easy to read and easy to add
// to later. This is the same idea as an early return in a function.
// Real-world use: filtering records before processing them in a report job.

// ---- CODE ----
const userRecordList = [
  { userName: "Ravi", userAge: 24, isActive: true },
  { userName: "", userAge: 31, isActive: true },
  { userName: "Meera", userAge: 15, isActive: true },
  { userName: "Arjun", userAge: 40, isActive: false },
  { userName: "Sana", userAge: 28, isActive: true },
];

for (const currentUser of userRecordList) {
  if (currentUser.userName === "") continue;
  if (currentUser.userAge < 18) continue;
  if (!currentUser.isActive) continue;

  console.log("processing user:", currentUser.userName, "age", currentUser.userAge);
}

// ---- OUTPUT ----
// processing user: Ravi age 24
// processing user: Sana age 28

// ---- ANSWER ----
// Each reject condition becomes a one line guard with continue, so the real work
// stays at the top level instead of being buried inside nested if blocks.

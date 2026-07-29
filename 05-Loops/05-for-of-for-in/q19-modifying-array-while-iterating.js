/* =============================================================
   05-Loops / 05-for-of-for-in / Q19
   ============================================================= */

// ---- QUESTION ----
// What happens if you add or remove items while a for...of loop is running?

// ---- EXPLANATION ----
// The array iterator reads live positions, it does not work on a snapshot.
// Pushing during the loop makes the loop reach the new items too, which can
// run forever if every pass adds another element - hence the safety counter.
// Removing with splice shifts everything left, so the next item slides into a
// position the iterator has already passed and gets skipped silently.
// The safe habit: build a new array with filter or map instead of editing.

// ---- CODE ----
const growingQueue = [1, 2, 3];
let safetyCounter = 0;
for (const queueItem of growingQueue) {
  safetyCounter = safetyCounter + 1;
  if (safetyCounter > 6) {
    console.log("safety stop after", safetyCounter, "passes");
    break;
  }
  console.log("visited:", queueItem);
  if (queueItem < 3) {
    growingQueue.push(queueItem + 10);
  }
}
console.log("queue grew to length:", growingQueue.length);

const colorList = ["red", "green", "blue", "pink"];
for (const colorName of colorList) {
  console.log("checking:", colorName);
  if (colorName === "green") {
    colorList.splice(colorList.indexOf(colorName), 1);
  }
}
console.log("after splice:", colorList.join(", "));

const safeColorList = ["red", "green", "blue", "pink"].filter(
  (colorName) => colorName !== "green"
);
console.log("safe way:", safeColorList.join(", "));

// ---- OUTPUT ----
// visited: 1
// visited: 2
// visited: 3
// visited: 11
// visited: 12
// queue grew to length: 5
// checking: red
// checking: green
// checking: pink
// after splice: red, blue, pink
// safe way: red, blue, pink

// ---- ANSWER ----
// Editing the array during for...of makes it revisit or skip elements because
// the iterator tracks live indexes; build a new array with filter or map.

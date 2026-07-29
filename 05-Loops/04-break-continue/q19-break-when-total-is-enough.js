/* =============================================================
   05-Loops / 04-break-continue / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you stop adding numbers once the running total is enough?

// ---- EXPLANATION ----
// Keep the total in a variable outside the loop, add each value inside, and
// check the total right after adding. When it reaches the target, break.
// This is called short circuiting a sum: the remaining values are never even
// looked at, which matters when the list is long or each value is expensive to
// fetch. A reduce cannot do this because reduce always visits every element.
// Real-world use: filling a delivery truck until its weight limit is reached.

// ---- CODE ----
const parcelWeightList = [12, 30, 25, 40, 18, 22];
const weightLimit = 80;
let loadedWeight = 0;
let loadedCount = 0;

for (const currentWeight of parcelWeightList) {
  loadedWeight += currentWeight;
  loadedCount++;
  console.log("loaded parcel of", currentWeight, "kg, total now", loadedWeight);

  if (loadedWeight >= weightLimit) {
    console.log("weight limit reached, stopping");
    break;
  }
}

console.log("parcels loaded:", loadedCount, "final weight:", loadedWeight);

// ---- OUTPUT ----
// loaded parcel of 12 kg, total now 12
// loaded parcel of 30 kg, total now 42
// loaded parcel of 25 kg, total now 67
// loaded parcel of 40 kg, total now 107
// weight limit reached, stopping
// parcels loaded: 4 final weight: 107

// ---- ANSWER ----
// Add to the total inside the loop and break as soon as it reaches the target,
// so the rest of the list is never visited.

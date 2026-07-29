/* =============================================================
   07-Arrays / 08-practice-problems / Q16
   ============================================================= */

// ---- QUESTION ----
// Compute the moving average of an array over a window of size n: each output is
// the average of n consecutive values. For [1, 2, 3, 4, 5] with n = 3 the answer
// is [2, 3, 4]. How many results should there be?

// ---- EXPLANATION ----
// A window of size n can start at index 0 and must still have n values left, so
// the last valid start is length - n. That gives exactly (length - n + 1) results.
// For each start, slice out the window and average it.
// Edge case: when n is bigger than the array there is no complete window at all,
// so the correct answer is an empty array - not a partial average, which would
// silently mix window sizes and make the numbers incomparable.
// Also reject n < 1, because dividing by zero gives NaN or Infinity.
// This is the smoothing step behind stock charts and sensor readings: it trades
// responsiveness for less noise, and the bigger the window the smoother and laggier.

// ---- CODE ----
function movingAverage(numberList, windowSize) {
  if (!Number.isInteger(windowSize) || windowSize < 1 || windowSize > numberList.length) {
    return [];
  }

  const averages = [];
  for (let startIndex = 0; startIndex + windowSize <= numberList.length; startIndex++) {
    const currentWindow = numberList.slice(startIndex, startIndex + windowSize);
    const windowSum = currentWindow.reduce(function (runningSum, currentNumber) {
      return runningSum + currentNumber;
    }, 0);
    averages.push(windowSum / windowSize);
  }
  return averages;
}

const readings = [1, 2, 3, 4, 5];
console.log("Step 1 - readings ->", readings);
console.log("Step 2 - window 3 ->", movingAverage(readings, 3));
console.log("Step 3 - result count is length - n + 1 ->", readings.length - 3 + 1);

console.log("Step 4 - window 2 ->", movingAverage(readings, 2));
console.log("Step 5 - window 1 is the original list ->", movingAverage(readings, 1));
console.log("Step 6 - window equal to the length is one overall average ->", movingAverage(readings, 5));

console.log("Step 7 - window larger than the array ->", movingAverage(readings, 9));
console.log("Step 8 - invalid window 0 ->", movingAverage(readings, 0));
console.log("Step 9 - empty input ->", movingAverage([], 3));

// Smoothing a noisy series - the spike gets flattened:
const noisyTemperatures = [20, 21, 40, 22, 21, 20];
console.log("Step 10 - noisy temperatures ->", noisyTemperatures);
console.log("Step 11 - smoothed with window 3 ->", movingAverage(noisyTemperatures, 3).map(function (currentAverage) {
  return Number(currentAverage.toFixed(2));
}));

// ---- OUTPUT ----
// Step 1 - readings -> [ 1, 2, 3, 4, 5 ]
// Step 2 - window 3 -> [ 2, 3, 4 ]
// Step 3 - result count is length - n + 1 -> 3
// Step 4 - window 2 -> [ 1.5, 2.5, 3.5, 4.5 ]
// Step 5 - window 1 is the original list -> [ 1, 2, 3, 4, 5 ]
// Step 6 - window equal to the length is one overall average -> [ 3 ]
// Step 7 - window larger than the array -> []
// Step 8 - invalid window 0 -> []
// Step 9 - empty input -> []
// Step 10 - noisy temperatures -> [ 20, 21, 40, 22, 21, 20 ]
// Step 11 - smoothed with window 3 -> [ 27, 27.67, 27.67, 21 ]

// ---- ANSWER ----
// Slide a start index while startIndex + n <= length, average each slice, and get
// (length - n + 1) results; return [] when n does not fit at all.

/* =============================================================
   03-Operators / 01-arithmetic / Q05
   ============================================================= */

// ---- QUESTION ----
// How is % used to make a counter wrap around instead of growing forever?

// ---- EXPLANATION ----
// Taking a growing counter modulo N keeps it cycling through 0..N-1 forever.
// This is how carousels, round-robin schedulers, clock faces and ring buffers
// avoid unbounded numbers and out-of-range indexes.
// The trap: a 12-hour clock needs 1..12, not 0..11, so you subtract one before
// the modulo and add it back afterwards.

// ---- CODE ----
const carouselSlides = ["home", "about", "pricing", "contact"];

let slideCounter = 0;
for (let stepNumber = 0; stepNumber < 7; stepNumber += 1) {
  const slideIndex = slideCounter % carouselSlides.length;
  console.log("step", stepNumber, "-> slide index", slideIndex, "->", carouselSlides[slideIndex]);
  slideCounter += 1;
}

// 24-hour to 12-hour clock: naive version prints 0 instead of 12 at noon.
for (const hourOfDay of [0, 11, 12, 13, 23]) {
  const naiveHour = hourOfDay % 12;
  const correctHour = ((hourOfDay + 11) % 12) + 1;
  console.log("hour", String(hourOfDay).padStart(2), "-> naive:", String(naiveHour).padStart(2), "| correct:", correctHour);
}

// ---- OUTPUT ----
// step 0 -> slide index 0 -> home
// step 1 -> slide index 1 -> about
// step 2 -> slide index 2 -> pricing
// step 3 -> slide index 3 -> contact
// step 4 -> slide index 0 -> home
// step 5 -> slide index 1 -> about
// step 6 -> slide index 2 -> pricing
// hour  0 -> naive:  0 | correct: 12
// hour 11 -> naive: 11 | correct: 11
// hour 12 -> naive:  0 | correct: 12
// hour 13 -> naive:  1 | correct: 1
// hour 23 -> naive: 11 | correct: 11

// ---- ANSWER ----
// counter % length keeps an index inside an array forever; shift by one when the
// range must start at 1 instead of 0.

/* =============================================================
   08-Strings / 04-transform-methods / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you format hours, minutes and seconds as a clean HH:MM:SS clock
// string using padStart()?

// ---- EXPLANATION ----
// Clock parts are single digits half the time, so 9:5:3 must become 09:05:03.
// padStart(2, "0") on each part gives every field the same width.
// This is the cheapest possible time formatter — no library needed.
// Trap: pad each PART separately. Padding the joined string only fixes the
// left-most field and leaves the rest crooked.

// ---- CODE ----
function formatClock(hourValue, minuteValue, secondValue) {
  const paddedHour = String(hourValue).padStart(2, "0");
  const paddedMinute = String(minuteValue).padStart(2, "0");
  const paddedSecond = String(secondValue).padStart(2, "0");
  return paddedHour + ":" + paddedMinute + ":" + paddedSecond;
}

console.log("early morning ->", formatClock(9, 5, 3));
console.log("midnight      ->", formatClock(0, 0, 0));
console.log("late evening  ->", formatClock(23, 45, 9));

const joinedRaw = 9 + ":" + 5 + ":" + 3;
console.log("padding the joined string ->", joinedRaw.padStart(8, "0"));

// ---- OUTPUT ----
// early morning -> 09:05:03
// midnight      -> 00:00:00
// late evening  -> 23:45:09
// padding the joined string -> 0009:5:3

// ---- ANSWER ----
// padStart(2, "0") on each time part produces HH:MM:SS.
// Pad the individual pieces, never the already joined string.

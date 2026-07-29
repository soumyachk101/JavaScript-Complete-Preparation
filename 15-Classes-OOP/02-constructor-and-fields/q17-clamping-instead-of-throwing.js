/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q17
   ============================================================= */

// ---- QUESTION ----
// When should the constructor correct a bad value instead of throwing?

// ---- EXPLANATION ----
// Throwing is right when the caller made a real mistake, but for a value with a
// natural range, clamping into that range is often friendlier.
// A volume of 130 is not a program bug, it just means "as loud as possible".
// The trap is clamping silently in cases where the caller genuinely needed to know
// -> then a thrown error would have been safer.

// ---- CODE ----
class VolumeControl {
  constructor(requestedLevel = 50) {
    const numericLevel = Number(requestedLevel);
    const safeLevel = Number.isFinite(numericLevel) ? numericLevel : 50;
    this.level = Math.min(100, Math.max(0, Math.round(safeLevel)));
    this.wasClamped = this.level !== safeLevel;
  }
}

const normalVolume = new VolumeControl(35);
const tooLoudVolume = new VolumeControl(130);
const negativeVolume = new VolumeControl(-20);
const nonsenseVolume = new VolumeControl("loud please");

console.log("normal:", normalVolume.level, "clamped?", normalVolume.wasClamped);
console.log("too loud:", tooLoudVolume.level, "clamped?", tooLoudVolume.wasClamped);
console.log("negative:", negativeVolume.level, "clamped?", negativeVolume.wasClamped);
console.log("nonsense falls back:", nonsenseVolume.level);

// ---- OUTPUT ----
// normal: 35 clamped? false
// too loud: 100 clamped? true
// negative: 0 clamped? true
// nonsense falls back: 50

// ---- ANSWER ----
// Clamping keeps the object usable for values with a natural range, while
// throwing stays the right answer for genuine caller mistakes.

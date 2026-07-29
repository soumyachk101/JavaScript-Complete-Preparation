/* =============================================================
   08-Strings / 06-regex-basics / Q23
   ============================================================= */

// ---- QUESTION ----
// What does a practical email and phone check look like, and why is a "perfect" email regex a myth?

// ---- EXPLANATION ----
// The real email grammar (RFC 5322) allows quoted strings, comments and nested
// forms, so a fully correct regex runs to thousands of characters and still
// cannot tell you whether the mailbox exists.
// The practical rule is: use a simple shape check to catch typos, then confirm
// ownership by sending a verification mail.
// A useful shape check is "some non-space text, an @, a dot-containing domain",
// anchored with ^ and $ so it validates the WHOLE string.
// Trap: without anchors, test() only asks whether the pattern appears
// somewhere, so "hello a@b.com junk" would pass.

// ---- CODE ----
const simpleEmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const emailSamples = ["riya@example.com", "no-at-sign.com", "two@@example.com", "spaced @mail.com", "a@b.co"];

for (const emailSample of emailSamples) {
  console.log("email", emailSample.padEnd(18), "->", simpleEmailPattern.test(emailSample));
}

const unanchoredEmailPattern = /[^\s@]+@[^\s@]+\.[^\s@]{2,}/;
console.log("unanchored on junk ->", unanchoredEmailPattern.test("hello riya@example.com junk"));
console.log("anchored  on junk  ->", simpleEmailPattern.test("hello riya@example.com junk"));

const phonePattern = /^\+?\d{1,3}[-\s]?\d{6,12}$/;
const phoneSamples = ["+8801712345678", "01712345678", "017-1234567", "12345", "call me"];

for (const phoneSample of phoneSamples) {
  console.log("phone", phoneSample.padEnd(15), "->", phonePattern.test(phoneSample));
}

const normalizedPhone = "+880 171-234-5678".replace(/[^\d+]/g, "");
console.log("normalize then test ->", normalizedPhone, phonePattern.test(normalizedPhone));

// ---- OUTPUT ----
// email riya@example.com   -> true
// email no-at-sign.com     -> false
// email two@@example.com   -> false
// email spaced @mail.com   -> false
// email a@b.co             -> true
// unanchored on junk -> true
// anchored  on junk  -> false
// phone +8801712345678  -> true
// phone 01712345678     -> true
// phone 017-1234567     -> true
// phone 12345           -> false
// phone call me         -> false
// normalize then test -> +8801712345678 true

// ---- ANSWER ----
// Use a short anchored shape check for emails and phones, and confirm real addresses by sending a verification message.

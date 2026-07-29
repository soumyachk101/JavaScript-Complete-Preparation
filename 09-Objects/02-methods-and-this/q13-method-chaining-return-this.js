/* =============================================================
   09-Objects / 02-methods-and-this / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you build method chaining like obj.a().b().c()?

// ---- BEKKHA (Bangla) ----
// Chaining-er ekta-i shorto: prottek method sesh-e `return this;` korte hobe.
// Karon a() call-er result-er upor .b() cholbe - result object na hole crash.
// this return korle result abar sei object-i hoy, tai chain chalu thake.
// jQuery ar builder pattern puro ei trick-er upor dara.

// ---- CODE ----
const textBuilder = {
  contentValue: "",
  addWord(newWord) {
    this.contentValue += newWord + " ";
    return this;
  },
  makeUpperCase() {
    this.contentValue = this.contentValue.toUpperCase();
    return this;
  },
  trimEnds() {
    this.contentValue = this.contentValue.trim();
    return this;
  },
};

const finalText = textBuilder.addWord("javascript").addWord("objects").makeUpperCase().trimEnds();
console.log("result =", finalText.contentValue);
console.log("chain-er sesh-e ek-i object ->", finalText === textBuilder);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Prottek method `return this` korle chaining kaj kore.

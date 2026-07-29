/* =============================================================
   09-Objects / 02-methods-and-this / Q07
   ============================================================= */

// ---- QUESTION ----
// Why is an arrow function *inside* a normal method actually a good thing?

// ---- BEKKHA (Bangla) ----
// Ekhane ulta hisheb. Normal method-er bhitore this thik ache (object).
// Sei method-er bhitor arrow likhle arrow bairer this dhar kore - mane object-i pay.
// Tai map/filter/forEach callback-e arrow use korle this hariye jay na.
// Purono din-e log-ra `const self = this` likhto, ekhon arrow-i kaj sare.

// ---- CODE ----
const quizPaper = {
  subjectName: "Physics",
  questionList: ["Q1", "Q2", "Q3"],
  listAll() {
    return this.questionList.map((currentQuestion) => {
      return this.subjectName + " -> " + currentQuestion;
    });
  },
};

console.log(quizPaper.listAll());

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Method-er bhitor arrow bairer this (object) dhar kore, tai callback-e safe.

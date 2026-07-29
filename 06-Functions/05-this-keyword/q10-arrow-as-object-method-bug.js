/* =============================================================
   06-Functions / 05-this-keyword / Q10
   ============================================================= */

// ---- QUESTION ----
// Why should you not use an arrow function as an object method that needs `this`?

// ---- BEKKHA (Bangla) ----
// Object literal kono notun this-scope toiri kore na. Tai object-er bhitore lekha
// arrow method-er this hoy module-level this, object ta noy. Fole this.userName
// undefined ashe. Method-er jonno sobsomoy normal function ba shorthand syntax
// byabohar koro.

// ---- CODE ----
const userProfile = {
  userName: "Soumya",
  showWithArrow: () => {
    console.log("arrow method-e this.userName =", this.userName);
  },
  showWithNormal: function () {
    console.log("normal method-e this.userName =", this.userName);
  },
};

userProfile.showWithArrow();
userProfile.showWithNormal();

// ---- OUTPUT ----
// arrow method-e this.userName = undefined
// normal method-e this.userName = Soumya

// ---- UTTOR (short answer) ----
// Arrow method object-ke this hishebe pay na, tai method-e normal function-i thik.

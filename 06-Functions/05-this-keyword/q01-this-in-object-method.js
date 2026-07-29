/* =============================================================
   06-Functions / 05-this-keyword / Q01
   ============================================================= */

// ---- QUESTION ----
// What does `this` refer to when a function is called as a method of an object?

// ---- BEKKHA (Bangla) ----
// `this` ta function kothay LEKHA hoyeche tar upor depend kore na, kothay theke
// CALL hoyeche tar upor depend kore. Dot-er bam dike je object thake, seta-i
// hoy `this`. Tai userProfile.showName() call korle this === userProfile.
// Beginner-ra bhabe this manei "nijer object", kintu call-site badle this-o bodlay.

// ---- CODE ----
const userProfile = {
  userName: "Soumya",
  showName: function () {
    console.log("this.userName =", this.userName);
    console.log("this === userProfile ->", this === userProfile);
  },
};

userProfile.showName();

// ---- OUTPUT ----
// this.userName = Soumya
// this === userProfile -> true

// ---- UTTOR (short answer) ----
// Method hishebe call korle dot-er bam dikher object-i hoy `this`.

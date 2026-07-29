/* =============================================================
   09-Objects / 02-methods-and-this / Q06
   ============================================================= */

// ---- QUESTION ----
// Why does an arrow function used as an object method fail to see the object's data?

// ---- BEKKHA (Bangla) ----
// Arrow function-er nijer this NEI. Se bairer scope theke this dhar kore.
// Object literal kono notun this scope banay na, tai arrow method-er this hoy
// module/global this - object ta noy. Fole this.name undefined ashe.
// Rule: object-er method hisebe kokhono arrow function likhbe na.

// ---- CODE ----
const musicPlayer = {
  trackName: "Ekla Cholo",
  normalMethod() {
    return "Normal: " + this.trackName;
  },
  arrowMethod: () => {
    return "Arrow: " + (this === undefined ? "this undefined" : this.trackName);
  },
};

console.log(musicPlayer.normalMethod());
console.log(musicPlayer.arrowMethod());
console.log("arrow-er this object noy ->", musicPlayer.trackName !== undefined);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Arrow-er nijer this nei, tai object method hisebe arrow likhle data pabe na.

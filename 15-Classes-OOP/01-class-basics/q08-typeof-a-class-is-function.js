/* =============================================================
   15-Classes-OOP / 01-class-basics / Q08
   ============================================================= */

// ---- QUESTION ----
// What does `typeof` report for a class, and what does that tell you about what a
// class really is?

// ---- EXPLANATION ----
// `typeof SomeClass` returns "function" because a class is a special function
// object under the hood.
// The class is an instance of Function, it has a `prototype` object, and that
// prototype's `constructor` points straight back to the class.
// `class` is nicer syntax on top of the older constructor-function pattern.
// The trap is expecting "class" or "object" from `typeof` -> that value does not exist.

// ---- CODE ----
class MusicPlaylist {
  constructor(playlistName) {
    this.playlistName = playlistName;
  }
}

const roadTripPlaylist = new MusicPlaylist("Road Trip");

console.log("typeof the class:", typeof MusicPlaylist);
console.log("typeof an instance:", typeof roadTripPlaylist);
console.log("the class is a Function:", MusicPlaylist instanceof Function);
console.log("the class owns a prototype object:", typeof MusicPlaylist.prototype);
console.log("prototype.constructor points back:", MusicPlaylist.prototype.constructor === MusicPlaylist);
console.log("the instance constructor is the class:", roadTripPlaylist.constructor === MusicPlaylist);

// ---- OUTPUT ----
// typeof the class: function
// typeof an instance: object
// the class is a Function: true
// the class owns a prototype object: object
// prototype.constructor points back: true
// the instance constructor is the class: true

// ---- ANSWER ----
// `typeof` a class is "function" because a class is a specialised function object
// carrying a prototype that links back to itself.

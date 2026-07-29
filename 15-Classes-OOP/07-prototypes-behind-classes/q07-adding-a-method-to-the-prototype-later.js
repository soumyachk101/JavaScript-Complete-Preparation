/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q07
   ============================================================= */

// ---- QUESTION ----
// What happens to objects that already exist if you add a method to their prototype afterwards?

// ---- EXPLANATION ----
// They gain the method immediately. Lookup happens at call time, not at creation
// time, so the instance simply finds the new property on its prototype.
// This works because the instance holds a live link to the prototype object, not a
// snapshot of it.
// The same is true for deleting a prototype method -> instances lose it at once.
// The trap is relying on this in real code; a prototype edited far away from the
// class makes behaviour very hard to trace.

// ---- CODE ----
class Playlist {
  constructor(title) {
    this.title = title;
  }
}

const morningPlaylist = new Playlist("Morning Mix");
console.log("before adding, type of summarise:", typeof morningPlaylist.summarise);

Playlist.prototype.summarise = function () {
  return "playlist: " + this.title;
};

console.log("after adding, old instance can call it:", morningPlaylist.summarise());

const eveningPlaylist = new Playlist("Evening Mix");
console.log("new instance too:", eveningPlaylist.summarise());

delete Playlist.prototype.summarise;
console.log("after delete, type of summarise:", typeof morningPlaylist.summarise);

// ---- OUTPUT ----

// ---- ANSWER ----
// Prototype changes are seen instantly by every existing instance because lookup
// follows a live link each time you access the property.

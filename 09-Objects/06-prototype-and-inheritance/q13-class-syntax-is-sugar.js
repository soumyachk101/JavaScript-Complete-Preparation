/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q13
   ============================================================= */

// ---- QUESTION ----
// Is class syntax a new object model, or sugar over prototypes?

// ---- EXPLANATION ----
// A class creates a function whose .prototype object holds the methods, exactly like
// a constructor function with methods attached by hand.
// typeof MyClass is still "function", and instances still link to MyClass.prototype.
// The differences are behavioural rules, not a new model: class bodies are strict,
// methods are non-enumerable, and calling a class without `new` throws.
// Common trap: expecting Object.keys on the prototype to list the methods — class
// methods are non-enumerable, so use Object.getOwnPropertyNames instead.

// ---- CODE ----
class PlaylistTrack {
  constructor(trackTitle) {
    this.trackTitle = trackTitle;
  }
  describe() {
    return "track: " + this.trackTitle;
  }
}

function PlaylistTrackOldStyle(trackTitle) {
  this.trackTitle = trackTitle;
}
PlaylistTrackOldStyle.prototype.describe = function () {
  return "track: " + this.trackTitle;
};

console.log("typeof a class:", typeof PlaylistTrack);
console.log("class prototype own names:", Object.getOwnPropertyNames(PlaylistTrack.prototype));
console.log("function prototype own names:", Object.getOwnPropertyNames(PlaylistTrackOldStyle.prototype));
console.log("class methods are enumerable:", Object.keys(PlaylistTrack.prototype).length > 0);
console.log("old style methods are enumerable:", Object.keys(PlaylistTrackOldStyle.prototype).length > 0);
console.log("class instance describe:", new PlaylistTrack("sunrise").describe());
console.log("old style instance describe:", new PlaylistTrackOldStyle("sunrise").describe());

// ---- OUTPUT ----
// typeof a class: function
// class prototype own names: [ 'constructor', 'describe' ]
// function prototype own names: [ 'constructor', 'describe' ]
// class methods are enumerable: false
// old style methods are enumerable: true
// class instance describe: track: sunrise
// old style instance describe: track: sunrise

// ---- ANSWER ----
// class is sugar over the same prototype machinery — a function plus methods on its
// .prototype — with stricter rules and non-enumerable methods.

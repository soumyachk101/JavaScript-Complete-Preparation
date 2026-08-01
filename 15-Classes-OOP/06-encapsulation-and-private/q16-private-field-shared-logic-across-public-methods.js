/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q16
   ============================================================= */

// ---- QUESTION ----
// How does one private field let several public methods share state without
// exposing it directly?

// ---- EXPLANATION ----
// A single #items array can back addItem, removeItem, and count all at once
// -> each public method reads or changes the same hidden array, so they stay
// in sync automatically.
// Outside code never sees the array itself, only the results these methods
// choose to return, so the internal storage shape could later change (say, to
// a Map) without breaking any external code.
// This is the core benefit of encapsulation: several methods coordinate
// through shared private state instead of the caller having to manage that
// state manually.

// ---- CODE ----
class Playlist {
  #tracks = [];

  addTrack(title) {
    this.#tracks.push(title);
    return this.#tracks.length;
  }

  removeTrack(title) {
    const index = this.#tracks.indexOf(title);
    if (index === -1) return false;
    this.#tracks.splice(index, 1);
    return true;
  }

  get trackCount() {
    return this.#tracks.length;
  }

  listTracks() {
    return [...this.#tracks];
  }
}

const playlist = new Playlist();
playlist.addTrack("Song A");
playlist.addTrack("Song B");
console.log("track count after adding two:", playlist.trackCount);

playlist.removeTrack("Song A");
console.log("tracks after removing one:", playlist.listTracks());
console.log("trackCount and listTracks() stay in sync:", playlist.trackCount);

// ---- OUTPUT ----
// track count after adding two: 2
// tracks after removing one: [ 'Song B' ]
// trackCount and listTracks() stay in sync: 1

// ---- ANSWER ----
// A single private field backs several public methods, letting them share
// consistent state without ever exposing the storage itself.

/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q15
   ============================================================= */

// ---- QUESTION ----
// Can the constructor call a method of the same class?

// ---- EXPLANATION ----
// Yes. By the time the constructor body runs, the instance is already linked to
// the prototype, so every method is available through this.
// This keeps a long constructor short by moving the setup steps into named
// methods.
// The trap is calling a method that reads a field assigned later in the
// constructor -> the method then sees undefined.

// ---- CODE ----
class PlaylistBuilder {
  constructor(playlistTitle, trackNames) {
    this.playlistTitle = playlistTitle;
    this.trackNames = trackNames;
    this.summaryLine = this.buildSummary();
    this.tooEarlyLine = this.buildOwnerLine();
    this.ownerName = "Soumya";
  }

  buildSummary() {
    return `${this.playlistTitle} has ${this.trackNames.length} tracks`;
  }

  buildOwnerLine() {
    return `owner: ${this.ownerName}`;
  }
}

const morningPlaylist = new PlaylistBuilder("Morning Mix", ["Track A", "Track B", "Track C"]);
console.log("summary:", morningPlaylist.summaryLine);
console.log("called too early:", morningPlaylist.tooEarlyLine);
console.log("owner is set by the end:", morningPlaylist.ownerName);

// ---- OUTPUT ----
// summary: Morning Mix has 3 tracks
// called too early: owner: undefined
// owner is set by the end: Soumya

// ---- ANSWER ----
// Methods are usable inside the constructor, but only fields assigned before the
// call are visible to them.

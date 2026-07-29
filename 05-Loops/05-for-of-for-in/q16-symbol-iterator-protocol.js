/* =============================================================
   05-Loops / 05-for-of-for-in / Q16
   ============================================================= */

// ---- QUESTION ----
// What actually makes a value usable with for...of?

// ---- EXPLANATION ----
// for...of works on anything that follows the iterable protocol: the value
// must have a method stored under the special key Symbol.iterator.
// That method returns an iterator - an object with a next() method that
// returns { value, done } on every call, with done true when it is finished.
// Arrays, strings, Map and Set already ship this method; a plain object does
// not, which is why looping a plain object throws until you add one yourself.

// ---- CODE ----
const plainSchedule = { monday: "gym", tuesday: "rest" };
try {
  for (const entry of plainSchedule) {
    console.log(entry);
  }
} catch (loopError) {
  console.log("plain object failed:", loopError.message);
}

const teamRoster = {
  memberNames: ["Ana", "Bruno", "Chandra"],
  [Symbol.iterator]() {
    let currentIndex = 0;
    const nameList = this.memberNames;
    return {
      next() {
        if (currentIndex < nameList.length) {
          const nextName = nameList[currentIndex];
          currentIndex = currentIndex + 1;
          return { value: nextName, done: false };
        }
        return { value: undefined, done: true };
      }
    };
  }
};

for (const memberName of teamRoster) {
  console.log("member:", memberName);
}

console.log("spread works too:", [...teamRoster].join(" | "));

// ---- OUTPUT ----
// plain object failed: plainSchedule is not iterable
// member: Ana
// member: Bruno
// member: Chandra
// spread works too: Ana | Bruno | Chandra

// ---- ANSWER ----
// A value is iterable when it has a Symbol.iterator method returning an object
// with next(); for...of and the spread operator both rely on that protocol.

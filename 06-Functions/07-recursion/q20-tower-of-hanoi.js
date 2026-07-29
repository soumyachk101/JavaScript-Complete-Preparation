/* =============================================================
   06-Functions / 07-recursion / Q20
   ============================================================= */

// ---- QUESTION ----
// How does recursion solve the Tower of Hanoi puzzle, and how many moves does it take?

// ---- EXPLANATION ----
// To move n disks from source to target, first move the top n-1 disks out of the way to the spare peg.
// Then move the single biggest disk to the target, and finally move those n-1 disks on top of it.
// The base case is 0 disks, which needs no moves at all.
// WHY: the whole puzzle collapses into three lines once you trust the recursive call to do its job.
// Common trap: trying to trace every move by hand - the move count is 2^n - 1, so it doubles each disk.

// ---- CODE ----
function solveHanoi(diskCount, sourcePeg, targetPeg, sparePeg, moveLog) {
  if (diskCount === 0) {
    return moveLog;
  }
  solveHanoi(diskCount - 1, sourcePeg, sparePeg, targetPeg, moveLog);
  moveLog.push("move disk " + diskCount + ": " + sourcePeg + " -> " + targetPeg);
  solveHanoi(diskCount - 1, sparePeg, targetPeg, sourcePeg, moveLog);
  return moveLog;
}

const movesForThreeDisks = solveHanoi(3, "A", "C", "B", []);
for (const singleMove of movesForThreeDisks) {
  console.log(singleMove);
}
console.log("moves used for 3 disks ->", movesForThreeDisks.length);

for (const diskCount of [1, 2, 3, 10, 20]) {
  const actualMoves = solveHanoi(diskCount, "A", "C", "B", []).length;
  console.log(diskCount + " disks -> " + actualMoves + " moves, formula 2^n - 1 gives " + (Math.pow(2, diskCount) - 1));
}

// ---- OUTPUT ----
// move disk 1: A -> C
// move disk 2: A -> B
// move disk 1: C -> B
// move disk 3: A -> C
// move disk 1: B -> A
// move disk 2: B -> C
// move disk 1: A -> C
// moves used for 3 disks -> 7
// 1 disks -> 1 moves, formula 2^n - 1 gives 1
// 2 disks -> 3 moves, formula 2^n - 1 gives 3
// 3 disks -> 7 moves, formula 2^n - 1 gives 7
// 10 disks -> 1023 moves, formula 2^n - 1 gives 1023
// 20 disks -> 1048575 moves, formula 2^n - 1 gives 1048575

// ---- ANSWER ----
// Move n-1 disks to the spare peg, move the biggest disk to the target, then move the n-1 disks back on top.
// The total number of moves is always 2^n - 1.

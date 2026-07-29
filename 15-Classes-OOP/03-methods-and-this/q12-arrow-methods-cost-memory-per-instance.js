/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q12
   ============================================================= */

// ---- QUESTION ----
// What does an arrow method cost compared with a prototype method?

// ---- EXPLANATION ----
// A prototype method exists once for the whole class, while an arrow field is a
// brand new function object for every instance.
// With a handful of objects nobody notices, but with thousands the extra functions
// are real memory.
// The trap is making every method an arrow "to be safe" -> use arrows only for the
// few methods that are actually passed around as callbacks.

// ---- CODE ----
class Particle {
  constructor(positionX) {
    this.positionX = positionX;
  }

  moveShared(stepSize) {
    this.positionX += stepSize;
    return this.positionX;
  }

  moveArrow = (stepSize) => {
    this.positionX += stepSize;
    return this.positionX;
  };
}

const firstParticle = new Particle(0);
const secondParticle = new Particle(0);

console.log("prototype methods are the same function:", firstParticle.moveShared === secondParticle.moveShared);
console.log("arrow fields are different functions:", firstParticle.moveArrow === secondParticle.moveArrow);

const particleList = [];
for (let index = 0; index < 1000; index++) {
  particleList.push(new Particle(index));
}
const distinctArrowFunctions = new Set(particleList.map((particle) => particle.moveArrow));
const distinctSharedMethods = new Set(particleList.map((particle) => particle.moveShared));
console.log("arrow functions created for 1000 particles:", distinctArrowFunctions.size);
console.log("shared methods for the same 1000 particles:", distinctSharedMethods.size);

// ---- OUTPUT ----
// prototype methods are the same function: true
// arrow fields are different functions: false
// arrow functions created for 1000 particles: 1000
// shared methods for the same 1000 particles: 1

// ---- ANSWER ----
// Arrow class fields are created once per instance while prototype methods exist
// once per class, so arrows should be reserved for callbacks.

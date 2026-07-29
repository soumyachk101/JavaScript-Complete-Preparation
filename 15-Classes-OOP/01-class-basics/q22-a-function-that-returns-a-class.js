/* =============================================================
   15-Classes-OOP / 01-class-basics / Q22
   ============================================================= */

// ---- QUESTION ----
// What do you get when a function creates and returns a class expression each time
// it is called?

// ---- EXPLANATION ----
// Because a class expression is just a value, a function can build one and return it.
// Every call evaluates the `class` expression again, producing a brand new class
// with its own prototype object.
// Two classes from two calls are therefore different, even with identical bodies,
// so an instance of one fails `instanceof` against the other.
// The trap is assuming "same code" means "same class" -> identity comes from the
// evaluation, not from the source text.

// ---- CODE ----
function createLabelledBadgeClass(badgeCategory) {
  return class Badge {
    constructor(ownerName) {
      this.ownerName = ownerName;
      this.badgeCategory = badgeCategory;
    }
  };
}

const StaffBadge = createLabelledBadgeClass("staff");
const VisitorBadge = createLabelledBadgeClass("visitor");
const SecondStaffBadge = createLabelledBadgeClass("staff");

const staffBadgeInstance = new StaffBadge("Ananya");
const visitorBadgeInstance = new VisitorBadge("Rahul");

console.log("staff badge:", staffBadgeInstance.ownerName, staffBadgeInstance.badgeCategory);
console.log("visitor badge:", visitorBadgeInstance.ownerName, visitorBadgeInstance.badgeCategory);
console.log("two calls give two different classes:", StaffBadge === SecondStaffBadge);
console.log("instance matches its own class:", staffBadgeInstance instanceof StaffBadge);
console.log("but not the twin class:", staffBadgeInstance instanceof SecondStaffBadge);
console.log("both still report the same inner name:", StaffBadge.name, SecondStaffBadge.name);

// ---- OUTPUT ----
// staff badge: Ananya staff
// visitor badge: Rahul visitor
// two calls give two different classes: false
// instance matches its own class: true
// but not the twin class: false
// both still report the same inner name: Badge Badge

// ---- ANSWER ----
// Each call re-evaluates the class expression and returns a distinct class, so
// identically written classes are still not the same class.

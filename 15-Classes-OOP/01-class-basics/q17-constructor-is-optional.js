/* =============================================================
   15-Classes-OOP / 01-class-basics / Q17
   ============================================================= */

// ---- QUESTION ----
// What happens when a class has no constructor at all?

// ---- EXPLANATION ----
// If you omit the constructor, JavaScript supplies an empty default one.
// `new` still works, but the resulting instance starts with no own properties.
// Any arguments you pass are accepted and then thrown away, because no code reads them.
// The instance still gets the class methods through its prototype.
// The trap is passing arguments to a class that never declared a constructor and
// wondering why the data disappeared.

// ---- CODE ----
class EmptyToolbox {
  listTools() {
    return Object.keys(this);
  }
}

const firstToolbox = new EmptyToolbox("hammer", "wrench");
console.log("own properties right after new:", firstToolbox.listTools());
console.log("the arguments were ignored:", Object.keys(firstToolbox).length);
console.log("methods still work:", typeof firstToolbox.listTools);
console.log("it is still an instance:", firstToolbox instanceof EmptyToolbox);

firstToolbox.toolCount = 2;
console.log("properties can be added later:", firstToolbox.listTools());

// ---- OUTPUT ----
// own properties right after new: []
// the arguments were ignored: 0
// methods still work: function
// it is still an instance: true
// properties can be added later: [ 'toolCount' ]

// ---- ANSWER ----
// A class without a constructor gets an empty default one, so `new` works but any
// arguments you pass are simply discarded.

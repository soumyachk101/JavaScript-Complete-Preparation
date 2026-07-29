/* =============================================================
   15-Classes-OOP / 01-class-basics / Q18
   ============================================================= */

// ---- QUESTION ----
// Where do class methods actually live: on each instance or somewhere shared?

// ---- EXPLANATION ----
// Methods written in the class body are stored once on ClassName.prototype.
// Every instance reaches them through its prototype link, so a thousand instances
// still share one copy of each method in memory.
// That is why `Object.keys(instance)` lists the constructor data but never the methods.
// The trap is expecting a method to show up in the instance's own keys or in a
// `JSON.stringify` result -> only own properties appear there.

// ---- CODE ----
class ChatMessage {
  constructor(messageText) {
    this.messageText = messageText;
  }
  shout() {
    return this.messageText.toUpperCase();
  }
}

const morningMessage = new ChatMessage("good morning");
const eveningMessage = new ChatMessage("good evening");

console.log("own keys of an instance:", Object.keys(morningMessage));
console.log("instance owns the method?", Object.hasOwn(morningMessage, "shout"));
console.log("prototype owns the method?", Object.hasOwn(ChatMessage.prototype, "shout"));
console.log("both instances share one function:", morningMessage.shout === eveningMessage.shout);
console.log("calling it still uses each instance's data:", morningMessage.shout(), "/", eveningMessage.shout());
console.log("methods are absent from JSON:", JSON.stringify(morningMessage));

// ---- OUTPUT ----
// own keys of an instance: [ 'messageText' ]
// instance owns the method? false
// prototype owns the method? true
// both instances share one function: true
// calling it still uses each instance's data: GOOD MORNING / GOOD EVENING
// methods are absent from JSON: {"messageText":"good morning"}

// ---- ANSWER ----
// Class methods live once on the prototype and are shared by all instances, which
// is why they never appear among an instance's own keys.

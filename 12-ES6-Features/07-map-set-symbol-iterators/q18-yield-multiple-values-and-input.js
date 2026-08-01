/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q18
   ============================================================= */

// ---- QUESTION ----
// How does a generator yield a sequence of values for a for...of loop to
// consume, and how can yield also receive a value passed into next()?

// ---- EXPLANATION ----
// Because a generator object is a real iterator, for...of can drive it
// directly - each loop iteration calls .next() under the hood and stops
// when done becomes true, so you never see the raw { value, done } objects.
// Separately, yield is actually an expression, not just a statement: the
// value passed to the following .next(value) call becomes the result of
// that yield expression inside the generator, letting the caller feed data
// back in as the generator resumes.

// ---- CODE ----
function* fruitBasket() {
  yield "apple";
  yield "banana";
  yield "cherry";
}

for (const fruit of fruitBasket()) {
  console.log("fruit:", fruit);
}

function* conversationGenerator() {
  const firstReply = yield "What is your name?";
  console.log("received:", firstReply);
  const secondReply = yield "Nice to meet you, " + firstReply;
  console.log("received:", secondReply);
  return "conversation done";
}

const conversation = conversationGenerator();
console.log(conversation.next());
console.log(conversation.next("Priya"));
console.log(conversation.next("thanks"));

// ---- OUTPUT ----
// fruit: apple
// fruit: banana
// fruit: cherry
// { value: 'What is your name?', done: false }
// received: Priya
// { value: 'Nice to meet you, Priya', done: false }
// received: thanks
// { value: 'conversation done', done: true }

// ---- ANSWER ----
// for...of drives a generator's .next() calls automatically until done; the
// argument passed to .next(value) becomes the result of the yield
// expression that was paused.

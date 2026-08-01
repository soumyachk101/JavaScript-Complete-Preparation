/* =============================================================
   13-Async-Promises / 08-practice-async / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you model a producer that creates items over time and a consumer
// that waits for and processes each one, without polling in a loop?

// ---- EXPLANATION ----
// A small channel holds a queue of ready items and a queue of waiting
// consumers. If the consumer asks for an item before one exists, it gets a
// pending Promise that is stored as a "waiter". When the producer pushes an
// item, it either hands it straight to a waiting consumer's stored resolver
// or, if nobody is waiting yet, adds it to the item queue. Either side can
// run first and the handoff still works.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function createChannel() {
  const readyItems = [];
  const waitingConsumers = [];

  return {
    push(item) {
      if (waitingConsumers.length > 0) {
        const resolveWaiter = waitingConsumers.shift();
        resolveWaiter(item);
      } else {
        readyItems.push(item);
      }
    },
    next() {
      if (readyItems.length > 0) {
        return Promise.resolve(readyItems.shift());
      }
      return new Promise((resolve) => waitingConsumers.push(resolve));
    },
  };
}

async function runProducer(channel, items) {
  for (const item of items) {
    await delay(20);
    channel.push(item);
    console.log("produced:", item);
  }
}

async function runConsumer(channel, itemCount) {
  for (let taken = 0; taken < itemCount; taken += 1) {
    const item = await channel.next();
    console.log("consumed:", item);
  }
}

async function main() {
  const items = ["widget-1", "widget-2", "widget-3"];
  const channel = createChannel();

  await Promise.all([runProducer(channel, items), runConsumer(channel, items.length)]);
  console.log("producer and consumer both finished");
}

main();

// ---- OUTPUT ----
// produced: widget-1
// consumed: widget-1
// produced: widget-2
// consumed: widget-2
// produced: widget-3
// consumed: widget-3
// producer and consumer both finished

// ---- ANSWER ----
// A shared queue plus a queue of waiting resolvers lets a producer and
// consumer hand off items safely no matter which side runs first.

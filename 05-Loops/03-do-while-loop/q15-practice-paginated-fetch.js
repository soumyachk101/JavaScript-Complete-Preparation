/* =============================================================
   05-Loops / 03-do-while-loop / Q15  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Simulate a paginated data fetch: get the first page, then keep fetching
// while the response says more pages exist.

// ---- EXPLANATION ----
// Pagination is a textbook do-while case, because you cannot know whether more
// pages exist until the first page has already been fetched.
// The response itself carries the answer through a hasNextPage flag, so the
// loop condition reads that flag after each fetch.
// A real version would await an HTTP call; here a fixed table of pages stands
// in for the server so the output is identical on every run.
// A page limit is kept as a safety counter in case a server keeps claiming
// there is another page.

// ---- CODE ----
const serverPageTable = {
  1: { items: ["keyboard", "mouse"], hasNextPage: true },
  2: { items: ["monitor", "webcam"], hasNextPage: true },
  3: { items: ["headset"], hasNextPage: false }
};
const maximumPages = 10;

function fetchPage(pageNumber) {
  return serverPageTable[pageNumber] || { items: [], hasNextPage: false };
}

let pageNumber = 0;
let collectedItems = [];
let serverResponse;

do {
  pageNumber++;
  serverResponse = fetchPage(pageNumber);
  collectedItems = collectedItems.concat(serverResponse.items);
  console.log("fetched page", pageNumber, "items:", serverResponse.items.join(", "));
} while (serverResponse.hasNextPage && pageNumber < maximumPages);

console.log("pages fetched:", pageNumber);
console.log("total items collected:", collectedItems.length);
console.log("all items:", collectedItems.join(", "));

// ---- OUTPUT ----
// fetched page 1 items: keyboard, mouse
// fetched page 2 items: monitor, webcam
// fetched page 3 items: headset
// pages fetched: 3
// total items collected: 5
// all items: keyboard, mouse, monitor, webcam, headset

// ---- ANSWER ----
// do { fetch the next page; collect its items } while (response says another
// page exists and the page limit is not reached);

/* =============================================================
   07-Arrays / 08-practice-problems / Q19
   ============================================================= */

// ---- QUESTION ----
// Given an array, a 1-based page number and a page size, return that page of
// items along with the total page count. What should an out-of-range page return?

// ---- EXPLANATION ----
// Pages are 1-based for humans, arrays are 0-based for machines, so the whole
// problem is that one conversion: start = (pageNumber - 1) * pageSize, and the
// page is slice(start, start + pageSize).
// Forgetting the -1 is the classic off-by-one - page 1 would skip the first
// pageSize items entirely.
// Total pages is Math.ceil(total / pageSize), because a leftover of even one item
// still needs a whole page.
// Out-of-range: slice never throws, it just returns an empty array, so page 99 of
// a 3-page list gives [] rather than an error. Report totalPages alongside the
// items so the caller can tell "no results" from "you asked past the end".

// ---- CODE ----
function paginate(itemList, pageNumber, pageSize) {
  const totalItems = itemList.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const startIndex = (pageNumber - 1) * pageSize;

  return {
    pageNumber: pageNumber,
    pageSize: pageSize,
    totalItems: totalItems,
    totalPages: totalPages,
    items: itemList.slice(startIndex, startIndex + pageSize)
  };
}

const articles = ["a1", "a2", "a3", "a4", "a5", "a6", "a7"];
console.log("Step 1 - total articles ->", articles.length);

const firstPage = paginate(articles, 1, 3);
console.log("Step 2 - page 1 of size 3 ->", firstPage.items, "totalPages ->", firstPage.totalPages);

const secondPage = paginate(articles, 2, 3);
console.log("Step 3 - page 2 ->", secondPage.items);

const lastPage = paginate(articles, 3, 3);
console.log("Step 4 - page 3 is short, 7 items do not divide by 3 ->", lastPage.items);

const beyondEnd = paginate(articles, 99, 3);
console.log("Step 5 - page 99 is out of range ->", beyondEnd.items, "totalPages ->", beyondEnd.totalPages);

// What the off-by-one looks like if you forget the -1:
const wrongStart = 1 * 3;
console.log("Step 6 - forgetting the -1 skips the real page 1 ->", articles.slice(wrongStart, wrongStart + 3));

console.log("Step 7 - page size larger than the list ->", paginate(articles, 1, 50).items);
console.log("Step 8 - empty list ->", JSON.stringify(paginate([], 1, 3)));

// Clamping the page into range instead of returning nothing:
function paginateClamped(itemList, pageNumber, pageSize) {
  const totalPages = Math.max(1, Math.ceil(itemList.length / pageSize));
  const safePage = Math.min(Math.max(1, pageNumber), totalPages);
  return paginate(itemList, safePage, pageSize);
}
const clamped = paginateClamped(articles, 99, 3);
console.log("Step 9 - clamped page 99 falls back to page ->", clamped.pageNumber, "items ->", clamped.items);

// ---- OUTPUT ----
// Step 1 - total articles -> 7
// Step 2 - page 1 of size 3 -> [ 'a1', 'a2', 'a3' ] totalPages -> 3
// Step 3 - page 2 -> [ 'a4', 'a5', 'a6' ]
// Step 4 - page 3 is short, 7 items do not divide by 3 -> [ 'a7' ]
// Step 5 - page 99 is out of range -> [] totalPages -> 3
// Step 6 - forgetting the -1 skips the real page 1 -> [ 'a4', 'a5', 'a6' ]
// Step 7 - page size larger than the list -> [
//   'a1', 'a2',
//   'a3', 'a4',
//   'a5', 'a6',
//   'a7'
// ]
// Step 8 - empty list -> {"pageNumber":1,"pageSize":3,"totalItems":0,"totalPages":0,"items":[]}
// Step 9 - clamped page 99 falls back to page -> 3 items -> [ 'a7' ]

// ---- ANSWER ----
// items = list.slice((page - 1) * size, (page - 1) * size + size), and
// totalPages = Math.ceil(length / size). An out-of-range page slices to [].

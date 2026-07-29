/* =============================================================
   07-Arrays / 08-practice-problems / Q26
   ============================================================= */

// ---- QUESTION ----
// A category tree is an array of objects, each with a `name` and an optional
// `children` array of the same shape. Flatten it into a single list of
// { name, depth } entries, where a top-level category has depth 0.

// ---- EXPLANATION ----
// flat() cannot help here: the nesting lives inside an object property, not inside
// nested arrays, so nothing is an array to flatten. This needs real recursion.
// Visit each node, record its name with the current depth, then recurse into its
// children with depth + 1. Because we record the node before descending, the output
// comes out in pre-order - parent first, then its whole subtree - which is exactly
// the order a menu or breadcrumb list wants.
// Edge cases: `children` may be missing entirely or an empty array, so test for it
// before recursing rather than assuming it exists. An empty tree gives an empty list.
// The recursion depth equals the tree depth, which is small for real category trees,
// so there is no stack-overflow concern here.

// ---- CODE ----
const categoryTree = [
  {
    name: "Electronics",
    children: [
      {
        name: "Computers",
        children: [
          { name: "Laptops" },
          { name: "Desktops" }
        ]
      },
      { name: "Phones", children: [] }
    ]
  },
  {
    name: "Books",
    children: [
      { name: "Fiction" },
      {
        name: "Non-fiction",
        children: [
          { name: "Biography" }
        ]
      }
    ]
  },
  { name: "Groceries" }
];

function flattenTree(nodeList, depth) {
  const currentDepth = depth === undefined ? 0 : depth;
  const flatList = [];

  for (const currentNode of nodeList) {
    flatList.push({ name: currentNode.name, depth: currentDepth });
    if (Array.isArray(currentNode.children) && currentNode.children.length > 0) {
      flatList.push(...flattenTree(currentNode.children, currentDepth + 1));
    }
  }
  return flatList;
}

const flatCategories = flattenTree(categoryTree);

console.log("Step 1 - top-level categories ->", categoryTree.length);
console.log("Step 2 - flattened entries ->", flatCategories.length);

flatCategories.forEach(function (currentEntry) {
  console.log("Step 3 - " + "  ".repeat(currentEntry.depth) + currentEntry.name + " (depth " + currentEntry.depth + ")");
});

console.log("Step 4 - just the names in order ->", flatCategories.map(function (currentEntry) {
  return currentEntry.name;
}));

console.log("Step 5 - deepest level found ->", Math.max(...flatCategories.map(function (currentEntry) {
  return currentEntry.depth;
})));

const leafNames = flattenTree(categoryTree).filter(function (currentEntry) {
  return currentEntry.depth === 2;
});
console.log("Step 6 - entries at depth 2 ->", leafNames.map(function (currentEntry) {
  return currentEntry.name;
}));

console.log("Step 7 - a node with no children key still works ->", JSON.stringify(flattenTree([{ name: "Solo" }])));
console.log("Step 8 - a node with an empty children array ->", JSON.stringify(flattenTree([{ name: "Empty", children: [] }])));
console.log("Step 9 - empty tree ->", JSON.stringify(flattenTree([])));

// Building the full path instead of the depth is the same walk with one extra argument:
function flattenWithPath(nodeList, parentPath) {
  const basePath = parentPath === undefined ? "" : parentPath;
  const flatList = [];
  for (const currentNode of nodeList) {
    const fullPath = basePath === "" ? currentNode.name : basePath + " > " + currentNode.name;
    flatList.push(fullPath);
    if (Array.isArray(currentNode.children)) {
      flatList.push(...flattenWithPath(currentNode.children, fullPath));
    }
  }
  return flatList;
}
console.log("Step 10 - breadcrumb paths ->");
flattenWithPath(categoryTree).forEach(function (currentPath) {
  console.log("Step 11 - " + currentPath);
});

// ---- OUTPUT ----
// Step 1 - top-level categories -> 3
// Step 2 - flattened entries -> 10
// Step 3 - Electronics (depth 0)
// Step 3 -   Computers (depth 1)
// Step 3 -     Laptops (depth 2)
// Step 3 -     Desktops (depth 2)
// Step 3 -   Phones (depth 1)
// Step 3 - Books (depth 0)
// Step 3 -   Fiction (depth 1)
// Step 3 -   Non-fiction (depth 1)
// Step 3 -     Biography (depth 2)
// Step 3 - Groceries (depth 0)
// Step 4 - just the names in order -> [
//   'Electronics', 'Computers',
//   'Laptops',     'Desktops',
//   'Phones',      'Books',
//   'Fiction',     'Non-fiction',
//   'Biography',   'Groceries'
// ]
// Step 5 - deepest level found -> 2
// Step 6 - entries at depth 2 -> [ 'Laptops', 'Desktops', 'Biography' ]
// Step 7 - a node with no children key still works -> [{"name":"Solo","depth":0}]
// Step 8 - a node with an empty children array -> [{"name":"Empty","depth":0}]
// Step 9 - empty tree -> []
// Step 10 - breadcrumb paths ->
// Step 11 - Electronics
// Step 11 - Electronics > Computers
// Step 11 - Electronics > Computers > Laptops
// Step 11 - Electronics > Computers > Desktops
// Step 11 - Electronics > Phones
// Step 11 - Books
// Step 11 - Books > Fiction
// Step 11 - Books > Non-fiction
// Step 11 - Books > Non-fiction > Biography
// Step 11 - Groceries

// ---- ANSWER ----
// Recurse over the nodes, pushing { name, depth } before descending into
// children with depth + 1. flat() cannot do this - the nesting is in a property.

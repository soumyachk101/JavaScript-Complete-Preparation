/* =============================================================
   06-Functions / 07-recursion / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you walk a nested folder tree with recursion and print every file with its full path?

// ---- EXPLANATION ----
// A folder tree has no fixed depth, so a fixed number of nested loops can never cover it.
// Recursion handles it naturally: for each node, handle it, then call yourself on each child.
// The base case is a node with no children - a file - which simply gets printed and returns.
// WHY: this is the shape real recursion is used for at work - file systems, JSON, DOM, menus.
// Common trap: forgetting to pass the path down, so the deep files print without their parent folders.

// ---- CODE ----
const projectTree = {
  name: "project",
  children: [
    { name: "readme.md" },
    {
      name: "src",
      children: [
        { name: "index.js" },
        {
          name: "utils",
          children: [{ name: "format.js" }, { name: "validate.js" }]
        }
      ]
    },
    { name: "package.json" }
  ]
};

function listFilePaths(currentNode, parentPath) {
  const currentPath = parentPath === "" ? currentNode.name : parentPath + "/" + currentNode.name;

  if (!currentNode.children) {
    return [currentPath];
  }

  let collectedPaths = [];
  for (const childNode of currentNode.children) {
    collectedPaths = collectedPaths.concat(listFilePaths(childNode, currentPath));
  }
  return collectedPaths;
}

for (const filePath of listFilePaths(projectTree, "")) {
  console.log("file ->", filePath);
}

function countNodes(currentNode) {
  if (!currentNode.children) {
    return 1;
  }
  let total = 1;
  for (const childNode of currentNode.children) {
    total += countNodes(childNode);
  }
  return total;
}

console.log("total nodes in the tree ->", countNodes(projectTree));

// ---- OUTPUT ----
// file -> project/readme.md
// file -> project/src/index.js
// file -> project/src/utils/format.js
// file -> project/src/utils/validate.js
// file -> project/package.json
// total nodes in the tree -> 8

// ---- ANSWER ----
// Handle the current node, then recurse into each child, passing the path built so far.
// A node without children is the base case, which is what makes an unknown depth safe to walk.

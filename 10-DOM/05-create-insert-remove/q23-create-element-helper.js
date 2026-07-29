/* =============================================================
   10-DOM / 05-create-insert-remove / Q23
   ============================================================= */

// ---- QUESTION ----
// How do you write one helper that creates an element with classes, attributes,
// dataset and text?

// ---- EXPLANATION ----
// Building an element usually takes five boring lines. A small helper turns that
// into one call and keeps every render function readable.
// classList.add(...) takes several class names at once, setAttribute handles
// anything that belongs in the HTML, and dataset.name = value writes data-name.
// Keep text going through textContent so the helper stays safe with any data.
// It returns the detached element, so the caller decides where it goes.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const createElementWith = function (tagName, options) {
    const settings = options || {};
    const newElement = document.createElement(tagName);
    if (settings.classes) {
      newElement.classList.add(...settings.classes);
    }
    Object.entries(settings.attributes || {}).forEach(function ([attributeName, attributeValue]) {
      newElement.setAttribute(attributeName, attributeValue);
    });
    Object.entries(settings.data || {}).forEach(function ([dataName, dataValue]) {
      newElement.dataset[dataName] = dataValue;
    });
    if (settings.text) {
      newElement.textContent = settings.text;
    }
    return newElement;
  };

  const taskItemElement = createElementWith("li", {
    classes: ["task", "task-urgent"],
    attributes: { title: "Due today" },
    data: { taskId: 42, done: "false" },
    text: "Built by the helper"
  });

  document.getElementById("taskList").append(taskItemElement);

  console.log("classes:", taskItemElement.className);
  console.log("title attribute:", taskItemElement.getAttribute("title"));
  console.log("data-task-id:", taskItemElement.dataset.taskId);
  console.log("text:", taskItemElement.textContent);
}

// ---- OUTPUT ----
// Browser: a new highlighted task "Built by the helper" appears at the bottom of
//          the list, with a tooltip reading "Due today".
// Console: classes: task task-urgent
//          title attribute: Due today
//          data-task-id: 42
//          text: Built by the helper

// ---- ANSWER ----
// One small createElementWith helper (classes, attributes, dataset, text) removes the repetitive five-line build.

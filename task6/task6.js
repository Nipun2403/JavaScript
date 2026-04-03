// Select the DOM elements
const sortableList = document.getElementById("sortableList");
const items = sortableList.querySelectorAll(".item");

// Adding Drag Start and Drag End events to all list items
items.forEach((item) => {
  item.addEventListener("dragstart", () => {
    // Adding a slight delay to the ghost snapshot so that the dragging class is only applieed when the drag is started by user
    // item.classList.add("dragging");
    setTimeout(() => item.classList.add("dragging"), 0);
  });

  item.addEventListener("dragend", () => {
    // Remove the class when the user drops the item
    item.classList.remove("dragging");
  });
});

// Handle the drag over event on the main list container
sortableList.addEventListener("dragover", (e) => {
  // Prevent default behavior to allow dropping
  e.preventDefault();

  // Find the item being that is being dragged
  const draggingItem = document.querySelector(".dragging");

  // Determine the element immediately below the mouse cursor
  const nextSibling = getDragAfterElement(sortableList, e.clientY);

  // Insert the dragged item before the determined element
  if (nextSibling == null) {
    // If we are at the bottom, just append it
    sortableList.appendChild(draggingItem);
  } else {
    // Otherwise, insert it right before the element we are hovering over
    sortableList.insertBefore(draggingItem, nextSibling);
  }
});

// Calculate exactly where to place the item
function getDragAfterElement(container, y) {
  // Get all items EXCEPT the one currently being dragged
  const draggableElements = [
    ...container.querySelectorAll(".item:not(.dragging)"),
  ];

  // Find the element that is closest to the mouse cursor, but directly below it
  return draggableElements.reduce(
    (closest, child) => {
      // Get the box that the cureent child occupies
      const box = child.getBoundingClientRect();

      // Mouse Y position minus the center of the box
      const offset = y - box.top - box.height / 2;

      // If the offset is negative then mouse is above the center of the child
      // AND it's closer than the previously recorded closest element
      if (offset < 0 && offset > closest.offset) {
        return { offset: offset, element: child };
      } else {
        return closest;
      }
    },
    { offset: Number.NEGATIVE_INFINITY },
  ).element;
}

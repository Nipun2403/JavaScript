# Task 6 - Drag and Drop List Reordering

## Features :

- **Draggable Items:** Every list item can be picked up and moved using the native HTML5 Drag and Drop API.
- **Real-Time Reordering:** The list visually adjusts and shifts items to make space as you drag, providing an instant preview of the new order.
- **Visual Feedback:** The item being dragged changes appearance (dashed border and lower opacity) to clearly distinguish it from the rest of the list.
- **Smooth Animations:** Uses CSS transitions to ensure that hovering and moving items feels fluid and responsive.
- **Safe Sorting:** A custom algorithm calculates the closest element to the mouse cursor to ensure items are dropped exactly where intended.

## Components :

### 1. HTML

- A **Sortable List** (`<ul>`) acting as the main drop zone.
- **Draggable Attributes:** Each `<li>` is marked with `draggable="true"` to enable browser drag support.
- **Drag Handles:** Includes a visual icon (⠿) to indicate to users that the item is interactive and movable.

### 2. CSS

- **Dragging State:** A specialized `.dragging` class that applies a dashed border and reduces opacity while an item is "in the air."
- **Cursor Styles:** Switches between `grab` and `grabbing` cursors to mimic a real physical interaction.
- **Flexbox Alignment:** Ensures the drag handle and the text stay perfectly aligned within each list item.

### 3. JavaScript

- **Event Listeners:** Utilizes `dragstart`, `dragend`, and `dragover` to track the movement of elements.
- **DOM Manipulation:** Uses the `insertBefore` method to physically move the HTML nodes in the background while the user drags.
- **Positioning Algorithm:** A helper function calculates the "y-offset" of the mouse relative to other list items to determine the correct insertion point.

## Output

![output 1](t6o1.png)
![output 2](t6o2.png)

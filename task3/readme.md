# Task 3 - Image Gallery Lightbox

## Features :

- **Grid Gallery:** View a collection of photography thumbnails in a neat, organized grid.
- **Interactive Lightbox:** Click any image to open a high-resolution version in a full-screen overlay.
- **Smooth Transitions:** The lightbox fades in and the image "pops" into view using CSS animations.
- **Easy Exit:** Close the gallery by clicking the "X", clicking the dark background, or pressing the "Escape" key.

## Components :

### 1. HTML

- A **gallery container** holding several `<img>` tags.
- **Data Attributes:** Uses `data-large` to store the link to the high-quality version of each image.
- A **hidden modal** structure that only appears when an image is selected.

### 2. CSS

- **Object-Fit:** Ensures thumbnails are perfectly cropped squares/rectangles without stretching.
- **Transitions:** Uses `opacity` and `transform` to create the smooth opening effect.
- **Z-Index:** Ensures the lightbox always sits on top of every other element on the page.

### 3. JavaScript

- **Event Delegation:** Listens for clicks on all thumbnails at once.
- **Class Toggling:** Simply adds or removes the `.active` class to show/hide the lightbox.
- **Keyboard Support:** Includes a "keydown" listener to detect the Escape key for better user experience.

## Output

![o1](t3o1.png)
![alt text](t3o2.png)

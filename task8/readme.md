# Task 8 - SPA with Hash-based Routing

## Features :

- **No-Reload Navigation:** Move between Home, About, and Settings pages instantly without the browser refreshing the tab.
- **Persistent State:** A global click counter stays exactly where you left it even as you navigate between different "pages."
- **Hash-based Tracking:** The URL updates (e.g., `index.html#about`) so you can use the browser's back and forward buttons to navigate your history.
- **Dynamic Content Injection:** JavaScript "swaps" the inner HTML of the main container based on the current URL hash.
- **Active Link Highlighting:** The navigation bar automatically underlines the link matching the current page you are viewing.

## Components :

### 1. HTML

- A **Static Navbar**: Contains links that stay on the screen at all times to provide a consistent UI.
- An **App Wrapper** (`<div id="app">`): An empty container that acts as a stage for the JavaScript to inject different views into.
- **Anchor Tags**: Using the `#` symbol in the `href` attribute to prevent the default page reload behavior.

### 2. CSS

- **Persistent Layout:** Styles the header and container to stay fixed while only the internal content changes.
- **Active State Styling:** A specialized `.active` class that provides visual feedback to the user on which route is currently selected.
- **Modern UI:** Uses a clean color palette and Flexbox to create a professional-looking dashboard interface.

### 3. JavaScript

- **The Router Map:** An object that stores HTML "templates" for every possible route (`#home`, `#about`, `#settings`).
- **HashChange Listener:** A global event listener (`window.onhashchange`) that detects every time the URL fragment changes.
- **Global State Object:** A simple variable used to store data (like the click count) that lives outside of the individual view functions.
- **Event Delegation:** Attaches click listeners to the main container so that buttons created dynamically by the router still work.

## Output

![output 1](t8o1.png)
![output 2](t8o2.png)

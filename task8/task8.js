// Because the page never reloads, this data stays in memory even when views change!
const appState = {
  clicks: 0,
};

// Define our Hash routes and what they will show. Each route is a function that returns an HTML string.
// Using this function to render the content based on the #-values
const routes = {
  "#home": () => `
        <h1>Home Dashboard</h1>
        <p>Welcome to the task 8 Page. Click the button below to change the global state.</p>
        <p>Since this is a single page application made with Hash(#) based routing, the click counter remains the same across all pages.</p>
        <p>Notice how the URL changes as you click on different links. Pages are conditionally loaded based on the hash value in the URL.</p>
        <div style="background: #f1f2f6; padding: 15px; border-radius: 8px;">
            <p>Global Clicks: <strong>${appState.clicks}</strong></p>
            <button id="stateBtn">Increment Counter</button>
        </div>
    `,
  "#about": () => `
        <h1>About Us</h1>
        <p>This is a single-page application built entirely with JavaScript and CSS.</p>
        <p>Notice how the global click counter from the home page is still <strong>${appState.clicks}</strong> if you go back to the home page!</p>
    `,
  "#settings": () => `
        <h1>Settings</h1>
        <p>Here you could configure your user profile or application preferences.</p>
        <p>Current system status: Online.</p>
    `,
};

// Select DOM Elements
const appDiv = document.getElementById("app");
const navLinks = document.querySelectorAll(".nav-link");

// The Router Function that checks the URL for #values and then render the content
function router() {
  // Get the current hash from the URL (e.g., "#about"). Default to '#home' if empty.
  let hash = window.location.hash || "#home";

  // Check and find if the route exists, else defaults to home page.
  const viewFunction = routes[hash] || routes["#home"];

  // Get the content of the html string from the above route matching
  appDiv.innerHTML = viewFunction();

  // Update the active state in the Navigation Bar
  updateNavUI(hash);
}

// Update Navigation UI
function updateNavUI(currentHash) {
  navLinks.forEach((link) => {
    // Remove active class from all links
    link.classList.remove("active");

    // Add active class to the link that matches the current hash route from the URL
    if (link.getAttribute("href") === currentHash) {
      link.classList.add("active");
    }
  });
}

// Handle Global Events (Event Delegation)
// Because we destroy and recreate the HTML buttons on every route change,
// we attach the click listener to the parent container, not the button itself.
appDiv.addEventListener("click", (event) => {
  if (event.target.id === "stateBtn") {
    appState.clicks++; // Update the state
    router(); // Re-render the current view to show the new number
  }
});

// Event Listeners for Routing
// Listen for when the user click any button or is navigating back (check the URL #values)
window.addEventListener("hashchange", router);

// Run the router when the page first loads to show the initial content
window.addEventListener("DOMContentLoaded", router);

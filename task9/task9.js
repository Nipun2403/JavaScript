// DOM Elements
const feed = document.getElementById("feed");
const loader = document.getElementById("loader");

//  State Variables
let currentPage = 1;
const postsPerPage = 5;
// Setting loading state as false to load only when the page loads, preventing multiple calls to server when user scrolls fast
let isLoading = false;

// Fetch Blogs from the API
async function fetchPosts() {
  // If data is being fetched or loading, exit this fuction to prevent multiple calls when a previous call is in progress.
  if (isLoading) return;
  // Similar to Mutex in OS, we lock the isLoading var true and make the future calls wait or quit until current call in ongoing
  // If no previous call is being made, set the loading state to true.
  isLoading = true;
  loader.classList.remove("hidden");

  try {
    // Fetch posts from JSONPlaceholder API with pagination query parameters
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts?_page=${currentPage}&_limit=${postsPerPage}`,
    );

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();

    // I'm adding a deliberate 500ms delay here using setTimeout.
    setTimeout(() => {
      renderPosts(data);

      // Increment the page for the next time the user scrolls down
      currentPage++;

      // Turn off loading state and hide spinner, release the lock for future calls
      isLoading = false;
      loader.classList.add("hidden");
    }, 500);
  } catch (error) {
    console.error("Error fetching posts:", error);
    isLoading = false;
    loader.classList.add("hidden");
  }
}

// Render the blogs in the DOM
function renderPosts(posts) {
  posts.forEach((post) => {
    // Create the card
    const postElement = document.createElement("div");
    postElement.classList.add("post");

    // Create the title
    const titleElement = document.createElement("h2");
    titleElement.textContent = `${post.id}. ${post.title}`;

    // Create the body paragraph
    const bodyElement = document.createElement("p");
    bodyElement.textContent = post.body;

    // Puting all together and adding it to the feed at the end.
    postElement.appendChild(titleElement);
    postElement.appendChild(bodyElement);
    feed.appendChild(postElement);
  });
}

// Detect Scroll Event
window.addEventListener("scroll", () => {
  // Destructure properties from the document element
  const { scrollTop, scrollHeight, clientHeight } = document.documentElement;

  // The Logic:
  // scrollTop = How far down the user has scrolled
  // clientHeight = The height of the user's visible browser window
  // scrollHeight = The total height of the entire document (including hidden parts)

  // We check if the user is within 100 pixels of the bottom of the page
  if (scrollTop + clientHeight >= scrollHeight - 100) {
    fetchPosts();
  }
});

// Fetch the first batch of posts as soon as the script runs
fetchPosts();

# Task 9 - Infinite Scrolling Content Loader

## Features :

- **Endless Exploration:** Automatically loads new content as you scroll toward the bottom of the page.
- **Smooth Performance:** Uses a "loading flag" to prevent the app from making too many API requests at once.
- **Real-Data Integration:** Fetches actual post data (titles and body text) from the JSONPlaceholder testing API.
- **Visual Loading State:** Displays a spinning CSS animation while waiting for new data to arrive.
- **Fade-in Animation:** New posts appear with a subtle upward slide and fade effect for a premium feel.

## Components :

### 1. HTML

- A **Feed Container** (`<div id="feed">`): The primary area where new post cards are injected.
- A **Loading Spinner**: A dedicated `div` containing a CSS-animated circle that shows or hides based on the network status.
- **Semantic Structure**: Uses standard headings and paragraphs to ensure the loaded content is readable.

### 2. CSS

- **Card Styling**: White backgrounds with soft shadows and rounded corners to mimic social media feeds.
- **Keyframe Animations**: Includes a `@keyframes spin` for the loader and `@keyframes fadeIn` for the arriving content.
- **Sticky Layout**: Ensures the header stays at the top while the content flows infinitely beneath it.

### 3. JavaScript

- **Scroll Detection Logic**: Compares `scrollTop`, `clientHeight`, and `scrollHeight` to calculate if the user is near the bottom.
- **Fetch with Pagination**: Sends requests to the API using `_page` and `_limit` parameters to load data in small, manageable batches.
- **Loading Guards**: Employs a boolean variable (`isLoading`) to "lock" the fetch function until the current request is finished.
- **DOM Injection**: Dynamically creates and appends new `div`, `h2`, and `p` elements for every post fetched.

## Output

![output1](t9o1.png)
![output2](t9o2.png)
![output3](t9o3.png)

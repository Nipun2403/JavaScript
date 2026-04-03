# Task 10 - Full-featured eCommerce Shopping Cart

## Features :

- **Dynamic Catalog**: Browse a variety of products loaded from a modular data source.
- **Live Search & Filter**: Instantly find products by name or narrow them down by categories like Audio, Wearables, or Electronics.
- **Slide-out Cart**: Access a dedicated shopping sidebar to manage selections without leaving the current page.
- **Quantity Control**: Easily increase, decrease, or remove items directly from the cart interface.
- **Automatic Financials**: Real-time calculation of subtotal, 8% tax, and the final total as you shop.
- **Persistent Shopping**: Your cart is saved to **LocalStorage**, so your items are still there if you close the tab.

## Components :

### 1. HTML

- **Sticky Navbar**: Contains the logo, a search input field, and a category dropdown menu.
- **Product Grid**: A flexible container where JavaScript injects product cards dynamically.
- **Cart Sidebar**: A hidden `aside` element that stores the list of selected items and the checkout summary.
- **Overlay**: A background layer that dims the rest of the store when the cart is open.

### 2. CSS

- **Responsive Grid**: Uses `grid-template-columns: repeat(auto-fill, ...)` to ensure the layout looks great on both mobile and desktop.
- **Sidebar Animation**: Uses the `right` and `transition` properties to create a smooth sliding effect for the cart.
- **Flexbox Layout**: Keeps product titles, descriptions, and "Add to Cart" buttons perfectly aligned within each card.

### 3. JavaScript (ES6)

- **Modular Architecture**: Split into specialized files (`data.js`, `cart.js`, and `main.js`) for better organization and cleaner code.
- **State Management**: Uses a `ShoppingCart` class to handle all logic for adding, updating, and calculating totals.
- **Document Fragments**: An advanced DOM technique used to render multiple products at once for high performance.
- **Event Delegation**: Efficiently handles clicks for "Add to Cart" and quantity buttons by listening at the parent container level.

## Output

![output1](t10o1.png)
![output2](t10o2.png)

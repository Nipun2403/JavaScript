// Import the data and the Cart class
import { products } from "./task10-data.js";
import { ShoppingCart } from "./task10-cart.js";

// 1. Initialize the shopping cart state
const cart = new ShoppingCart();

// 2. Select DOM Elements
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

// Cart DOM Elements
const cartToggleBtn = document.getElementById("cartToggleBtn");
const cartSidebar = document.getElementById("cartSidebar");
const closeCartBtn = document.getElementById("closeCartBtn");
const overlay = document.getElementById("overlay");
const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const subtotalPrice = document.getElementById("subtotalPrice");
const taxPrice = document.getElementById("taxPrice");
const totalPrice = document.getElementById("totalPrice");
const checkoutBtn = document.getElementById("checkoutBtn");

// 3. Fragmenting the DOM for better rendering
function renderProducts(productsToRender) {
  //   Clear all screen befor rendering new products
  productGrid.innerHTML = "";
  // Show message if no filter is not found
  if (productsToRender.length === 0) {
    productGrid.innerHTML = "<p>No products found matching your criteria.</p>";
    return;
  }

  // Document fragment prevents multiple reflows of the DOM
  const fragment = document.createDocumentFragment();

  //   Loop through the data in data.js
  productsToRender.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    // Creating the template of the prodcut card
    card.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>${product.description}</p>
            <div class="product-price">₹${product.price.toFixed(2)}</div>
            <button class="add-btn" data-id="${product.id}">Add to Cart</button>
        `;

    fragment.appendChild(card);
  });

  productGrid.appendChild(fragment);
}

// 4. Render the Cart Sidebar
function renderCart() {
  cartItemsContainer.innerHTML = "";

  if (cart.items.length === 0) {
    cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cart.items.forEach((item) => {
      const row = document.createElement("div");
      row.classList.add("cart-item");
      row.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.title}</h4>
                    <div>₹${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-controls">
                    <button class="qty-btn" data-action="decrease" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
                </div>
            `;
      cartItemsContainer.appendChild(row);
    });
  }

  // Update the total price and item count UI
  const totals = cart.getTotals();
  cartCount.textContent = totals.itemCount;
  subtotalPrice.textContent = `₹${totals.subtotal}`;
  taxPrice.textContent = `₹${totals.tax}`;
  totalPrice.textContent = `₹${totals.total}`;
}

// 5. Filter Logic based on category
function handleFilters() {
  const searchTerm = searchInput.value.toLowerCase();
  const category = categoryFilter.value;

  const filtered = products.filter((product) => {
    const matchesSearch =
      product.title.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm);
    const matchesCategory = category === "all" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  renderProducts(filtered);
}

// 6. Event Delegation for Adding/Modifying Cart
// We listen on the parent containers so we don't have to attach listeners to every single button dynamically
productGrid.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-btn")) {
    const productId = parseInt(e.target.getAttribute("data-id"));
    const productToAdd = products.find((p) => p.id === productId);
    cart.addItem(productToAdd);
    renderCart();

    // Breiefly show green button and text on add to card button when user add the item.
    const originalText = e.target.textContent;
    e.target.textContent = "Added!";
    e.target.style.background = "#2ecc71";
    setTimeout(() => {
      e.target.textContent = originalText;
      e.target.style.background = "";
    }, 1000);
  }
});

checkoutBtn.addEventListener("mouseenter", () => {
  checkoutBtn.innerText = "Feature Coming Soon!";
  checkoutBtn.style.background = "#e67e22";
});
checkoutBtn.addEventListener("mouseleave", () => {
  checkoutBtn.innerText = "Checkout";
  checkoutBtn.style.background = "";
});

// Update cart item quantity from the cart sidebar
cartItemsContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("qty-btn")) {
    const productId = parseInt(e.target.getAttribute("data-id"));
    const action = e.target.getAttribute("data-action");
    cart.updateQuantity(productId, action);
    renderCart();
  }
});

// Event Listeners for Filters & UI
searchInput.addEventListener("input", handleFilters);
categoryFilter.addEventListener("change", handleFilters);

// Sidebar Toggle
function toggleCart() {
  cartSidebar.classList.toggle("open");
  overlay.classList.toggle("active");
}
cartToggleBtn.addEventListener("click", toggleCart);
closeCartBtn.addEventListener("click", toggleCart);
overlay.addEventListener("click", toggleCart);

// Show error if any issues in rendering the webstie
try {
  renderProducts(products);
  renderCart();
} catch (error) {
  const errContainer = document.getElementById("errorContainer");
  errContainer.textContent = "Failed to load the application. Please refresh.";
  errContainer.classList.remove("error-hidden");
  console.error("App Boot Error:", error);
}

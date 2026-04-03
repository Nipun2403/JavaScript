export class ShoppingCart {
  constructor() {
    // Create a new cart or load from local memory if older one present
    this.items = JSON.parse(localStorage.getItem("ecommerce_cart")) || [];
    this.taxRate = 0.18; // 18% GST
  }

  // Save current cart to Local Storage
  save() {
    localStorage.setItem("ecommerce_cart", JSON.stringify(this.items));
  }

  // Add an item or increase its quantity
  addItem(product) {
    const existingItem = this.items.find((item) => item.id === product.id);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.items.push({ ...product, quantity: 1 });
    }
    this.save();
  }

  // Update the quantity of a item
  updateQuantity(productId, action) {
    const itemIndex = this.items.findIndex((item) => item.id === productId);
    if (itemIndex > -1) {
      if (action === "increase") {
        this.items[itemIndex].quantity++;
      } else if (action === "decrease") {
        this.items[itemIndex].quantity--;
        // Remove if quantity drops to 0
        if (this.items[itemIndex].quantity <= 0) {
          this.items.splice(itemIndex, 1);
        }
      }
      this.save();
    }
  }

  // Calculate final price by adding GST
  getTotals() {
    const subtotal = this.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const tax = subtotal * this.taxRate;
    const total = subtotal + tax;
    const itemCount = this.items.reduce((sum, item) => sum + item.quantity, 0);

    return {
      subtotal: subtotal.toFixed(2),
      tax: tax.toFixed(2),
      total: total.toFixed(2),
      itemCount: itemCount,
    };
  }
}

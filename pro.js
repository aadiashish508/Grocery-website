// Simple cart object: { productId: { name, price, qty } }
const cart = {};

const cartItemsList = document.getElementById("cart-items");
const cartTotalSpan = document.getElementById("cart-total");
const cartCountBadge = document.getElementById("cart-count");
const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
const searchInput = document.getElementById("search-input");
const productCards = document.querySelectorAll(".product-card");
const checkoutBtn = document.getElementById("checkout-btn");

// Add to cart handler
addToCartButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-id");
    const name = btn.getAttribute("data-name");
    const price = Number(btn.getAttribute("data-price"));

    if (!cart[id]) {
      cart[id] = { name, price, qty: 1 };
    } else {
      cart[id].qty += 1;
    }

    renderCart();
  });
});

// Render cart items on the UI
function renderCart() {
  cartItemsList.innerHTML = "";

  let total = 0;
  let itemCount = 0;

  Object.keys(cart).forEach((id) => {
    const item = cart[id];
    const itemTotal = item.price * item.qty;
    total += itemTotal;
    itemCount += item.qty;

    const li = document.createElement("li");
    li.className =
      "list-group-item d-flex justify-content-between align-items-center";

    li.innerHTML = `
      <div>
        <div class="fw-semibold">${item.name}</div>
        <small>Qty: 
          <button class="btn btn-sm btn-outline-secondary me-1 change-qty" data-id="${id}" data-change="-1">-</button>
          ${item.qty}
          <button class="btn btn-sm btn-outline-secondary ms-1 change-qty" data-id="${id}" data-change="1">+</button>
        </small>
      </div>
      <div>
        <span class="me-2">₹${itemTotal}</span>
        <button class="btn btn-sm btn-outline-danger remove-item" data-id="${id}">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;

    cartItemsList.appendChild(li);
  });

  cartTotalSpan.textContent = `₹${total}`;
  cartCountBadge.textContent = itemCount;

  attachCartItemEvents();
}

// Attach events for +, -, and remove
function attachCartItemEvents() {
  // Change quantity
  const changeQtyButtons = document.querySelectorAll(".change-qty");
  changeQtyButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const change = Number(btn.getAttribute("data-change"));

      if (cart[id]) {
        cart[id].qty += change;
        if (cart[id].qty <= 0) {
          delete cart[id];
        }
        renderCart();
      }
    });
  });

  // Remove item
  const removeButtons = document.querySelectorAll(".remove-item");
  removeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      if (cart[id]) {
        delete cart[id];
        renderCart();
      }
    });
  });
}

// Search filter for products
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase().trim();

  productCards.forEach((card) => {
    const name = card.getAttribute("data-name").toLowerCase();
    if (name.includes(query)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

// Checkout button
checkoutBtn.addEventListener("click", () => {
  if (Object.keys(cart).length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("Order placed successfully! (Demo only 😊)");
});
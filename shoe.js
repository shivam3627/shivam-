
// =====================================
// SHIVAM SNEAKERS - PRODUCT COLLECTION
// =====================================

// IMPORTANT: Apna WhatsApp number yahan add karo.
// Country code 91 ke saath, bina + ke.
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

const products = [

{    id: 1,
    name: "Air Jordan 1 High",
    category: "Jordan",
    price: 2499,
    oldPrice: 3999,
    badge: "BEST SELLER",
    sizes: [40,41,42,43,44,45],
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600"
},
  {
    id: 1,
    name: "Air Jordan 1 High",
    category: "Jordan",
    price: 2499,
    oldPrice: 3999,
    badge: "BEST SELLER",
    sizes: [40,41,42,43,44,45],
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600"
  },
  {
    id: 2,
    name: "Nike Air Max",
    category: "Nike",
    price: 2199,
    oldPrice: 3499,
    badge: "TRENDING",
    sizes: [40,41,42,43,44,45],
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
  },
  {
    id: 3,
    name: "Adidas Ultraboost",
    category: "Adidas",
    price: 2799,
    oldPrice: 4299,
    badge: "POPULAR",
    sizes: [40,41,42,43,44],
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600"
  },
  {
    id: 4,
    name: "Puma Street Sneakers",
    category: "Casual",
    price: 1599,
    oldPrice: 2499,
    badge: "NEW",
    sizes: [40,41,42,43,44,45],
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600"
  },
  {
    id: 5,
    name: "Jordan Retro Red",
    category: "Jordan",
    price: 2699,
    oldPrice: 4299,
    badge: "HOT",
    sizes: [40,41,42,43,44,45],
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600"
  },
  {
    id: 6,
    name: "Nike Dunk Low",
    category: "Nike",
    price: 2299,
    oldPrice: 3599,
    badge: "BEST SELLER",
    sizes: [40,41,42,43,44],
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600"
  },
  {
    id: 7,
    name: "Adidas Superstar",
    category: "Adidas",
    price: 1899,
    oldPrice: 2999,
    badge: "POPULAR",
    sizes: [40,41,42,43,44,45],
    image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600"
  },
  {
    id: 8,
    name: "Casual White Sneakers",
    category: "Casual",
    price: 1299,
    oldPrice: 1999,
    badge: "NEW",
    sizes: [40,41,42,43,44,45],
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600"
  },
  {
    id: 9,
    name: "Jordan Mid Black",
    category: "Jordan",
    price: 2599,
    oldPrice: 3999,
    badge: "TRENDING",
    sizes: [40,41,42,43,44],
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600"
  },
  {
    id: 10,
    name: "Nike Running Pro",
    category: "Nike",
    price: 1799,
    oldPrice: 2799,
    badge: "SPORTS",
    sizes: [40,41,42,43,44,45],
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=600"
  },
  {
    id: 11,
    name: "Adidas Forum Low",
    category: "Adidas",
    price: 2399,
    oldPrice: 3699,
    badge: "NEW",
    sizes: [40,41,42,43,44],
    image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600"
  },
  {
    id: 12,
    name: "Puma Classic",
    category: "Casual",
    price: 1499,
    oldPrice: 2299,
    badge: "POPULAR",
    sizes: [40,41,42,43,44,45],
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600"
  },
  {
    id: 13,
    name: "Jordan Retro High Blue",
    category: "Jordan",
    price: 2899,
    oldPrice: 4499,
    badge: "PREMIUM",
    sizes: [40,41,42,43,44,45],
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600"
  },
  {
    id: 14,
    name: "Nike Air Force Style",
    category: "Nike",
    price: 1999,
    oldPrice: 3199,
    badge: "TRENDING",
    sizes: [40,41,42,43,44,45],
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
  },
  {
    id: 15,
    name: "Adidas Street Pro",
    category: "Adidas",
    price: 2099,
    oldPrice: 3299,
    badge: "NEW",
    sizes: [40,41,42,43,44],
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600"
  },
  {
    id: 16,
    name: "Everyday Casual Shoes",
    category: "Casual",
    price: 1199,
    oldPrice: 1899,
    badge: "VALUE",
    sizes: [40,41,42,43,44,45],
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600"
  },
  {
    id: 17,
    name: "Jordan Black Edition",
    category: "Jordan",
    price: 2999,
    oldPrice: 4599,
    badge: "PREMIUM",
    sizes: [40,41,42,43,44],
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600"
  },
  {
    id: 18,
    name: "Nike Sports Edition",
    category: "Nike",
    price: 1899,
    oldPrice: 2899,
    badge: "SPORTS",
    sizes: [40,41,42,43,44,45],
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600"
  },
  {
    id: 19,
    name: "Adidas Running Pro",
    category: "Adidas",
    price: 2499,
    oldPrice: 3799,
    badge: "POPULAR",
    sizes: [40,41,42,43,44,45],
    image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600"
  },
  {
    id: 20,
    name: "Premium White Casual",
    category: "Casual",
    price: 1699,
    oldPrice: 2599,
    badge: "BEST SELLER",
    sizes: [40,41,42,43,44,45],
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600"
  }
];

// =====================================
// GLOBAL VARIABLES
// =====================================

let selectedCategory = "All";
let selectedProduct = null;
let cart = [];

// =====================================
// DISPLAY PRODUCTS
// =====================================

function renderProducts() {

  const grid = document.getElementById("productGrid");
  const search = document.getElementById("searchInput").value.toLowerCase();
  const size = document.getElementById("sizeFilter").value;
  const sort = document.getElementById("sortFilter").value;

  let filtered = products.filter(product => {

    const matchCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchSearch =
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search);

    const matchSize =
      size === "All" ||
      product.sizes.includes(Number(size));

    return matchCategory && matchSearch && matchSize;
  });

  if (sort === "low") {
    filtered.sort((a,b) => a.price - b.price);
  }

  if (sort === "high") {
    filtered.sort((a,b) => b.price - a.price);
  }

  if (sort === "discount") {
    filtered.sort((a,b) =>
      ((b.oldPrice-b.price)/b.oldPrice) -
      ((a.oldPrice-a.price)/a.oldPrice)
    );
  }

  document.getElementById("resultText").textContent =
    `Showing ${filtered.length} of ${products.length} products`;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="no-products">
      <h2>No Shoes Found 😔</h2>
      <p>Try another search or category.</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map(product => {

    const discount = Math.round(
      ((product.oldPrice-product.price)/product.oldPrice)*100
    );

    return `
      <div class="product-card">

        <div class="product-image-wrap">
          <img
            class="product-image"
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
          >
          <span class="product-badge">${product.badge}</span>
        </div>

        <div class="product-info">

          <span class="product-category">${product.category} Collection</span>

          <h3>${product.name}</h3>

          <div class="product-price">
            ₹${product.price.toLocaleString("en-IN")}
            <span class="old-price">
              ₹${product.oldPrice.toLocaleString("en-IN")}
            </span>
          </div>

          <div class="discount">${discount}% OFF</div>

          <button onclick="openProduct(${product.id})">
            VIEW DETAILS →
          </button>

        </div>
      </div>
    `;
  }).join("");
}

// =====================================
// CATEGORY FILTER
// =====================================

function setCategory(category, button) {

  selectedCategory = category;

  document.querySelectorAll(".category").forEach(btn => {
    btn.classList.remove("active");
  });

  button.classList.add("active");

  renderProducts();
}

// =====================================
// OPEN PRODUCT DETAILS
// =====================================

function openProduct(id) {

  selectedProduct = products.find(p => p.id === id);

  if (!selectedProduct) return;

  document.getElementById("modalName").textContent =
    selectedProduct.name;

  document.getElementById("modalPrice").textContent =
    "Price: ₹" + selectedProduct.price.toLocaleString("en-IN");

  document.getElementById("modalImage").src =
    selectedProduct.image;

  document.getElementById("productSize").value = "";

  document.getElementById("productQuantity").value = 1;

  const sizeSelect = document.getElementById("productSize");

  Array.from(sizeSelect.options).forEach(option => {
    if (option.value) {
      option.disabled = !selectedProduct.sizes.includes(Number(option.value));
    }
  });

  document.getElementById("productModal").classList.add("show");
}

function closeProductModal() {
  document.getElementById("productModal").classList.remove("show");
}

// =====================================
// ADD TO CART
// =====================================

function addToCart() {

  if (!selectedProduct) return;

  const size = document.getElementById("productSize").value;
  const quantity = Number(document.getElementById("productQuantity").value);

  if (!size) {
    alert("Please select your shoe size!");
    return;
  }

  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
    alert("Please enter a quantity between 1 and 20.");
    return;
  }

  const existing = cart.find(item =>
    item.id === selectedProduct.id &&
    item.size === size
  );

  if (existing) {
    if (existing.quantity + quantity > 20) {
      alert("Maximum 20 pairs allowed per product and size.");
      return;
    }
    existing.quantity += quantity;
  } else {
    cart.push({
      ...selectedProduct,
      size: size,
      quantity: quantity
    });
  }

  updateCart();

  closeProductModal();

  alert("Shoes successfully added to cart! 🛒");
}

// =====================================
// UPDATE CART
// =====================================

function updateCart() {

  const cartCount = cart.reduce(
    (total,item) => total + item.quantity, 0
  );

  document.getElementById("cartCount").textContent = cartCount;

  const cartItems = document.getElementById("cartItems");

  if (cart.length === 0) {

    cartItems.innerHTML =
      `<div class="empty-cart">
        <h3>Your bag is empty 🛒</h3>
        <p>Add your favourite sneakers to continue.</p>
      </div>`;

  } else {

    cartItems.innerHTML = cart.map((item,index) => `

      <div class="cart-item">

        <img src="${item.image}" alt="${item.name}">

        <div class="cart-item-info">

          <h3>${item.name}</h3>

          <p>Size: EU ${item.size}</p>

          <p>Quantity: ${item.quantity}</p>

          <strong>₹${(item.price*item.quantity).toLocaleString("en-IN")}</strong>

          <br>

          <button class="remove-btn" onclick="removeCartItem(${index})">
            REMOVE
          </button>

        </div>
      </div>

    `).join("");
  }

  const total = cart.reduce(
    (sum,item) => sum + item.price*item.quantity, 0
  );

  document.getElementById("cartTotal").textContent =
    "Total: ₹" + total.toLocaleString("en-IN");
}

// =====================================
// REMOVE CART ITEM
// =====================================

function removeCartItem(index) {
  cart.splice(index,1);
  updateCart();
}

// =====================================
// OPEN / CLOSE CART
// =====================================

function openCart() {
  updateCart();
  document.getElementById("cartOverlay").classList.add("show");
}

function closeCart() {
  document.getElementById("cartOverlay").classList.remove("show");
}

function closeCartOutside(event) {
  if (event.target.id === "cartOverlay") {
    closeCart();
  }
}

// =====================================
// BUY NOW ON WHATSAPP
// =====================================

function buyNow() {

  if (!selectedProduct) return;

  const size = document.getElementById("productSize").value;
  const quantity = Number(document.getElementById("productQuantity").value);

  if (!size) {
    alert("Please select your shoe size!");
    return;
  }

  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
    alert("Enter a valid quantity.");
    return;
  }

  const total = selectedProduct.price * quantity;

  const message =
`Hello SHIVAM SNEAKERS!

I want to order:

Product: ${selectedProduct.name}
Price: ₹${selectedProduct.price}
Size: EU ${size}
Quantity: ${quantity}
Total: ₹${total}

Please confirm availability and delivery details.

Thank you!`;

  closeProductModal();

  sendWhatsApp(message);
}

// =====================================
// CHECKOUT
// =====================================

function openCheckout() {

  if (cart.length === 0) {
    alert("Your shopping bag is empty!");
    return;
  }

  closeCart();

  document.getElementById("checkoutModal").classList.add("show");
}

function closeCheckout() {
  document.getElementById("checkoutModal").classList.remove("show");
}

// =====================================
// PLACE ORDER
// =====================================

function placeOrder(event) {

  event.preventDefault();

  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const payment = document.getElementById("paymentMethod").value;

  if (!/^[0-9]{10}$/.test(phone)) {
    alert("Please enter a valid 10 digit mobile number.");
    return;
  }

  let total = 0;

  let orderDetails = cart.map((item,index) => {

    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    return `${index+1}. ${item.name}
Size: EU ${item.size}
Quantity: ${item.quantity}
Price: ₹${item.price}
Subtotal: ₹${itemTotal}`;

  }).join("\n\n");

  const message =
`NEW ORDER - SHIVAM SNEAKERS

CUSTOMER DETAILS

Name: ${name}
Phone: ${phone}
Address: ${address}

ORDER DETAILS

${orderDetails}

TOTAL AMOUNT: ₹${total}

Payment Preference: ${payment}

Please confirm my order.

Thank you!`;

  closeCheckout();

  sendWhatsApp(message);

  // Cart clear karne se pehle customer WhatsApp message bhej sakta hai.
  cart = [];
  updateCart();

  document.getElementById("checkoutForm").reset();
}

// =====================================
// WHATSAPP FUNCTION
// =====================================

function sendWhatsApp(message) {

  if (!/^91[0-9]{10}$/.test(WHATSAPP_NUMBER)) {
    alert("Please add your correct WhatsApp number in shoe.js first.");
    return;
  }

  const url =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank");
}

function contactWhatsApp() {

  sendWhatsApp(
    "Hello SHIVAM SNEAKERS! I need information about your sneaker collection."
  );
}

// =====================================
// MOBILE MENU
// =====================================

function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("open");
}

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
  });
});

// =====================================
// INITIALIZE WEBSITE
// =====================================

renderProducts();
updateCart();

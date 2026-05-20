/*************************
 * AUTH STATE
 *************************/
function getCurrentUser() {
  return JSON.parse(localStorage.getItem("currentUser"));
}

function setCurrentUser(user) {
  localStorage.setItem("currentUser", JSON.stringify(user));
}

function signOut() {
  localStorage.removeItem("currentUser");
  location.href = "index.html";
}


/*************************
 * PRODUCTS
 *************************/
const products = [
  {id:1,name:"Oversized T-Shirt",price:3200,category:"women",image:"images/women1.jpg",desc:"A contemporary oversized t-shirt crafted for effortless style and everyday comfort. Designed with a relaxed silhouette that pairs seamlessly with both casual and elevated looks.",isNew:true},
  {id:2,name:"Casual Crop Top",price:2800,category:"women",image:"images/women2.jpg",desc:"A modern crop top designed with clean lines and a flattering fit. Perfect for versatile styling, from daytime casual to evening streetwear.",isNew:true},
  {id:3,name:"Denim Jeans",price:5400,category:"women",image:"images/women3.jpg",desc:"High-waisted denim jeans tailored for a sleek and confident look. Crafted for durability and comfort, offering a timeless wardrobe essential.",isNew:true},
  {id:4,name:"Summer Dress",price:5800,category:"women",image:"images/women4.jpg",desc:"A lightweight summer dress designed for effortless elegance. Features a breathable fabric and flowing silhouette, ideal for warm days and refined occasions.",isNew:true},
  {id:5,name:"Handbag",price:6200,category:"women",image:"images/women5.jpg",desc:"A sophisticated handbag designed to complement any outfit. Crafted with attention to detail, offering both style and everyday functionality.",isNew:true},

  {id:6,name:"Kids T-Shirt",price:1500,category:"kids",image:"images/kids1.jpg",desc:"A soft, breathable cotton t-shirt designed for all-day comfort and ease of movement. Perfect for active play and everyday wear.",isNew:true},
  {id:7,name:"Kids Shorts",price:1900,category:"kids",image:"images/kids2.jpg",desc:"Comfort-focused kids' shorts crafted for durability and freedom of movement. Ideal for casual outings and playful adventures.",isNew:true},
  {id:8,name:"Kids Hoodie",price:3200,category:"kids",image:"images/kids3.jpg",desc:"A cozy hoodie designed to keep little ones warm and comfortable. Made with soft fabric for everyday wear and layering.",isNew:true},
  {id:9,name:"Baby Romper",price:2100,category:"kids",image:"images/kids4.jpg",desc:"A gentle and comfortable romper designed with soft materials for delicate skin. Perfect for everyday comfort and ease of dressing.",isNew:true},
  {id:10,name:"Kids Pajamas",price:2500,category:"kids",image:"images/kids5.jpg",desc:"A comfortable pajama set designed for restful sleep. Crafted with soft, breathable fabric to ensure all-night comfort.",isNew:true},

  {id:11,name:"Perfume",price:4500,category:"beauty",image:"images/beauty1.jpg",desc:"A refined fragrance crafted with carefully balanced notes to create a lasting and elegant scent. Perfect for everyday wear or special occasions.",isNew:true},
  {id:12,name:"Body Mist",price:2200,category:"beauty",image:"images/beauty2.jpg",desc:"A light and refreshing body mist designed to leave a subtle, long-lasting fragrance throughout the day.",isNew:true},
  {id:13,name:"Face Cream",price:3100,category:"beauty",image:"images/beauty3.jpg",desc:"A nourishing face cream formulated to hydrate and revitalize the skin. Designed for daily use to maintain a smooth, healthy complexion.",isNew:true},
  {id:14,name:"Lipstick Set",price:2900,category:"beauty",image:"images/beauty4.jpg",desc:"A premium lipstick set featuring rich, long-lasting shades with a smooth matte finish. Designed for versatile day-to-night looks.",isNew:true},
  {id:15,name:"Perfume Gift Set",price:6500,category:"beauty",image:"images/beauty5.jpg",desc:"A beautifully curated fragrance gift set, perfect for special occasions. Combines elegance, luxury, and timeless scent profiles.",isNew:true},

  {id:16,name:"Remote Car",price:4200,category:"toys",image:"images/toy1.jpg",desc:"A high-quality remote control car designed for smooth performance and engaging play. Ideal for both indoor and outdoor fun.",isNew:true},
  {id:17,name:"Building Blocks",price:2800,category:"toys",image:"images/toy2.jpg",desc:"A creative building block set designed to inspire imagination and problem-solving skills through hands-on play.",isNew:true},
  {id:18,name:"Doll Set",price:3500,category:"toys",image:"images/toy3.jpg",desc:"A charming doll set crafted for imaginative storytelling and creative play. Designed with attention to detail and durability.",isNew:true},
  {id:19,name:"Puzzle Game",price:1800,category:"toys",image:"images/toy4.jpg",desc:"An educational puzzle game designed to enhance cognitive skills while providing engaging entertainment.",isNew:true},
  {id:20,name:"Toy Kitchen",price:7200,category:"toys",image:"images/toy5.jpg",desc:"A detailed play kitchen set designed to encourage imaginative role-play and interactive learning.",isNew:true},

  {id:21,name:"Cushion Cover",price:1800,category:"home",image:"images/home1.jpg",desc:"A stylish cushion cover designed to elevate home interiors. Crafted with quality fabric for a refined finishing touch.",isNew:true},
  {id:22,name:"Wall Clock",price:3600,category:"home",image:"images/home2.jpg",desc:"A modern wall clock designed to combine functionality with contemporary style. Perfect for enhancing any living space.",isNew:true},
  {id:23,name:"Table Lamp",price:5400,category:"home",image:"images/home3.jpg",desc:"A sleek table lamp designed to provide warm ambient lighting while adding a sophisticated aSccent to your room.",isNew:true},
  {id:24,name:"Photo Frame",price:1500,category:"home",image:"images/home4.jpg",desc:"A minimalist wooden photo frame designed to showcase cherished memories with elegance.",isNew:true},
  {id:25,name:"Aroma Candle",price:2100,category:"home",image:"images/home5.jpg",desc:"A calming aroma candle crafted to create a relaxing atmosphere. Designed to enhance both mood and interior aesthetics.",isNew:true}
];

/*************************
 * CART STORAGE
 *************************/
let cart = JSON.parse(localStorage.getItem("cart")) || [];
cart = cart.map(i => ({ ...i, qty: i.qty || 1 }));

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll("#cartCount").forEach(c => c.innerText = count);
}

/*************************
 * CART ACTIONS
 *************************/
function addToCart(id) {
  const item = cart.find(i => i.id === id);
  if (item) item.qty++;
  else cart.push({ ...products.find(p => p.id === id), qty: 1 });

  saveCart();
  updateCartCount();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartCount();
  renderCart();
}

function changeQty(id, amt) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += amt;
  item.qty <= 0 ? removeFromCart(id) : (saveCart(), updateCartCount(), renderCart());
}

/*************************
 * SHOP DISPLAY
 *************************/
function displayProducts(cat = "all", el) {
  const list = document.getElementById("productList");
  if (!list) return;

  list.innerHTML = "";

  const filtered =
    cat === "all"
      ? products
      : products.filter(p => p.category === cat);

  filtered.forEach(p => {
    list.innerHTML += `
      <div class="product">
        <img src="${p.image}">
        <h4>${p.name}</h4>
        <p>LKR ${p.price}</p>
        <button onclick="openQuickView(${p.id})">Quick View</button>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });

  if (el) {
    document.querySelectorAll(".filters p").forEach(p =>
      p.classList.remove("active")
    );
    el.classList.add("active");
  }
}


/*************************
 * SEARCH (HOME → SHOP)
 *************************/
function handleHomeSearch(e) {
  if (e.key === "Enter") {
    const q = e.target.value.trim();
    if (q) {
      localStorage.setItem("searchQuery", q);
      location.href = "shop.html";
    }
  }
}

function searchOnShop(query) {
  const list = document.getElementById("productList");
  if (!list) return;

  const q = query.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(q));

  list.innerHTML = filtered.length ? "" : "<p>No products found.</p>";
  filtered.forEach(p => {
    list.innerHTML += `
      <div class="product">
        <img src="${p.image}">
        <h4>${p.name}</h4>
        <p>LKR ${p.price}</p>
        <button onclick="openQuickView(${p.id})">Quick View</button>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>`;
  });
}

/*************************
 * QUICK VIEW
 *************************/
function openQuickView(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;

  document.getElementById("qvImage").src = p.image;
  document.getElementById("qvName").innerText = p.name;
  document.getElementById("qvPrice").innerText = "LKR " + p.price;
  document.getElementById("qvDesc").innerText = p.desc;
  document.getElementById("qvAddBtn").onclick = () => addToCart(p.id);
  document.getElementById("quickViewModal").classList.add("show");
}

function closeQuickView() {
  document.getElementById("quickViewModal").classList.remove("show");
}

/*************************
 * NEW ARRIVALS
 *************************/
function loadNewArrivals() {
  const c = document.getElementById("newArrivals");
  if (!c) return;

  c.innerHTML = "";
  products.slice(0, 8).forEach(p => {
    c.innerHTML += `
      <div class="product">
        <img src="${p.image}">
        <h4>${p.name}</h4>
        <p>LKR ${p.price}</p>
        <button onclick="openQuickView(${p.id})">Quick View</button>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>`;
  });
}

/*************************
 * CART PAGE
 *************************/
function renderCart() {
  const box = document.getElementById("cartItems");
  const totalBox = document.getElementById("total");
  if (!box || !totalBox) return;

  box.innerHTML = "";
  let total = 0;

  if (!cart.length) {
    box.innerHTML = "<p>Your cart is empty.</p>";
    totalBox.innerText = "";
    return;
  }

  cart.forEach(i => {
    total += i.price * i.qty;
    box.innerHTML += `
      <div class="cart-item">
        <img src="${i.image}" width="80">
        <div>
          <h4>${i.name}</h4>
          <p>LKR ${i.price}</p>
          <button onclick="changeQty(${i.id},-1)">−</button>
          <span>${i.qty}</span>
          <button onclick="changeQty(${i.id},1)">+</button>
          <button onclick="removeFromCart(${i.id})">Remove</button>
        </div>
      </div>`;
  });

  totalBox.innerText = "Total: LKR " + total;
}

/*************************
 * NAV
 *************************/
function goShop(cat) {
  localStorage.setItem("category", cat);
  location.href = "shop.html";
}

/*************************
 * CHECKOUT PAGE
 *************************/
function renderOrderSummary() {
  const itemsBox = document.getElementById("orderItems");
  const totalBox = document.getElementById("orderTotal");

  if (!itemsBox || !totalBox) return;

  itemsBox.innerHTML = "";
  let total = 0;

  if (!cart.length) {
    itemsBox.innerHTML = "<p>Your cart is empty.</p>";
    totalBox.innerText = "";
    return;
  }

  cart.forEach(item => {
    const lineTotal = item.price * item.qty;
    total += lineTotal;

    itemsBox.innerHTML += `
      <div class="order-item">
        <span>${item.name} × ${item.qty}</span>
        <span>LKR ${lineTotal}</span>
      </div>
    `;
  });

  totalBox.innerText = "Total: LKR " + total;
}
/*************************
 * PLACE ORDER 
 *************************/
function placeOrder(e) {
  e.preventDefault(); // stop page reload

  if (!cart.length) {
    alert("Your cart is empty.");
    return;
  }

  // save order ID
  const orderId = "VV-" + Math.floor(Math.random() * 1000000);
  localStorage.setItem("lastOrderId", orderId);

  // Clear cart
  cart = [];
  localStorage.removeItem("cart");
  updateCartCount();

  // Redirect 
  window.location.href = "confirmation.html";
}


/*************************
 * INIT
 *************************/
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  updateAuthUI();

  // SHOP PAGE
  if (document.getElementById("productList")) {
    displayProducts("all");
  }

  // HOME PAGE
  if (document.getElementById("newArrivals")) {
    loadNewArrivals();
  }

  // CART PAGE ONLY
  if (document.getElementById("cartItems")) {
    renderCart();
  }

  // CHECKOUT PAGE ONLY
  if (document.getElementById("orderItems")) {
    renderOrderSummary();
  }

  // SEARCH
  if (document.getElementById("searchInput")) {
    document
      .getElementById("searchInput")
      .addEventListener("keyup", searchProducts);
  }
});

/*************************
 * SIGN IN (CLIENT-SIDE)
 *************************/
function handleSignIn(e) {
  e.preventDefault();

  const email = document.getElementById("signinEmail").value;
  const password = document.getElementById("signinPassword").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert("Invalid email or password");
    return;
  }

  setCurrentUser(user);

  // Redirect user back to intended page
  const redirect = localStorage.getItem("redirectAfterLogin");
  if (redirect) {
    localStorage.removeItem("redirectAfterLogin");
    window.location.href = redirect;
  } else {
    window.location.href = "index.html";
  }
}


/*Sign Up*/
function handleSignUp(e) {
  e.preventDefault();

  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.find(u => u.email === email)) {
    alert("Account already exists.");
    return;
  }

  const newUser = { name, email, password };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  setCurrentUser(newUser);
  location.href = "index.html";
}

function updateAuthUI() {
  const authArea = document.getElementById("authArea");
  if (!authArea) return;

  const user = getCurrentUser();

  if (user) {
    authArea.innerHTML = `
      <span style="margin-right:10px;">${user.name}</span>
      <span style="cursor:pointer;" onclick="signOut()">Sign Out</span>
    `;
  } else {
    authArea.innerHTML = `<a href="signin.html">Sign In</a>`;
  }
}

/*************************
 * LOGIN REQUIRED CHECKOUT
 *************************/
function requireLoginForCheckout() {
  const user = getCurrentUser();

  if (!user) {
    // Save intended destination
    localStorage.setItem("redirectAfterLogin", "checkout.html");

    // Redirect to sign in
    window.location.href = "signin.html";
    return;
  }

  // User is logged in → proceed
  window.location.href = "checkout.html";
}

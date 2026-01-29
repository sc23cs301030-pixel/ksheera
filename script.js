// ===============================
// AUTH CHECK
// ===============================
if (!localStorage.getItem("userName")) {
  window.location.href = "login.html";
}

// ===============================
// GLOBAL DATA
// ===============================
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const selectedVariant = {};

// ===============================
// SAVE ORDER (GLOBAL)
// ===============================
function saveOrder(order) {
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));
}

// ===============================
// PRODUCT VARIANT
// ===============================
function selectVariant(key, select) {
  const option = select.options[select.selectedIndex];
  selectedVariant[key] = {
    weight: option.value,
    price: Number(option.dataset.price)
  };
  document.getElementById("price-" + key).innerText = option.dataset.price;
}

// ===============================
// ADD TO CART
// ===============================
const splash = document.getElementById("milk-splash");
splash.classList.add("active");
setTimeout(() => splash.classList.remove("active"), 600);

function addToCart(name, key) {
  const v = selectedVariant[key] || { weight: "default", price: 0 };
  const fullName = `${name} (${v.weight})`;

  const item = cart.find(i => i.name === fullName);
  if (item) {
    item.qty++;
  } else {
    cart.push({
      name: fullName,
      price: v.price,
      qty: 1
    });
  }

  saveCart();
  renderCart();
}

// ===============================
// RENDER CART
// ===============================
function renderCart() {
  const box = document.getElementById("cartItems");
  let total = 0;
  box.innerHTML = "";

  cart.forEach((item, i) => {
    total += item.price * item.qty;
    box.innerHTML += `
      <div class="cart-item">
        <div>
          ${item.name}<br>
          ₹${item.price} × ${item.qty}
        </div>
        <button onclick="removeItem(${i})">X</button>
      </div>
    `;
  });

  document.getElementById("total").innerText = total;
}

// ===============================
// REMOVE ITEM
// ===============================
function removeItem(i) {
  cart.splice(i, 1);
  saveCart();
  renderCart();
}

// ===============================
// SAVE CART
// ===============================
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ===============================
// WHATSAPP ORDER
// ===============================
function sendWhatsApp() {
  if (!cart.length) {
    alert("Cart is empty");
    return;
  }

  const name = localStorage.getItem("userName");
  const phone = localStorage.getItem("userPhone");
  const location = localStorage.getItem("userLocation");

  let total = 0;
  cart.forEach(item => total += item.price * item.qty);

  const order = {
    id: "ORD" + Date.now(),
    customerName: name,
    customerPhone: phone,
    customerAddress: location,
    items: cart,
    total: total,
    source: "WhatsApp",
    time: new Date().toLocaleString()
  };

  saveOrder(order);

  let msg = `🧾 New Order\n\nName: ${name}\nLocation: ${location}\n\n`;
  cart.forEach(i => {
    msg += `${i.name} × ${i.qty} = ₹${i.price * i.qty}\n`;
  });
  msg += `\nTotal: ₹${total}`;

  window.open(
    `https://wa.me/+919407156211?text=${encodeURIComponent(msg)}`,
    "_blank"
  );

  cart = [];
  localStorage.removeItem("cart");
  renderCart();
}

// ===============================
// ADMIN ORDER
// ===============================
function placeAdminOrder() {
  if (!cart.length) {
    alert("Cart is empty");
    return;
  }

  let total = 0;
  cart.forEach(item => total += item.price * item.qty);

  const order = {
    id: "ORD" + Date.now(),
    customerName: "Admin",
    customerPhone: "N/A",
    customerAddress: "Store",
    items: cart,
    total: total,
    source: "Admin",
    time: new Date().toLocaleString()
  };

  saveOrder(order);

  alert("✅ Admin order placed");

  cart = [];
  localStorage.removeItem("cart");
  renderCart();
}

// ===============================
// LOGOUT
// ===============================
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

// ===============================
// INIT
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  renderCart();
});
// PRODUCT CARD STAGGER ANIMATION
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("show");
        }, i * 120);
      }
    });
  },
  { threshold: 0.2 }
);

cards.forEach(card => observer.observe(card));
// SAFE PRODUCT ANIMATION
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card, i) => {
    setTimeout(() => {
      card.classList.add("animate");
    }, i * 120);
  });
});
function shakeCart() {
  const cart = document.querySelector(".cart");
  cart.classList.add("shake");
  setTimeout(() => cart.classList.remove("shake"), 400);
}
document.addEventListener("scroll", () => {
  document.querySelectorAll(".feature").forEach(f => {
    if (f.getBoundingClientRect().top < window.innerHeight - 80) {
      f.classList.add("active");
    }
  });
});
// ================= COUNTER ANIMATION =================
const counters = document.querySelectorAll(".counter");

const runCounter = () => {
  counters.forEach(counter => {
    const target = +counter.dataset.target;
    let count = 0;

    const update = () => {
      count += Math.ceil(target / 60);
      if (count < target) {
        counter.innerText = count;
        requestAnimationFrame(update);
      } else {
        counter.innerText = target;
      }
    };

    update();
  });
};

// Trigger once on scroll
let counterStarted = false;
window.addEventListener("scroll", () => {
  const stats = document.querySelector(".stats");
  if (!stats) return;

  if (
    stats.getBoundingClientRect().top < window.innerHeight - 100 &&
    !counterStarted
  ) {
    runCounter();
    counterStarted = true;
  }
});
function requestAICall() {
  const name = localStorage.getItem("userName") || "Customer";
  const phone = localStorage.getItem("userPhone");

  if (!phone) {
    alert("Please login first");
    return;
  }

  // 🔗 Replace with your Retell Web Call URL
  const RETELL_URL = https//dashboard.retellai.com/agents/agent_de3ac26d698d0d27fb99369c3e;
 
  // Optional: show confirmation
  alert("📞 हमारा AI आपको अभी कॉल करेगा");

  // Open Retell call
  window.open(RETELL_URL, "_blank");
}

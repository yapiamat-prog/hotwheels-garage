// Toggle class active untuk hamburger menu
const navbarNav = document.querySelector(".navbar-nav");
// ketika hamburger menu di klik
document.querySelector("#hamburger-menu").onclick = () => {
  navbarNav.classList.toggle("active");
};

// Toggle class active untuk shopping cart
const shoppingCart = document.querySelector(".shopping-cart");
document.querySelector("#shopping-cart-button").onclick = (e) => {
  shoppingCart.classList.toggle("active");
  e.preventDefault();
};

// Klik di luar elemen
const hm = document.querySelector("#hamburger-menu");
const sb = document.querySelector("#search-button");
const sc = document.querySelector("#shopping-cart-button");

document.addEventListener("click", function (e) {
  if (!hm.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }

  if (!sb.contains(e.target) && !searchForm.contains(e.target)) {
    searchForm.classList.remove("active");
  }

  if (!sc.contains(e.target) && !shoppingCart.contains(e.target)) {
    shoppingCart.classList.remove("active");
  }
});

// Modal Box
const itemDetailModal = document.querySelector("#item-detail-modal");
const itemDetailButtons = document.querySelectorAll(".item-detail-button");

itemDetailButtons.forEach((btn) => {
  btn.onclick = (e) => {
    itemDetailModal.style.display = "flex";
    e.preventDefault();
  };
});

// klik tombol close modal
document.querySelector(".modal .close-icon").onclick = (e) => {
  itemDetailModal.style.display = "none";
  e.preventDefault();
};

// klik di luar modal
window.onclick = (e) => {
  if (e.target === itemDetailModal) {
    itemDetailModal.style.display = "none";
  }
};

//klik kontak kirim pesan
document
  .querySelector("#contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.querySelector("#nama").value;
    const phone = document.querySelector("#hp").value;
    const message = document.querySelector("#pesan").value;

    const waNumber = "6285641688238";

    const text = `Halo! Saya ingin memberi saran kepada anda.

Nama: ${name}
No HP: ${phone}
Pesan: ${message}
`;

    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  });

let cart = [];

// Tambah ke keranjang
function addToCart(name, price, image) {
  const existing = cart.find((item) => item.name === name);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({
      name,
      price,
      qty: 1,
      image,
    });
  }
  updateCart();
}

// Update isi keranjang
function updateCart() {
  const cartList = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  cartList.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const subtotal = item.price * item.qty;
    total += subtotal;

    const li = document.createElement("li");
    li.innerHTML = `
            <img src="${item.image}" width="45">
            <span>${item.name}</span>

            <div class="qty-control">
                <button onclick="changeQty(${index}, -1)">-</button>
                <span>${item.qty}</span>
                <button onclick="changeQty(${index}, 1)">+</button>
            </div>

            <strong>Rp ${subtotal.toLocaleString("id-ID")}</strong>
            <button class="delete-btn" onclick="removeItem(${index})">x</button>
        `;
    cartList.appendChild(li);
  });

  cartTotal.textContent = total.toLocaleString("id-ID");
}

// Ubah jumlah qty
function changeQty(index, amount) {
  cart[index].qty += amount;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  updateCart();
}

// Hapus item
function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

// =============================
// BUKA / TUTUP CART (INI BAGIAN UTAMANYA)
// =============================
document
  .getElementById("shopping-cart-button")
  .addEventListener("click", function (e) {
    e.preventDefault(); // biar gak ke atas
    document.getElementById("cart-box").classList.toggle("active");
  });

// =============================
// CHECKOUT WHATSAPP
// =============================
document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Keranjang kosong!");
    return;
  }

  const adminNumber = "6285641688238"; // GANTI

  let message = "Halo admin Hotwheels Garage! Saya ingin memesan:\n\n";
  let total = 0;

  cart.forEach((item, i) => {
    const subtotal = item.price * item.qty;
    total += subtotal;

    message += `${i + 1}. ${item.name} (${
      item.qty
    } pcs) - Rp ${subtotal.toLocaleString("id-ID")}\n`;
  });

  message += `\nTotal: Rp ${total.toLocaleString("id-ID")}\n\n`;
  message += "Nama:\nAlamat:\nPembayaran:\nMetode Pengiriman:\n";

  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${adminNumber}?text=${encoded}`, "_blank");
});

// =============================
// EVENT TOMBOL BELI SESUAI HTML KAMU
// =============================

// Convert "IDR 30K" -> 30000
function convertPrice(priceText) {
  priceText = priceText.replace("IDR", "").trim(); // hilangkan "IDR"
  if (priceText.includes("K")) {
    return parseInt(priceText.replace("K", "")) * 1000;
  }
  return parseInt(priceText.replace(/\D/g, ""));
}

document.querySelectorAll(".buy-button").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    e.preventDefault();

    const card = this.closest(".product-card");

    const name = card.querySelector("h3").textContent.trim();
    const image = card.querySelector("img").src;
    const imgElement = card.querySelector("img");

    // Ambil harga asli (sebelum diskon)
    const priceText = card
      .querySelector(".product-price")
      .childNodes[0].textContent.trim();
    const price = convertPrice(priceText);

    addToCart(name, price, image);
    flyToCart(imgElement);
  });
});

// =============================
// FLY TO CART ANIMATION
// =============================
function flyToCart(imgElement) {
  const cartBtn = document.getElementById("shopping-cart-button");
  const cartRect = cartBtn.getBoundingClientRect();
  const imgRect = imgElement.getBoundingClientRect();

  const clone = imgElement.cloneNode(true);
  clone.classList.add("fly-img");

  clone.style.left = imgRect.left + "px";
  clone.style.top = imgRect.top + "px";

  document.body.appendChild(clone);

  setTimeout(() => {
    clone.style.left = cartRect.left + "px";
    clone.style.top = cartRect.top + "px";
    clone.style.opacity = "0";
    clone.style.transform = "scale(0.2)";
  }, 50);

  setTimeout(() => {
    clone.remove();
  }, 700);
}

// ==============================
 // DATA MENU KANTINKU
 // ==============================
const foods = [
  {
    id: 1,
    name: "Kebab",
    cat: "Makanan",
    price: 15000,
    rating: "4.8",
    img: "kebab.jpeg",
  },
  {
    id: 2,
    name: "Chicken Burger",
    cat: "Makanan",
    price: 13000,
    rating: "4.9",
    img: "burger.jpeg",
  },
  {
    id: 3,
    name: "Siomay pentol Goreng",
    cat: "Camilan",
    price: 5000,
    rating: "4.8",
    img: "some.jpeg",
  },
  {
    id: 4,
    name: "Nasi goreng",
    cat: "Makanan",
    price: 15000,
    rating: "4.7",
    img: "nasi goreng.jpeg",
  },
  {
    id: 5,
    name: "Ice Coffee",
    cat: "Minuman",
    price: 10000,
    rating: "4.9",
    img: "kopi.jpeg",
  },
  {
    id: 6,
    name: "Mie pedas",
    cat: "Makanan",
    price: 12000,
    rating: "4.6",
    img: "mie pedas.jpeg",
  },
  {
    id: 7,
    name: "Mango Juice",
    cat: "Minuman",
    price: 12000,
    rating: "4.7",
    img: "jus mangga.jpeg",
  },
  {
    id: 8,
    name: "Ice matcha",
    cat: "Minuman",
    price: 13000,
    rating: "4.8",
    img: "matcha.jpeg",
  },
  {
    id: 9,
    name: "Mochi",
    cat: "Camilan",
    price: 8000,
    rating: "4.9",
    img: "mochi.jpeg",
  },
];

// ==============================
// STATE DAN FUNGSI UMUM
// ==============================
let category = "Semua";
const cart = {};

const rupiah = (number) =>
  "Rp" + number.toLocaleString("id-ID");

const getCartCount = () =>
  Object.values(cart).reduce(
    (total, quantity) => total + quantity,
    0
  );

function updateCartCount() {
  document.getElementById("count").textContent =
    getCartCount();
}

// ==============================
// MENAMPILKAN MENU
// ==============================
function render() {
  const searchInput = document.getElementById("search");
  const grid = document.getElementById("grid");
  const query = searchInput.value.toLowerCase().trim();

  const filteredFoods = foods.filter((food) => {
    const matchesCategory =
      category === "Semua" ||
      food.cat === category ||
      (category === "Makanan" && food.cat === "Nasi");

    const matchesSearch =
      food.name.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  if (filteredFoods.length === 0) {
    grid.innerHTML = "<p>Menu tidak ditemukan.</p>";
    return;
  }

  grid.innerHTML = filteredFoods
    .map(
      (food) => `
        <article class="card">
          <img
            src="${food.img}"
            alt="${food.name}"
            onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80';"
          />

          <div class="content">
            <h3>${food.name}</h3>

            <div class="meta">
              ⭐ ${food.rating}　·　⏱ 10-15 min
            </div>

            <div class="bottomrow">
              <span class="price">
                ${rupiah(food.price)}
              </span>

              <button
                class="add"
                onclick="add(${food.id})"
                aria-label="Tambah ${food.name}"
              >
                +
              </button>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

// ==============================
// FILTER KATEGORI DAN PENCARIAN
// ==============================
document.querySelectorAll("#cats button").forEach((button) => {
  button.addEventListener("click", () => {
    category = button.dataset.cat;

    document.querySelectorAll("#cats button").forEach((item) => {
      item.classList.toggle("active", item === button);
    });

    render();
  });
});

document.getElementById("search").addEventListener("input", render);

// ==============================
// KERANJANG: TAMBAH / KURANG MENU
// ==============================
function add(id) {
  cart[id] = (cart[id] || 0) + 1;

  renderCart();
  updateCartCount();
}

function update(id, amount) {
  if (!cart[id]) return;

  cart[id] += amount;

  if (cart[id] <= 0) {
    delete cart[id];
  }

  renderCart();
  updateCartCount();
}

// ==============================
// MENAMPILKAN ISI KERANJANG
// ==============================
function renderCart() {
  const itemsElement = document.getElementById("items");
  const totalElement = document.getElementById("total");
  const entries = Object.entries(cart);

  if (entries.length === 0) {
    itemsElement.innerHTML = `
      <p style="color: #7b857c; padding: 20px 0">
        Keranjang kosong, yuk pilih menu!
      </p>
    `;

    totalElement.textContent = rupiah(0);
    return;
  }

  itemsElement.innerHTML = entries
    .map(([id, quantity]) => {
      const food = foods.find(
        (item) => item.id === Number(id)
      );

      return `
        <div class="item">
          <img src="${food.img}" alt="${food.name}" />

          <div class="iteminfo">
            ${food.name}
            <small>
              ${rupiah(food.price * quantity)}
            </small>
          </div>

          <div class="qty">
            <button
              onclick="update(${id}, -1)"
              aria-label="Kurangi ${food.name}"
            >
              −
            </button>

            ${quantity}

            <button
              onclick="update(${id}, 1)"
              aria-label="Tambah ${food.name}"
            >
              +
            </button>
          </div>
        </div>
      `;
    })
    .join("");

  const total = entries.reduce((sum, [id, quantity]) => {
    const food = foods.find(
      (item) => item.id === Number(id)
    );

    return sum + food.price * quantity;
  }, 0);

  totalElement.textContent = rupiah(total);
}

// ==============================
// BUKA / TUTUP KERANJANG
// ==============================
function cartOpen(open = true) {
  document.getElementById("drawer")
    .classList.toggle("open", open);

  document.getElementById("shade")
    .classList.toggle("show", open);
}

// ==============================
// CHECKOUT MELALUI WHATSAPP
// ==============================
function checkout() {
  const entries = Object.entries(cart);

  if (entries.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  const rows = entries.map(([id, quantity]) => {
    const food = foods.find(
      (item) => item.id === Number(id)
    );

    return `${food.name} x${quantity} — ${rupiah(
      food.price * quantity
    )}`;
  });

  const total = entries.reduce((sum, [id, quantity]) => {
    const food = foods.find(
      (item) => item.id === Number(id)
    );

    return sum + food.price * quantity;
  }, 0);

  const message = `Halo Kantinku, saya mau pesan:
${rows.join("\n")}
Total: ${rupiah(total)}`;

  // Ganti nomor ini dengan nomor WhatsApp tenant.
  const whatsappNumber = "082358878157";

  window.open(
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`,
    "_blank"
  );
}

// ==============================
// INISIALISASI HALAMAN
// ==============================
render();
renderCart();
updateCartCount();
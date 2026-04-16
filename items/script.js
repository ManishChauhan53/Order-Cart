let products = [];
let filteredProducts = [];
let cartCount = 0;

const container = document.getElementById("productContainer");
const categoryFilter = document.getElementById("categoryFilter");
const searchInput = document.getElementById("searchInput");
const sortOption = document.getElementById("sortOption");

const loader = document.getElementById("loader");
const errorDiv = document.getElementById("error");

// Fetch Products
async function fetchProducts() {
  try {
    loader.style.display = "block";

    const res = await fetch("https://fakestoreapi.com/products");
    const data = await res.json();

    products = data;
    filteredProducts = data;

    renderProducts(products);
    populateCategories(products);

    loader.style.display = "none";
  } catch (err) {
    loader.style.display = "none";
    errorDiv.innerText = "Failed to load products!";
  }
}

// Render Products
function renderProducts(items) {
  container.innerHTML = "";

  items.forEach(p => {
    const col = document.createElement("div");
    col.className = "col-md-4 mb-4";

    col.innerHTML = `
      <div class="card h-100">
        <img src="${p.image}" class="card-img-top">
        <div class="card-body">
          <h6>${p.title}</h6>
          <p>$${p.price}</p>
          <p>${p.category}</p>
          <button class="btn btn-primary btn-sm" onclick="showDetails(${p.id})">View</button>
          <button class="btn btn-success btn-sm" onclick="addToCart()">Add to Cart</button>
        </div>
      </div>
    `;
    container.appendChild(col);
  });
}

// Categories
function populateCategories(items) {
  const categories = ["All", ...new Set(items.map(p => p.category))];

  categoryFilter.innerHTML = categories
    .map(c => `<option value="${c}">${c}</option>`)
    .join("");
}

// Filter
categoryFilter.addEventListener("change", () => {
  const value = categoryFilter.value;

  filteredProducts = value === "All"
    ? products
    : products.filter(p => p.category === value);

  renderProducts(filteredProducts);
});

// Search
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();

  const result = filteredProducts.filter(p =>
    p.title.toLowerCase().includes(keyword)
  );

  renderProducts(result);
});

// Sorting
sortOption.addEventListener("change", () => {
  let sorted = [...filteredProducts];

  if (sortOption.value === "low") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortOption.value === "high") {
    sorted.sort((a, b) => b.price - a.price);
  }

  renderProducts(sorted);
});

// Modal
function showDetails(id) {
  const p = products.find(x => x.id === id);

  document.getElementById("modalTitle").innerText = p.title;
  document.getElementById("modalDesc").innerText = p.description;
  document.getElementById("modalPrice").innerText = p.price;
  document.getElementById("modalRating").innerText = p.rating.rate;

  new bootstrap.Modal(document.getElementById("productModal")).show();
}

// Cart
function addToCart() {
  cartCount++;
  document.getElementById("cartCount").innerText = cartCount;
}

// Init
fetchProducts();
const data = [
  {
    name: "iPhone 14",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb"
  },
  {
    name: "Laptop",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
  },
  {
    name: "Headphones",
    category: "electronics",
    image: "https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aGVhZHBob25lfGVufDB8fDB8fHww"
  },
  
  {
    name: "T-Shirt",
    category: "fashion",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b"
  },
  {
    name: "Sneakers",
    category: "fashion",
    image: "https://www.campusshoes.com/cdn/shop/files/LEVEL_LEVEL_WHT-L.GRY_07_831c7a2c-ff1b-4011-9268-b11f984219c6.webp?v=1757580207"
  },
  {
    name: "Jacket",
    category: "fashion",
    image: "https://images.unsplash.com/photo-1548883354-94bcfe321cbb"
  },
  {
    name: "Rice Bag",
    category: "grocery",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c"
  },
  {
    name: "Olive Oil",
    category: "grocery",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d"
  }
];

const container = document.getElementById("products");
const search = document.getElementById("search");
const filter = document.getElementById("filter");

function showProducts(list) {
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = "<p>No products found 😢</p>";
    return;
  }

  list.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <h3>${item.name}</h3>
      <p class="category">${item.category}</p>
    `;

    container.appendChild(div);
  });
}

function updateUI() {
  const text = search.value.toLowerCase();
  const cat = filter.value;

  const result = data.filter(item => {
    return (
      item.name.toLowerCase().includes(text) &&
      (cat === "all" || item.category === cat)
    );
  });

  showProducts(result);
}

search.addEventListener("input", updateUI);
filter.addEventListener("change", updateUI);

showProducts(data);
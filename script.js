let cart = JSON.parse(localStorage.getItem("cart")) || [];

function loadProducts() {
  fetch("admin/products.json")
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("product-list");
      data.forEach(p => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
          <h3>${p.name}</h3>
          <p>₱${p.price}</p>
          <button onclick="addToCart(${p.id})">Add to Cart</button>
        `;
        list.appendChild(card);
      });
    });
}

function addToCart(id) {
  cart.push(id);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
}

function loadCart() {
  fetch("admin/products.json")
    .then(res => res.json())
    .then(products => {
      const container = document.getElementById("cart-items");
      let total = 0;

      cart.forEach(id => {
        const p = products.find(item => item.id === id);
        if (p) {
          total += p.price;
          const div = document.createElement("div");
          div.innerHTML = ${p.name} - ₱${p.price};
          container.appendChild(div);
        }
      });

      document.getElementById("cart-total").textContent = total;
    });
}

if (document.getElementById("product-list")) loadProducts();
if (document.getElementById("cart-items")) loadCart();

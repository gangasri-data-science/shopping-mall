const products = [
  {id:1, name:"Men Shoes", price:1200, img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400"},
  {id:2, name:"Women Heels", price:1500, img:"https://images.unsplash.com/photo-1528701800489-20be3c06d2c5?auto=format&fit=crop&w=400"},
  {id:3, name:"Kids Shoes", price:700, img:"https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=400"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts() {
  let html = "";
  products.forEach(p => {
    html += `
      <div class="card">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add</button>
      </div>`;
  });
  document.getElementById("productList").innerHTML = html;
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  document.getElementById("cartCount").innerText = cart.length;
}

function goToCart() {
  window.location.href = "cart.html";
}

function goToLogin() {
  window.location.href = "login.html";
}

displayProducts();
updateCartCount();

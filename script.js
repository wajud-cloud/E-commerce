const products = [
  { name: "Phone Holder", price: 3000.00, img: "images/Phone holder.jpg" },
  { name: "Headphones", price: 8000, img: "images/Headphones.jpg" },
  { name: "Charger", price: 2500, img: "images/Charger.jpg" },
  { name: "Ring Light", price: 12000, img: "images/Ring Light.jpg" },
  { name: "Screen Protector", price: 1900, img: "images/Screen Protector.jpg" },
  { name: "Television", price: 200000, img: "images/Television.jpg" },
  { name: "Playstation", price: 350000, img: "images/Playstation.jpg" },
  { name: "Clock", price: 6000, img: "images/Clock.jpg" },
  { name: "Backwood", price: 15000, img: "images/Backwood.jpg" },
  { name: "Hair Dryer", price: 9000, img: "images/Hair Dryer.jpg" },
  { name: "Towel", price: 5000, img: "images/Towel.jpg" },
  { name: "Vases", price: 4000, img:"images/vases.jpg" },
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(price, name) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ name, price, quantity: 1 });
  }
  saveCart();
  updateCart();
}

function updateCart() {
  const cartItemsEl = document.getElementById('cartItems');
  const cartCountEl = document.querySelector('.cart-count');
  const cartTotalEl = document.getElementById('cartTotal');

  cartItemsEl.innerHTML = '';
  let total = 0;
  let count = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;
    count += item.quantity;

    const div = document.createElement('div');
    div.innerHTML = `
      ${item.name} - ₦${item.price.toLocaleString('en-NG', { minimumFractionDigits: 2 })} x ${item.quantity}
      <button onclick="increaseQty(${index})">+</button>
      <button onclick="decreaseQty(${index})">-</button>
      <button onclick="removeItem(${index})">🗑</button>
    `;
    cartItemsEl.appendChild(div);
  });

  cartCountEl.textContent = count;
  cartTotalEl.textContent = `₦${total.toLocaleString('en-NG', { minimumFractionDigits: 2 })}`;

  document.getElementById('cartBox').style.display = cart.length > 0 ? 'flex' : 'none';
}

function increaseQty(index) {
  cart[index].quantity++;
  saveCart();
  updateCart();
}

function decreaseQty(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity--;
  } else {
    cart.splice(index, 1);
  }
  saveCart();
  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  updateCart();
}

function toggleCart() {
  const cartBox = document.getElementById('cartBox');
  if (cartBox.style.display === 'flex') {
    cartBox.style.display = 'none';
  } else {
    updateCart();
    cartBox.style.display = 'flex';
  }
}

function loadProducts(productList = products) {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = '';
  productList.forEach(product => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₦${product.price.toLocaleString('en-NG', { minimumFractionDigits: 2 })}</p>
      <button onclick="addToCart(${product.price}, '${product.name}')">Add to Cart</button>
    `;
    grid.appendChild(div);
  });
}

function filterProducts() {
  const query = document.getElementById('search').value.toLowerCase();
  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(query)
  );
  loadProducts(filtered);
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const confirmCheckout = confirm("Do you want to proceed to checkout?");
  if (confirmCheckout) {
    alert("Thank you for your order! We’ll contact you shortly.");
    cart = [];
    saveCart();
    updateCart();
  }
}

// Init
loadProducts();
updateCart();
// List of plants
const products = [
  { id: 1, name: "Snake Plant", price: 299 },
  { id: 2, name: "Peace Lily", price: 349 },
  { id: 3, name: "Spider Plant", price: 199 },
  { id: 4, name: "ZZ Plant", price: 399 },
  { id: 5, name: "Aloe Vera", price: 249 },
  { id: 6, name: "Areca Palm", price: 499 }
];

let cartCount = 0;

// Show products on the page
const container = document.getElementById("products");
container.innerHTML = products
  .map(
    (p) => `
    <div class="card">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart()">Add to Cart</button>
    </div>
  `
  )
  .join("");

// When user clicks Add to Cart
function addToCart() {
  cartCount++;
  document.getElementById("cartCount").innerText = cartCount;
}

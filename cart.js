let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart() {
  const list = document.getElementById("cartList");
  list.innerHTML = "";

  cart.forEach((item, index) => {
    list.innerHTML += `
      <div class="card">
        <h3>${item.name}</h3>
        <p>Price: RM ${item.price}</p>
        <p>Quantity: 
          <input type="number" value="${item.quantity}" 
          onchange="updateQuantity(${index}, this.value)">
        </p>
        <button onclick="deleteItem(${index})">Delete</button>
      </div>
    `;
  });
}

function updateQuantity(index, qty) {
  cart[index].quantity = parseInt(qty);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Quantity updated!");
}

function deleteItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
  alert("Product deleted successfully!");
}

function calculateTotal() {
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.quantity;
  });

  document.getElementById("totalPrice").innerText =
    "Total Price: RM " + total.toFixed(2);
}

displayCart();
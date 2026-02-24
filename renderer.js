let cart = JSON.parse(localStorage.getItem("cart")) || [];
async function loadProducts() {
    const brand = document.getElementById("brandInput").value;
    const response = await fetch(
        `http://makeup-api.herokuapp.com/api/v1/products.json?brand=${brand}`
    );
    const data = await response.json();
    const list = document.getElementById("productList");
    if (!list) return;

    list.innerHTML = "";

    data.slice(0, 10).forEach(product => {

        const price = parseFloat(product.price) || 0;
        const rating = product.rating || "No rating";

        list.innerHTML += `
            <div class="card">
                <img src="${product.image_link}" width="120">
                <h3>${product.name}</h3>
                <p><strong>Brand:</strong> ${product.brand}</p>
                <p><strong>Price:</strong> RM ${price.toFixed(2)}</p>
                <p><strong>Rating:</strong> ${rating}</p>
                <a href="${product.product_link}" target="_blank">
                    View Product
                </a><br><br>
                <button onclick='addToCart("${product.name.replace(/'/g, "")}", ${price})'>
                    Add to Cart
                </button>
            </div>
        `;
    });

    const ratedProducts = data.filter(p => p.rating);
    if (ratedProducts.length > 0) {
        const highest = ratedProducts.reduce((max, product) =>
            product.rating > max.rating ? product : max
        );
        document.getElementById("highestRated").innerText =
            "Highest Rated Product: " + highest.name;
    }
}
function addToCart(name, price) {

    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity += 1; 
    } else {
        cart.push({
            name: name,
            price: parseFloat(price) || 0,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    const message = document.getElementById("message");
    if (message) {
        message.innerText = "Product added successfully!";
    }
}
function displayCart() {
    const list = document.getElementById("cartList");
    if (!list) return;

    list.innerHTML = "";

    cart.forEach((item, index) => {

        const price = parseFloat(item.price) || 0;
        const quantity = parseInt(item.quantity) || 1;

        list.innerHTML += `
            <div class="card">
                <h3>${item.name}</h3>
                <p>Price: RM ${price.toFixed(2)}</p>
                <p>
                    Quantity:
                    <input type="number" min="1"
                        value="${quantity}"
                        onchange="updateQuantity(${index}, this.value)">
                </p>
                <button onclick="deleteItem(${index})">
                    Remove
                </button>
            </div>
        `;
    });
    calculateTotal();
}
function updateQuantity(index, qty) {

    const newQty = parseInt(qty) || 1;

    cart[index].quantity = newQty < 1 ? 1 : newQty;

    localStorage.setItem("cart", JSON.stringify(cart));
    calculateTotal();
}
function deleteItem(index) {

    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}
function calculateTotal() {

    let total = 0;

    cart.forEach(item => {
        const price = parseFloat(item.price) || 0;
        const quantity = parseInt(item.quantity) || 1;

        total += price * quantity;
    });

    const totalDisplay = document.getElementById("totalPrice");
    if (totalDisplay) {
        totalDisplay.innerText =
            "Total Price: RM " + total.toFixed(2);
    }
}
function filterBudget() {

    const budget = parseFloat(
        document.getElementById("budgetInput").value
    );

    const list = document.getElementById("cartList");
    if (!list) return;

    if (isNaN(budget)) {
        list.innerHTML = "<p>Please enter a valid budget.</p>";
        return;
    }
    list.innerHTML = "";

    const filtered = cart.filter(item =>
        (item.price * item.quantity) <= budget
    );

    filtered.forEach(item => {
        list.innerHTML += `
            <div class="card">
                <h3>${item.name}</h3>
                <p>Total: RM ${(item.price * item.quantity).toFixed(2)}</p>
            </div>
        `;
    });

    if (filtered.length === 0) {
        list.innerHTML = "<p>No products within this budget.</p>";
    }
}
displayCart();
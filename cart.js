const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");
const clearCart = document.getElementById("clearCart");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart() {

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <h2 style="text-align:center;">
                🛒 Your cart is empty
            </h2>
        `;

        totalPrice.innerHTML = "Total : ₹0";

        return;

    }

    cart.forEach((product, index) => {

        total += product.price;

        cartItems.innerHTML += `

        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p class="price">₹${product.price}</p>

                <button class="buy-btn" onclick="removeItem(${index})">

                    Remove

                </button>

            </div>

        </div>

        `;

    });

    totalPrice.innerHTML = `Total : ₹${total}`;

}

function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}

clearCart.addEventListener("click", () => {

    const confirmDelete = confirm("Are you sure you want to clear the cart?");

    if (confirmDelete) {

        localStorage.removeItem("cart");

        cart = [];

        displayCart();

    }

});

displayCart();
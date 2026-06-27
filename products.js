const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 2999,
        image: "https://picsum.photos/300?random=1"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 4999,
        image: "https://picsum.photos/300?random=2"
    },
    {
        id: 3,
        name: "Gaming Mouse",
        price: 1499,
        image: "https://picsum.photos/300?random=3"
    },
    {
        id: 4,
        name: "Mechanical Keyboard",
        price: 3499,
        image: "https://picsum.photos/300?random=4"
    },
    {
        id: 5,
        name: "Bluetooth Speaker",
        price: 2599,
        image: "https://picsum.photos/300?random=5"
    },
    {
        id: 6,
        name: "Laptop Backpack",
        price: 1899,
        image: "https://picsum.photos/300?random=6"
    }
];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");

function displayProducts(items) {

    productGrid.innerHTML = "";

    items.forEach(product => {

        productGrid.innerHTML += `

        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p class="price">₹${product.price}</p>

                <button class="buy-btn" onclick="addToCart(${product.id})">

                    Add to Cart

                </button>

            </div>

        </div>

        `;

    });

}

displayProducts(products);

searchInput.addEventListener("keyup", () => {

    const keyword = searchInput.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(keyword)
    );

    displayProducts(filtered);

});

function addToCart(id) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const product = products.find(product => product.id === id);

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("✅ Product added to cart!");

}
/* =======================
   PRODUCTS DATA (LOCAL)
======================= */
const products = [
    { name: "Saffron Night Cream 20g", price: 450, category: "Cream", image: "images/cream1.jpg" },
    { name: "Saffron Night Cream 50g", price: 950, category: "Cream", image: "images/cream2.jpg" },
    { name: "Saffron Glass Gel 20g", price: 420, category: "Cream", image: "images/cream3.jpg" },
    { name: "Saffron Glass Gel 50g", price: 780, category: "Cream", image: "images/cream4.jpg" },
    { name: "Makeup Day Cream", price: 450, category: "Cream", image: "images/cream5.jpg" },

    { name: "Saffron Toner", price: 430, category: "Toner", image: "images/toner1.jpg" },
    { name: "Rice Toner", price: 430, category: "Toner", image: "images/toner2.jpg" },
    { name: "Pimple Toner", price: 430, category: "Toner", image: "images/toner3.jpg" },

    { name: "Sunscreen", price: 490, category: "Cream", image: "images/cream6.jpg" },
    { name: "Underarm Cream", price: 490, category: "Cream", image: "images/cream7.jpg" },
    { name: "Eye Cream", price: 490, category: "Cream", image: "images/cream8.jpg" },
    { name: "Spot Cream 20g", price: 450, category: "Cream", image: "images/cream9.jpg" },
    { name: "Spot Cream 50g", price: 950, category: "Cream", image: "images/cream10.jpg" },

    { name: "Rose Scrub", price: 250, category: "Scrub", image: "images/scrub1.jpg" },
    { name: "Coffee Scrub", price: 250, category: "Scrub", image: "images/scrub2.jpg" },
    { name: "Green Tea Scrub 100g", price: 250, category: "Scrub", image: "images/scrub3.jpg" },
    { name: "Green Tea Scrub 200g", price: 450, category: "Scrub", image: "images/scrub4.jpg" },

    { name: "Charcoal Mask", price: 390, category: "Pack", image: "images/mask1.jpg" },
    { name: "Mango Massage Cream", price: 350, category: "Cream", image: "images/cream11.jpg" },

    { name: "Facewash", price: 550, category: "Cream", image: "images/facewash.jpg" },
    { name: "Milk Soap", price: 540, category: "Soap", image: "images/soap1.jpg" },

    { name: "Lip Balm", price: 250, category: "Cream", image: "images/lip1.jpg" },
    { name: "Lip Scrub", price: 200, category: "Scrub", image: "images/lip2.jpg" },

    { name: "Pimple Soap", price: 450, category: "Soap", image: "images/soap2.jpg" },
    { name: "Charcoal Soap", price: 480, category: "Soap", image: "images/soap3.jpg" },

    { name: "Body Lotion", price: 450, category: "Cream", image: "images/body1.jpg" },
    { name: "Body Cream", price: 490, category: "Cream", image: "images/body2.jpg" },

    { name: "Hair Oil 100ml", price: 330, category: "Hair Oil", image: "images/hair1.jpg" },
    { name: "Hair Oil 200ml", price: 500, category: "Hair Oil", image: "images/hair2.jpg" },
    { name: "Hair Pack", price: 450, category: "Hair Oil", image: "images/hair3.jpg" },
    { name: "Long Hair Oil", price: 790, category: "Hair Oil", image: "images/hair4.jpg" },

    { name: "Thanaka Pack", price: 450, category: "Pack", image: "images/pack1.jpg" },
    { name: "Rose Pack 100g", price: 250, category: "Pack", image: "images/pack2.jpg" },
    { name: "Rose Pack 200g", price: 450, category: "Pack", image: "images/pack3.jpg" },
    { name: "Pimple Pack 100g", price: 190, category: "Pack", image: "images/pack4.jpg" },
    { name: "Pimple Pack 200g", price: 380, category: "Pack", image: "images/pack5.jpg" },
    { name: "Ubtan Pack 100g", price: 250, category: "Pack", image: "images/pack6.jpg" },
    { name: "Ubtan Pack 200g", price: 450, category: "Pack", image: "images/pack7.jpg" },

    { name: "Saffron Serum", price: 550, category: "Serum", image: "images/serum1.jpg" },
    { name: "Hair Serum", price: 570, category: "Serum", image: "images/serum2.jpg" },

    { name: "Hibiscus Shampoo", price: 350, category: "Hair Oil", image: "images/shampoo.jpg" },

    { name: "Beetroot Powder", price: 280, category: "Powder", image: "images/powder1.jpg" },
    { name: "Moringa Powder", price: 120, category: "Powder", image: "images/powder2.jpg" },
    { name: "Henna Powder", price: 120, category: "Powder", image: "images/powder3.jpg" }

];
/* =======================
   CART SYSTEM
======================= */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartCount = document.getElementById("cartCount");
const productContainer = document.getElementById("productContainer");

/* UPDATE CART */
function updateCart() {
    localStorage.setItem("cart", JSON.stringify(cart));

    if (cartCount) {
        cartCount.innerText = cart.length;
    }
}

/* ADD TO CART (FIXED) */
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCart();
    alert(product.name + " added to cart!");
}

/* REMOVE FROM CART */
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
    loadCart();
}

/* =======================
   SHOW PRODUCTS
======================= */
function loadProducts(category = "All") {
    if (!productContainer) return;

    productContainer.innerHTML = "";

    let filtered = category === "All"
        ? products
        : products.filter(p => p.category === category);

    filtered.forEach(p => {
        const div = document.createElement("div");
        div.className = "bg-white shadow rounded p-4";

        div.innerHTML = `
            <img src="${p.image}" class="rounded h-40 w-full object-cover">
            <h3 class="font-bold mt-2">${p.name}</h3>
            <p class="text-gray-600">৳${p.price}</p>

            <button onclick="addToCart(${p.id})"
                class="mt-3 bg-green-700 text-white px-4 py-2 w-full rounded">
                Add to Cart
            </button>
        `;

        productContainer.appendChild(div);
    });
}

/* =======================
   CATEGORY FILTER
======================= */
function loadCategories() {
    const container = document.getElementById("categoryButtons");
    if (!container) return;

    const categories = ["All", ...new Set(products.map(p => p.category))];

    container.innerHTML = "";

    categories.forEach(cat => {
        const btn = document.createElement("button");
        btn.innerText = cat;

        btn.className = "px-3 py-1 bg-gray-200 rounded hover:bg-green-500 hover:text-white";

        btn.onclick = () => loadProducts(cat);

        container.appendChild(btn);
    });
}

/* =======================
   CART PAGE
======================= */
function loadCart() {
    const cartItemsContainer = document.getElementById("cartItems");
    const totalPriceElement = document.getElementById("totalPrice");

    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = "<p>Your cart is empty</p>";
        totalPriceElement.innerText = 0;
        return;
    }

    cart.forEach(item => {
        total += item.price;

        const div = document.createElement("div");
        div.className = "flex justify-between items-center bg-white p-3 shadow rounded mb-2";

        div.innerHTML = `
            <div>
                <h4 class="font-bold">${item.name}</h4>
                <p>৳${item.price}</p>
            </div>
            <button onclick="removeFromCart(${item.id})" class="text-red-600">
                Delete
            </button>
        `;

        cartItemsContainer.appendChild(div);
    });

    totalPriceElement.innerText = total;
}

/* =======================
   INIT
======================= */
updateCart();
loadCategories();
loadProducts();
loadCart();
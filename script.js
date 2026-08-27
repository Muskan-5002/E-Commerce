/* =========================
   PRODUCT DATA
========================= */

const products = [

    {
        id: 1,
        name: "Aero Wireless Headphones",
        category: "Audio",
        price: 79,
        rating: 4.8,
        badge: "Best Seller",
        icon: "🎧"
    },

    {
        id: 2,
        name: "Pulse Smartwatch",
        category: "Wearables",
        price: 129,
        rating: 4.7,
        badge: "New",
        icon: "⌚"
    },

    {
        id: 3,
        name: "Orbit Mechanical Keyboard",
        category: "Workspace",
        price: 99,
        rating: 4.9,
        badge: "Top Rated",
        icon: "⌨️"
    },

    {
        id: 4,
        name: "Nova Desk Lamp",
        category: "Workspace",
        price: 45,
        rating: 4.6,
        badge: "Popular",
        icon: "💡"
    },

    {
        id: 5,
        name: "Drift Everyday Backpack",
        category: "Lifestyle",
        price: 68,
        rating: 4.8,
        badge: "Popular",
        icon: "🎒"
    },

    {
        id: 6,
        name: "Flux Portable Speaker",
        category: "Audio",
        price: 59,
        rating: 4.5,
        badge: "Sale",
        icon: "🔊"
    }

];


/* =========================
   CART & WISHLIST
========================= */

let cart =
    JSON.parse(
        localStorage.getItem(
            "shopsphere-cart"
        )
    ) || [];


let wishlist =
    JSON.parse(
        localStorage.getItem(
            "shopsphere-wishlist"
        )
    ) || [];


/* =========================
   ROUTER
========================= */

const app =
    document.getElementById("app");


function router() {

    const path =
        window.location.pathname;


    if (
        path === "/" ||
        path === "/index.html"
    ) {

        showHome();

    }

    else if (path === "/shop") {

        showShop();

    }

    else if (path === "/about") {

        showAbout();

    }

    else if (path === "/cart") {

        showCart();

    }

    else {

        showHome();

    }

    updateCartCount();

}


function navigate(path) {

    history.pushState(
        {},
        "",
        path
    );

    router();

    window.scrollTo(
        0,
        0
    );
}


document.addEventListener(
    "click",
    event => {

        const link =
            event.target.closest(
                "[data-link]"
            );

        if (!link) return;

        event.preventDefault();

        navigate(
            link.getAttribute("href")
        );

    }
);


window.addEventListener(
    "popstate",
    router
);


/* =========================
   HOME
========================= */

function showHome() {

    app.innerHTML = `

        <section class="hero">

            <div class="hero-container">

                <div>

                    <span class="hero-badge">
                        ✨ NEW COLLECTION 2026
                    </span>

                    <p class="small-title">
                        CURATED TECH & LIFESTYLE
                    </p>

                    <h1>
                        Better products.
                        <br>
                        <span class="gradient-text">
                            Smarter shopping.
                        </span>
                    </h1>

                    <p class="hero-description">

                        Discover modern products
                        designed to make your everyday
                        life simpler, better and smarter.

                    </p>


                    <div class="buttons">

                        <a
                            href="/shop"
                            data-link
                            class="btn btn-primary">

                            Explore Collection

                        </a>

                        <a
                            href="/about"
                            data-link
                            class="btn btn-secondary">

                            Learn More →

                        </a>

                    </div>


                    <div class="stats">

                        <div>
                            <strong>500+</strong>
                            <span>Products</span>
                        </div>

                        <div>
                            <strong>4.8★</strong>
                            <span>Rating</span>
                        </div>

                        <div>
                            <strong>10K+</strong>
                            <span>Customers</span>
                        </div>

                    </div>

                </div>


                <div class="hero-visual">

                    <div class="floating-card card-one">
                        🎧 Premium Audio
                        <small>
                            Top quality products
                        </small>
                    </div>

                    <div class="hero-product">
                        🎧
                    </div>

                    <div class="floating-card card-two">
                        ⭐ 4.9
                        <small>
                            Customer rating
                        </small>
                    </div>

                </div>

            </div>

        </section>


        <!-- OFFER -->

        <section class="special-offer">

            <div>

                <p>
                    LIMITED TIME OFFER
                </p>

                <h2>
                    Save up to 30%
                </h2>

                <p>
                    Upgrade your everyday essentials
                    without breaking the budget.
                </p>

            </div>

            <div class="offer-code">

                <small>
                    USE CODE
                </small>

                <strong>
                    SMART30
                </strong>

            </div>

        </section>


        <!-- TRENDING -->

        <section class="section">

            <div class="section-heading">

                <span class="small-title">
                    EDITOR'S PICKS
                </span>

                <h2>
                    Trending Products
                </h2>

                <p>
                    Products our customers are loving.
                </p>

            </div>

            <div
                id="homeProducts"
                class="product-grid">
            </div>

        </section>


        <!-- REVIEWS -->

        <section class="reviews">

            <div class="section-heading"
                 style="max-width:1150px;margin:auto;">

                <span class="small-title">
                    CUSTOMER LOVE
                </span>

                <h2>
                    What Customers Say
                </h2>

            </div>


            <div class="review-grid">

                <div class="review">

                    <div class="review-stars">
                        ★★★★★
                    </div>

                    <p>
                        "The products are simple,
                        useful and the shopping experience
                        is really smooth."
                    </p>

                    <div class="reviewer">

                        <div class="avatar">
                            A
                        </div>

                        <div>
                            <strong>
                                Ananya
                            </strong>

                            <small>
                                Verified Customer
                            </small>
                        </div>

                    </div>

                </div>


                <div class="review">

                    <div class="review-stars">
                        ★★★★★
                    </div>

                    <p>
                        "Loved the clean design and
                        the product selection. Everything
                        was easy to find."
                    </p>

                    <div class="reviewer">

                        <div class="avatar">
                            R
                        </div>

                        <div>
                            <strong>
                                Rahul
                            </strong>

                            <small>
                                Verified Customer
                            </small>
                        </div>

                    </div>

                </div>


                <div class="review">

                    <div class="review-stars">
                        ★★★★★
                    </div>

                    <p>
                        "A very simple and pleasant
                        shopping experience."
                    </p>

                    <div class="reviewer">

                        <div class="avatar">
                            S
                        </div>

                        <div>
                            <strong>
                                Simran
                            </strong>

                            <small>
                                Verified Customer
                            </small>
                        </div>

                    </div>

                </div>

            </div>

        </section>


        <!-- NEWSLETTER -->

        <section class="newsletter">

            <span class="small-title">
                STAY UPDATED
            </span>

            <h2>
                Get product updates
            </h2>

            <p>
                Subscribe for new products and offers.
            </p>

            <form
                id="newsletterForm"
                class="newsletter-form">

                <input
                    type="email"
                    id="emailInput"
                    placeholder="Enter your email"
                    required>

                <button
                    class="btn btn-primary">

                    Subscribe

                </button>

            </form>

        </section>

    `;


    displayProducts(
        products.slice(0, 4),
        "homeProducts"
    );


    setupNewsletter();

}


/* =========================
   SHOP
========================= */

function showShop() {

    app.innerHTML = `

        <section class="section">

            <div class="section-heading">

                <span class="small-title">
                    OUR COLLECTION
                </span>

                <h2>
                    Shop All Products
                </h2>

                <p>
                    Find your next everyday favorite.
                </p>

            </div>


            <div class="category-buttons">

                <button
                    class="category-btn active"
                    data-category="all">

                    All

                </button>

                <button
                    class="category-btn"
                    data-category="Audio">

                    🎧 Audio

                </button>

                <button
                    class="category-btn"
                    data-category="Wearables">

                    ⌚ Wearables

                </button>

                <button
                    class="category-btn"
                    data-category="Workspace">

                    💻 Workspace

                </button>

                <button
                    class="category-btn"
                    data-category="Lifestyle">

                    🎒 Lifestyle

                </button>

            </div>


            <div class="filters">

                <div class="search-box">

                    🔍

                    <input
                        id="searchInput"
                        type="search"
                        placeholder="Search products...">

                </div>


                <select id="categoryFilter">

                    <option value="all">
                        All Categories
                    </option>

                    <option value="Audio">
                        Audio
                    </option>

                    <option value="Wearables">
                        Wearables
                    </option>

                    <option value="Workspace">
                        Workspace
                    </option>

                    <option value="Lifestyle">
                        Lifestyle
                    </option>

                </select>


                <select id="sortFilter">

                    <option value="default">
                        Sort By
                    </option>

                    <option value="low">
                        Price: Low to High
                    </option>

                    <option value="high">
                        Price: High to Low
                    </option>

                    <option value="rating">
                        Highest Rated
                    </option>

                </select>

            </div>


            <div
                id="shopProducts"
                class="product-grid">
            </div>

        </section>

    `;


    displayProducts(
        products,
        "shopProducts"
    );


    setupShopFilters();

}


/* =========================
   PRODUCT DISPLAY
========================= */

function displayProducts(
    list,
    containerId
) {

    const container =
        document.getElementById(
            containerId
        );


    if (!container) return;


    container.innerHTML = "";


    if (list.length === 0) {

        container.innerHTML = `

            <div class="empty">

                <h3>
                    No products found
                </h3>

                <p>
                    Try another search or category.
                </p>

            </div>

        `;

        return;
    }


    list.forEach(product => {

        const liked =
            wishlist.includes(
                product.id
            );


        const card =
            document.createElement(
                "article"
            );


        card.className =
            "product-card";


        card.innerHTML = `

            <div class="product-image">

                <span class="product-icon">
                    ${product.icon}
                </span>

                <span class="badge">
                    ${product.badge}
                </span>

                <button
                    class="wishlist-btn
                    ${liked ? "active" : ""}"
                    onclick="toggleWishlist(
                        ${product.id}
                    )">

                    ${liked ? "♥" : "♡"}

                </button>

            </div>


            <div class="product-info">

                <small>
                    ${product.category}
                </small>

                <h3 class="product-name">
                    ${product.name}
                </h3>

                <div class="rating">
                    ⭐ ${product.rating}
                </div>

                <div class="product-bottom">

                    <span class="price">
                        $${product.price}
                    </span>

                    <button
                        class="add-btn"
                        onclick="addToCart(
                            ${product.id}
                        )">

                        Add to Cart

                    </button>

                </div>

            </div>

        `;


        container.appendChild(card);

    });

}


/* =========================
   SHOP FILTERS
========================= */

function setupShopFilters() {

    const search =
        document.getElementById(
            "searchInput"
        );

    const category =
        document.getElementById(
            "categoryFilter"
        );

    const sort =
        document.getElementById(
            "sortFilter"
        );


    function applyFilters() {

        const searchValue =
            search.value
                .toLowerCase()
                .trim();


        let result =
            products.filter(product => {

                const searchMatch =
                    product.name
                        .toLowerCase()
                        .includes(
                            searchValue
                        );


                const categoryMatch =
                    category.value === "all" ||
                    product.category ===
                    category.value;


                return (
                    searchMatch &&
                    categoryMatch
                );

            });


        if (sort.value === "low") {

            result.sort(
                (a,b) =>
                    a.price - b.price
            );

        }


        if (sort.value === "high") {

            result.sort(
                (a,b) =>
                    b.price - a.price
            );

        }


        if (sort.value === "rating") {

            result.sort(
                (a,b) =>
                    b.rating - a.rating
            );

        }


        displayProducts(
            result,
            "shopProducts"
        );

    }


    search.addEventListener(
        "input",
        applyFilters
    );

    category.addEventListener(
        "change",
        applyFilters
    );

    sort.addEventListener(
        "change",
        applyFilters
    );


    document
        .querySelectorAll(
            ".category-btn"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    document
                        .querySelectorAll(
                            ".category-btn"
                        )
                        .forEach(btn =>
                            btn.classList
                                .remove(
                                    "active"
                                )
                        );


                    button.classList
                        .add("active");


                    category.value =
                        button.dataset.category;


                    applyFilters();

                }
            );

        });

}


/* =========================
   CART
========================= */

function addToCart(id) {

    const product =
        products.find(
            item =>
                item.id === id
        );


    const existing =
        cart.find(
            item =>
                item.id === id
        );


    if (existing) {

        existing.quantity++;

    }

    else {

        cart.push({

            ...product,

            quantity: 1

        });

    }


    saveCart();

    updateCartCount();

    alert(
        `${product.name} added to cart!`
    );

}


function removeFromCart(id) {

    cart =
        cart.filter(
            item =>
                item.id !== id
        );


    saveCart();

    showCart();

    updateCartCount();

}


function changeQuantity(
    id,
    change
) {

    const item =
        cart.find(
            product =>
                product.id === id
        );


    if (!item) return;


    item.quantity += change;


    if (item.quantity <= 0) {

        removeFromCart(id);

        return;

    }


    saveCart();

    showCart();

    updateCartCount();

}


function updateCartCount() {

    const count =
        cart.reduce(
            (total,item) =>
                total + item.quantity,
            0
        );


    const element =
        document.getElementById(
            "cartCount"
        );


    if (element) {

        element.textContent =
            count;

    }

}


function saveCart() {

    localStorage.setItem(
        "shopsphere-cart",
        JSON.stringify(cart)
    );

}


/* =========================
   CART PAGE
========================= */

function showCart() {

    app.innerHTML = `

        <section class="cart-section">

            <div class="section-heading">

                <span class="small-title">
                    YOUR BAG
                </span>

                <h2>
                    Shopping Cart
                </h2>

            </div>


            <div id="cartContainer">
            </div>

        </section>

    `;


    const container =
        document.getElementById(
            "cartContainer"
        );


    if (cart.length === 0) {

        container.innerHTML = `

            <div class="empty">

                <h2>
                    Your cart is empty 🛒
                </h2>

                <p>
                    Add some products from our collection.
                </p>

                <br>

                <a
                    href="/shop"
                    data-link
                    class="btn btn-primary">

                    Start Shopping

                </a>

            </div>

        `;

        return;
    }


    cart.forEach(item => {

        const element =
            document.createElement(
                "div"
            );


        element.className =
            "cart-item";


        element.innerHTML = `

            <div class="cart-icon">
                ${item.icon}
            </div>


            <div>

                <small>
                    ${item.category}
                </small>

                <h3>
                    ${item.name}
                </h3>

                <button
                    class="remove-btn"
                    onclick="removeFromCart(
                        ${item.id}
                    )">

                    Remove

                </button>

            </div>


            <div class="quantity">

                <button
                    onclick="changeQuantity(
                        ${item.id},
                        -1
                    )">

                    −

                </button>

                <span>
                    ${item.quantity}
                </span>

                <button
                    onclick="changeQuantity(
                        ${item.id},
                        1
                    )">

                    +

                </button>

            </div>


            <strong>

                $${(
                    item.price *
                    item.quantity
                ).toFixed(2)}

            </strong>

        `;


        container.appendChild(
            element
        );

    });

}


/* =========================
   WISHLIST
========================= */

function toggleWishlist(id) {

    if (
        wishlist.includes(id)
    ) {

        wishlist =
            wishlist.filter(
                item => item !== id
            );

    }

    else {

        wishlist.push(id);

    }


    localStorage.setItem(
        "shopsphere-wishlist",
        JSON.stringify(wishlist)
    );


    if (
        window.location.pathname ===
        "/shop"
    ) {

        setupShopFilters();

        const search =
            document.getElementById(
                "searchInput"
            );

        if (search) {

            search.dispatchEvent(
                new Event("input")
            );

        }

    }

}


/* =========================
   ABOUT
========================= */

function showAbout() {

    app.innerHTML = `

        <section class="about">

            <span class="small-title">
                ABOUT SHOPSPHERE
            </span>

            <h1>
                Simple shopping.
                <br>
                Better experience.
            </h1>

            <p>

                ShopSphere is a modern e-commerce
                product catalog designed to provide
                a simple, responsive and user-friendly
                shopping experience.

            </p>

            <br>

            <a
                href="/shop"
                data-link
                class="btn btn-primary">

                Explore Products

            </a>

        </section>

    `;

}


/* =========================
   NEWSLETTER
========================= */

function setupNewsletter() {

    const form =
        document.getElementById(
            "newsletterForm"
        );


    if (!form) return;


    form.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const email =
                document.getElementById(
                    "emailInput"
                ).value;


            alert(
                `Thanks! Updates will be sent to ${email}.`
            );


            form.reset();

        }
    );

}


/* =========================
   DARK MODE
========================= */

const themeToggle =
    document.getElementById(
        "themeToggle"
    );


const savedTheme =
    localStorage.getItem(
        "shopsphere-theme"
    );


if (
    savedTheme === "dark"
) {

    document.body.classList.add(
        "dark"
    );

    themeToggle.textContent =
        "☀️";

}


themeToggle.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "dark"
        );


        const dark =
            document.body.classList.contains(
                "dark"
            );


        themeToggle.textContent =
            dark
                ? "☀️"
                : "🌙";


        localStorage.setItem(
            "shopsphere-theme",
            dark
                ? "dark"
                : "light"
        );

    }
);


/* =========================
   BACK TO TOP
========================= */

const topButton =
    document.getElementById(
        "topButton"
    );


window.addEventListener(
    "scroll",
    () => {

        if (
            window.scrollY > 400
        ) {

            topButton.style.display =
                "block";

        }

        else {

            topButton.style.display =
                "none";

        }

    }
);


topButton.addEventListener(
    "click",
    () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
);


/* =========================
   START APP
========================= */

router();

updateCartCount();
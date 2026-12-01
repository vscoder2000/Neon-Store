document.addEventListener("DOMContentLoaded", () => {
    const navHTML = `
        <nav class="glass-nav">
            <a href="../main/index.html" class="nav-logo">NEON // STORE</a>
            <ul class="nav-links">
                <li><a href="../main/index.html">Home</a></li>
                <li><a href="../boys/boys.html">Boys</a></li>
                <li><a href="../girls/girls.html">Girls</a></li>
                <li><a href="../about/about.html">Lookbook</a></li>
                <li>
                    <a href="../cart/cart.html" class="cart-pill">
                        🛒 Cart (<span id="nav-cart-count">0</span>)
                    </a>
                </li>
            </ul>
        </nav>
        <div id="toast" class="toast">Added to cart!</div>
    `;
    document.body.insertAdjacentHTML("afterbegin", navHTML);
    updateCartBadge();
});

function getCart() {
    return JSON.parse(localStorage.getItem("neonStoreCart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("neonStoreCart", JSON.stringify(cart));
    updateCartBadge();
}

function updateCartBadge() {
    const badge = document.getElementById("nav-cart-count");
    if (!badge) return;
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    badge.textContent = totalItems;
}

function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
}
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");

document.querySelectorAll(".product-card").forEach((card) => {
    const img = card.querySelector("img");
    const addBtn = card.querySelector(".add-btn");
    const name = card.dataset.name;
    const price = parseFloat(card.dataset.price);

    // Open Lightbox on image click
    img.addEventListener("click", () => {
        lightboxImg.src = img.src;
        lightboxTitle.textContent = `${name} — $${price.toFixed(2)}`;
        lightbox.classList.add("active");
    });

    // Add item to localStorage Cart
    addBtn.addEventListener("click", () => {
        const cart = getCart();
        const existing = cart.find((item) => item.name === name);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ name, price, img: img.src, qty: 1 });
        }
        saveCart(cart);
        showToast(`Added "${name}" to your cart!`);
    });
});

lightbox.addEventListener("click", () => lightbox.classList.remove("active"));
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") lightbox.classList.remove("active");
});
let cart = [];

function show(id) {
    document.querySelectorAll("section").forEach(function(el) {
        el.style.display = "none";
    });
    document.getElementById(id).style.display = "block";
    window.scrollTo(0, 0);
}

function addToCart(name, price) {
    cart.push({ name, price });

    let div = document.createElement("div");
    div.innerHTML = name + " Added to cart!";
    div.style.cssText = `
        position: fixed;
        top: 20px; right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 10px 20px;
        border-radius: 5px;
        z-index: 2000;
    `;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 2000);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    view();
}
function clearCart() {
    cart = [];
    view();
}

function view(ev) {
    let overlay = document.getElementById("cartOverlay");
    let target = ev && ev.target ? ev.target : null;

    if (overlay.style.display === "flex" && target && target.closest(".cart-overlay") === overlay && !target.closest(".cart")) {
        overlay.style.display = "none";
        return;
    }

    let cartBody = document.getElementById("cartBody");
    let total = 0;

    if (cart.length === 0) {
        cartBody.innerHTML = "<p style='color:#8a6a1a;'>Your cart is empty.</p>";
    } else {
        cartBody.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <div>
                    <p class="item-name">${item.name}</p>
                    <p class="item-price">$${item.price}.00</p>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
            </div>
        `).join("");
        total = cart.reduce((sum, item) => sum + item.price, 0);
    }

    document.getElementById("cartTotal").innerHTML = "$" + total.toFixed(2);
    overlay.style.display = "flex";
}
function closeCart() {
    document.getElementById("cartOverlay").style.display = "none";
}

function checkout() {
 let div = document.createElement("div");
    div.innerHTML = "Purchase successful!";
    div.style.cssText = `
        position: fixed;
        top: 20px; right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 10px 20px;
        border-radius: 5px;
        z-index: 2000;
    `;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 2000);
    clearCart();
    closeCart();
}

    const catalogPages = document.querySelectorAll(".catalog-page");
const totalCatalogPages = catalogPages.length;
let catalogIndex = 0;

catalogPages.forEach((page, i) => {
    page.style.zIndex = totalCatalogPages - i;
});

function catalogNext() {
    if (catalogIndex >= totalCatalogPages - 1) return;

    let page = catalogPages[catalogIndex];
    page.style.transform = "rotateY(-180deg)";

    const onEnd = () => {
        page.style.zIndex = 0;
        page.removeEventListener("transitionend", onEnd);
    };
    page.addEventListener("transitionend", onEnd);

    catalogIndex++;
}

function catalogPrev() {
    if (catalogIndex <= 0) return;

    catalogIndex--;
    let page = catalogPages[catalogIndex];
    page.style.zIndex = totalCatalogPages + 1;
    page.style.transform = "rotateY(0deg)";

    const onEnd = () => {
        page.style.zIndex = totalCatalogPages - catalogIndex;
        page.removeEventListener("transitionend", onEnd);
    };
    page.addEventListener("transitionend", onEnd);

}
// The catalog now stays visually "closed" (flat, centered, no tilt) the
// moment the Store section is shown. The "book slides right and opens"
// animation only plays the first time the visitor clicks the flip
// button on the cover (i.e. the first catalogNext() call). Leaving the
// Store section afterwards plays the closing animation, and re-entering
// resets it back to closed so the whole thing can happen again.
(function () {
    var wrap = document.querySelector('.catalog-wrap');
    if (!wrap || typeof window.show !== 'function' || typeof window.catalogNext !== 'function') return;

    var originalShow = window.show;
    var originalCatalogNext = window.catalogNext;

    var bookOpened = false;       // has the cover been flipped at least once?
    var CLOSE_ANIMATION_MS = 480; // keep in sync with catalogClose duration in CSS

    window.show = function (id) {
        if (id !== 'store' && bookOpened) {
            // Leaving the store while the book is open: play the closing
            // animation first, then actually switch sections.
            bookOpened = false;
            wrap.classList.remove('catalog-opening');
            void wrap.offsetWidth;
            wrap.classList.add('catalog-closing');
            window.setTimeout(function () {
                wrap.classList.remove('catalog-closing');
                originalShow(id);
            }, CLOSE_ANIMATION_MS);
            return;
        }

        if (id === 'store') {
            // Always start from the closed state; the visitor has to
            // click the flip button to open the book.
            wrap.classList.remove('catalog-opening', 'catalog-closing');
        }

        originalShow(id);
    };

    window.catalogNext = function () {
        var isFirstFlip = (catalogIndex === 0 && !bookOpened);
        originalCatalogNext();
        if (isFirstFlip) {
            bookOpened = true;
            wrap.classList.remove('catalog-closing');
            void wrap.offsetWidth;
            wrap.classList.add('catalog-opening');
        }
    };

    // Keep the previous/next controls in sync with the current page: the
    // "previous" button is meaningless on the closed cover, so hide it there.
    function updateCatalogControls() {
        if (catalogIndex <= 0) {
            wrap.classList.add('catalog-at-cover');
        } else {
            wrap.classList.remove('catalog-at-cover');
        }
    }
    var wrappedNext = window.catalogNext;
    window.catalogNext = function () {
        wrappedNext.apply(this, arguments);
        updateCatalogControls();
    };
    var originalPrev = window.catalogPrev;
    window.catalogPrev = function () {
        originalPrev.apply(this, arguments);
        updateCatalogControls();
    };
    updateCatalogControls();
})();

function closePopup() {
    document.getElementById("popupOverlay").classList.remove("active");
}

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    this.reset();
    document.getElementById("popupOverlay").classList.add("active");
});

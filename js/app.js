// ====================================================
// Anti Gravity Audio - Core Application Controller
// ====================================================

// Global state variables
let APP_STATE = {
    cart: [],
    wishlist: [],
    currentPage: "home",
    activeFilters: {
        categories: [],
        priceMax: 450,
        color: null
    },
    sortOption: "default",
    discount: {
        code: null,
        percent: 0
    },
    currentProductDetailsColor: null
};

// Initialize app when DOM is fully ready
document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function initApp() {
    loadLocalStorage();
    setupScrollAnimations();
    setupCursorEffects();
    setupHeaderSticky();
    setupDrawerControls();
    setupThemeToggle();
    setupRouter();
    setupGlobalSearch();
    setupChatWidget();
    setupAIWizard();
    setupPromoCode();
    setupNewsletter();
    setupLoader();
}

// ----------------------------------------------------
// 1. Loading Animation
// ----------------------------------------------------
function setupLoader() {
    const loader = document.getElementById("loader");
    const loaderPercent = document.getElementById("loader-percent");
    const loaderBar = document.querySelector(".loader-bar");
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 5;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                loader.style.opacity = 0;
                setTimeout(() => {
                    loader.classList.add("hidden");
                }, 400);
            }, 300);
        }
        loaderPercent.textContent = progress;
        loaderBar.style.width = progress + "%";
    }, 80);
}

// ----------------------------------------------------
// 2. Custom Glowing Cursor
// ----------------------------------------------------
function setupCursorEffects() {
    const cursor = document.getElementById("custom-cursor");
    const glow = document.getElementById("cursor-glow");
    
    // Disable on touch screens
    if (window.matchMedia("(pointer: coarse)").matches) {
        cursor.style.display = "none";
        glow.style.display = "none";
        document.documentElement.style.cursor = "auto";
        return;
    }

    document.addEventListener("mousemove", (e) => {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
        
        // Slightly delayed follow for the outer glow glow
        glow.animate({
            left: e.clientX + "px",
            top: e.clientY + "px"
        }, { duration: 100, fill: "forwards" });
    });

    // Add scale-up effect on hoverable elements
    document.addEventListener("mouseover", (e) => {
        const target = e.target.closest("a, button, select, input, textarea, .color-option-btn, .detail-color-btn, .product-card, .blog-card");
        if (target) {
            document.body.classList.add("cursor-hover");
        } else {
            document.body.classList.remove("cursor-hover");
        }
    });
}

// ----------------------------------------------------
// 3. Router & Page Rendering
// ----------------------------------------------------
function setupRouter() {
    window.addEventListener("hashchange", handleRouting);
    // Initial routing
    handleRouting();
}

function handleRouting() {
    const hash = window.location.hash || "#home";
    const appContent = document.getElementById("app-content");
    
    // Close drawers on navigate
    closeAllDrawers();
    
    // Reset window position
    window.scrollTo({ top: 0, behavior: "instant" });

    // Highlight active nav links
    updateNavSelection(hash);

    // Hide or show floating buy button
    const floatBuyBtn = document.getElementById("float-buy-trigger");
    if (hash.startsWith("#product-")) {
        floatBuyBtn.classList.remove("hidden");
    } else {
        floatBuyBtn.classList.add("hidden");
    }

    // Route Parsing
    if (hash === "#home") {
        APP_STATE.currentPage = "home";
        appContent.innerHTML = UI.renderHome(AUDIO_DB.products.filter(p => p.featured), AUDIO_DB.features, AUDIO_DB.reviews);
        
        // Initialize 3D Scene
        setTimeout(() => {
            initThreeScene();
            setupHomeCarousel();
            setupHeroColorSwitcher();
        }, 50);

    } else if (hash === "#products") {
        APP_STATE.currentPage = "products";
        const filtered = getFilteredProducts();
        appContent.innerHTML = UI.renderProducts(filtered, APP_STATE.activeFilters.categories[0] || 'all', APP_STATE.sortOption);
        setupShopListeners();

    } else if (hash.startsWith("#product-")) {
        const prodId = hash.replace("#product-", "");
        const product = AUDIO_DB.products.find(p => p.id === prodId);
        
        if (product) {
            APP_STATE.currentPage = `product-${prodId}`;
            // Set default details color
            if (!APP_STATE.currentProductDetailsColor) {
                APP_STATE.currentProductDetailsColor = product.colors[0].name;
            }
            appContent.innerHTML = UI.renderProductDetails(product, APP_STATE.currentProductDetailsColor);
            setupProductDetailListeners(product);
        } else {
            appContent.innerHTML = `<div class="container text-center py-20"><h1>Orbit Lost</h1><p>The headphone model you are searching for is out of planetary bounds.</p><a href="#products" class="btn btn-primary mt-6">Return to Shop</a></div>`;
        }

    } else if (hash === "#about") {
        APP_STATE.currentPage = "about";
        appContent.innerHTML = UI.renderAbout();

    } else if (hash === "#reviews") {
        APP_STATE.currentPage = "reviews";
        appContent.innerHTML = UI.renderReviews(AUDIO_DB.reviews);
        setupReviewsListeners();

    } else if (hash === "#blog") {
        APP_STATE.currentPage = "blog";
        appContent.innerHTML = UI.renderBlog(AUDIO_DB.blog);
        setupBlogListeners();

    } else if (hash.startsWith("#blog-")) {
        const blogId = hash.replace("#blog-", "");
        const post = AUDIO_DB.blog.find(p => p.id === blogId);
        if (post) {
            APP_STATE.currentPage = `blog-${blogId}`;
            appContent.innerHTML = UI.renderBlogDetail(post);
        } else {
            appContent.innerHTML = `<div class="container text-center py-20"><h1>Journal Missing</h1><p>This record has been purged from our database.</p><a href="#blog" class="btn btn-primary mt-6">Return to Journal</a></div>`;
        }

    } else if (hash === "#contact") {
        APP_STATE.currentPage = "contact";
        appContent.innerHTML = UI.renderContact();
        setupContactListeners();

    } else if (hash === "#checkout") {
        if (APP_STATE.cart.length === 0) {
            window.location.hash = "#products";
            showToast("Your cart is empty. Please add items before checkout.", "error");
            return;
        }
        APP_STATE.currentPage = "checkout";
        const totals = calculateCartTotals();
        appContent.innerHTML = UI.renderCheckout(APP_STATE.cart, totals, APP_STATE.discount.percent);
        setupCheckoutListeners();

    } else if (hash.startsWith("#order-success-")) {
        const orderInfo = hash.replace("#order-success-", "").split("-");
        const orderId = orderInfo[0];
        const orderTotal = orderInfo[1] ? parseFloat(orderInfo[1]).toFixed(2) : "0.00";
        APP_STATE.currentPage = "order-success";
        appContent.innerHTML = UI.renderOrderSuccess(orderId, orderTotal);
        // Clear Cart
        APP_STATE.cart = [];
        saveLocalStorage();
        updateHeaderBadges();

    } else {
        window.location.hash = "#home";
    }

    // Dynamic icon conversions
    lucide.createIcons();
    setupScrollAnimations();
    setupCardEventBindings();
}

function updateNavSelection(hash) {
    const navItems = document.querySelectorAll(".nav-item, .mobile-nav-item");
    navItems.forEach(item => {
        const itemPage = item.getAttribute("data-page");
        if (hash === `#${itemPage}` || (hash.startsWith("#product") && itemPage === "products") || (hash.startsWith("#blog") && itemPage === "blog")) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });
}

// ----------------------------------------------------
// 4. Custom Sub-listeners & Interaction Bindings
// ----------------------------------------------------

// Hero home color selector
function setupHeroColorSwitcher() {
    const switcherBtns = document.querySelectorAll(".color-option-btn");
    switcherBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            switcherBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const color = btn.getAttribute("data-color");
            if (window.update3DHeadphoneColor) {
                window.update3DHeadphoneColor(color);
            }
        });
    });
}

// Hero featured carousel
function setupHomeCarousel() {
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    const carousel = document.getElementById("featured-carousel");

    if (!carousel) return;

    prevBtn.addEventListener("click", () => {
        carousel.scrollBy({ left: -380, behavior: 'smooth' });
    });

    nextBtn.addEventListener("click", () => {
        carousel.scrollBy({ left: 380, behavior: 'smooth' });
    });
}

// Global search bar
function setupGlobalSearch() {
    const searchInput = document.getElementById("global-search");
    searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query.length > 1) {
            window.location.hash = "#products";
            // Filter products dynamically
            const filtered = AUDIO_DB.products.filter(p => 
                p.name.toLowerCase().includes(query) || 
                p.tagline.toLowerCase().includes(query) ||
                p.category.toLowerCase().includes(query)
            );
            renderShopGrid(filtered);
        }
    });
}

// Products Catalog Page
function setupShopListeners() {
    const priceSlider = document.getElementById("price-range-slider");
    const priceLabel = document.getElementById("price-slider-label");
    const sortSelect = document.getElementById("sort-select");
    const catCheckboxes = document.querySelectorAll(".category-filter-checkbox");
    const colorFilterBtns = document.querySelectorAll(".color-filter-btn");

    if (!priceSlider) return;

    // Price max filter
    priceSlider.addEventListener("input", (e) => {
        const val = e.target.value;
        priceLabel.textContent = `Max: $${val}`;
        APP_STATE.activeFilters.priceMax = parseFloat(val);
        applyFiltersAndSort();
    });

    // Category checklist
    catCheckboxes.forEach(chk => {
        chk.addEventListener("change", () => {
            const checkedCats = Array.from(catCheckboxes)
                .filter(c => c.checked)
                .map(c => c.value);
            
            // Handle 'all' toggles
            if (checkedCats.includes('all')) {
                APP_STATE.activeFilters.categories = [];
            } else {
                APP_STATE.activeFilters.categories = checkedCats;
            }
            applyFiltersAndSort();
        });
    });

    // Colors filters
    colorFilterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const color = btn.getAttribute("data-color");
            if (APP_STATE.activeFilters.color === color) {
                APP_STATE.activeFilters.color = null;
                btn.style.borderColor = "var(--border-color)";
            } else {
                colorFilterBtns.forEach(b => b.style.borderColor = "var(--border-color)");
                APP_STATE.activeFilters.color = color;
                btn.style.borderColor = "#fff";
            }
            applyFiltersAndSort();
        });
    });

    // Sorting selection
    sortSelect.addEventListener("change", (e) => {
        APP_STATE.sortOption = e.target.value;
        applyFiltersAndSort();
    });

    // Reset button
    const resetBtn = document.getElementById("reset-filters-btn");
    if(resetBtn) {
        resetBtn.addEventListener("click", () => {
            APP_STATE.activeFilters = { categories: [], priceMax: 450, color: null };
            APP_STATE.sortOption = "default";
            handleRouting();
        });
    }
}

function applyFiltersAndSort() {
    const filtered = getFilteredProducts();
    renderShopGrid(filtered);
}

function renderShopGrid(filtered) {
    const grid = document.getElementById("shop-products-grid");
    const countLabel = document.getElementById("results-count");
    if (!grid) return;
    
    countLabel.textContent = filtered.length;
    
    if (filtered.length > 0) {
        grid.innerHTML = filtered.map(prod => UI.components.productCard(prod)).join("");
    } else {
        grid.innerHTML = `
            <div class="text-center" style="grid-column: 1 / -1; padding: 4rem 2rem;">
                <i data-lucide="frown" style="width: 48px; height: 48px; margin: 0 auto 1rem auto; color: var(--text-muted);"></i>
                <h3>No Audio Sources Found</h3>
                <button class="btn btn-outline btn-sm" id="reset-filters-btn" style="margin-top: 1.5rem;">Reset All Filters</button>
            </div>
        `;
        const resetBtn = document.getElementById("reset-filters-btn");
        if(resetBtn) {
            resetBtn.addEventListener("click", () => {
                APP_STATE.activeFilters = { categories: [], priceMax: 450, color: null };
                handleRouting();
            });
        }
    }
    lucide.createIcons();
    setupCardEventBindings();
}

function getFilteredProducts() {
    let result = [...AUDIO_DB.products];

    // Filter categories
    if (APP_STATE.activeFilters.categories.length > 0) {
        result = result.filter(p => APP_STATE.activeFilters.categories.includes(p.category));
    }

    // Filter price
    result = result.filter(p => p.price <= APP_STATE.activeFilters.priceMax);

    // Filter color matches
    if (APP_STATE.activeFilters.color) {
        result = result.filter(p => 
            p.colors.some(c => c.name.toLowerCase().includes(APP_STATE.activeFilters.color.toLowerCase()))
        );
    }

    // Apply sorting
    if (APP_STATE.sortOption === "price-low-high") {
        result.sort((a, b) => a.price - b.price);
    } else if (APP_STATE.sortOption === "price-high-low") {
        result.sort((a, b) => b.price - a.price);
    } else if (APP_STATE.sortOption === "rating") {
        result.sort((a, b) => b.rating - a.rating);
    }

    return result;
}

// Product Details page listeners
function setupProductDetailListeners(product) {
    const colorBtns = document.querySelectorAll(".detail-color-btn");
    const thumbBtns = document.querySelectorAll(".thumb-btn");
    const mainImg = document.getElementById("detail-main-img");
    const colorLabel = document.getElementById("selected-color-label");

    const updateColorSelection = (colorName) => {
        APP_STATE.currentProductDetailsColor = colorName;
        colorLabel.textContent = colorName;
        
        // Update active classes
        colorBtns.forEach(btn => {
            if (btn.getAttribute("data-color-name") === colorName) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        });

        thumbBtns.forEach(btn => {
            if (btn.getAttribute("data-thumb-color") === colorName) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        });

        // Swap Image source
        const newImgSrc = product.images[colorName] || product.image;
        mainImg.src = newImgSrc;
    };

    // Color selector buttons click
    colorBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const col = btn.getAttribute("data-color-name");
            updateColorSelection(col);
        });
    });

    // Thumb nails click
    thumbBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const col = btn.getAttribute("data-thumb-color");
            updateColorSelection(col);
        });
    });

    // Add to cart buttons
    const addCartBtn = document.getElementById("detail-add-cart");
    addCartBtn.addEventListener("click", () => {
        const col = APP_STATE.currentProductDetailsColor || product.colors[0].name;
        addToCart(product.id, col, 1);
    });

    // Wishlist details toggle
    const wishlistBtn = document.getElementById("detail-wishlist");
    const wishlistIcon = document.getElementById("detail-wishlist-icon");
    
    // Highlight if active
    if (APP_STATE.wishlist.includes(product.id)) {
        wishlistIcon.style.fill = "currentColor";
        wishlistIcon.style.color = "#ef4444";
    }

    wishlistBtn.addEventListener("click", () => {
        toggleWishlist(product.id);
        if (APP_STATE.wishlist.includes(product.id)) {
            wishlistIcon.style.fill = "currentColor";
            wishlistIcon.style.color = "#ef4444";
        } else {
            wishlistIcon.style.fill = "none";
            wishlistIcon.style.color = "currentColor";
        }
    });

    // Buy Now Button
    const buyNowBtn = document.getElementById("detail-buy-now");
    buyNowBtn.addEventListener("click", () => {
        const col = APP_STATE.currentProductDetailsColor || product.colors[0].name;
        addToCart(product.id, col, 1, false);
        window.location.hash = "#checkout";
    });
}

// Card Event bindings (Add to cart / Wishlist directly from grid cards)
function setupCardEventBindings() {
    // Add to Cart
    const addButtons = document.querySelectorAll(".add-to-cart-btn");
    addButtons.forEach(btn => {
        // Prevent duplicate listener tags
        if (btn.getAttribute("data-listener") !== "true") {
            btn.setAttribute("data-listener", "true");
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                const prodId = btn.getAttribute("data-id");
                const color = btn.getAttribute("data-color");
                addToCart(prodId, color, 1);
            });
        }
    });

    // Wishlist Toggle
    const wishBtns = document.querySelectorAll(".card-wishlist-toggle");
    wishBtns.forEach(btn => {
        if (btn.getAttribute("data-listener") !== "true") {
            btn.setAttribute("data-listener", "true");
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                const id = btn.getAttribute("data-id");
                toggleWishlist(id);
                btn.classList.toggle("wishlist-active");
            });
        }
    });

    // Quick View click triggers product detail route
    const quickBtns = document.querySelectorAll(".card-quick-view");
    quickBtns.forEach(btn => {
        if (btn.getAttribute("data-listener") !== "true") {
            btn.setAttribute("data-listener", "true");
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                const id = btn.getAttribute("data-id");
                window.location.hash = `#product-${id}`;
            });
        }
    });

    // Product card wrappers click (navigate details)
    const cards = document.querySelectorAll(".product-card");
    cards.forEach(card => {
        if (card.getAttribute("data-listener") !== "true") {
            card.setAttribute("data-listener", "true");
            card.addEventListener("click", (e) => {
                // Ignore if clicked on inner buttons
                if (e.target.closest("button, a")) return;
                const id = card.getAttribute("data-product-id");
                window.location.hash = `#product-${id}`;
            });
        }
    });
}

// Blog Listing trigger details
function setupBlogListeners() {
    const cards = document.querySelectorAll(".blog-card");
    cards.forEach(card => {
        card.addEventListener("click", () => {
            const blogId = card.getAttribute("data-blog-id");
            window.location.hash = `#blog-${blogId}`;
        });
    });
}

// Reviews Page Forms
function setupReviewsListeners() {
    const revForm = document.getElementById("write-review-form");
    if (!revForm) return;

    revForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const name = document.getElementById("rev-form-name").value;
        const title = document.getElementById("rev-form-title").value;
        const stars = parseInt(document.getElementById("rev-form-stars").value);
        const text = document.getElementById("rev-form-text").value;

        const newRev = {
            id: `rev-${Date.now()}`,
            author: name,
            role: "Verified Listener",
            stars: stars,
            date: "Today",
            title: title,
            quote: text
        };

        // Add to review database array (unshift to put on top)
        AUDIO_DB.reviews.unshift(newRev);

        // Toast notify & rerender
        showToast("Review submitted successfully! Reflecting in gravity coordinates.", "success");
        
        // Rerender review area list
        handleRouting();
    });
}

// Contact Page submission
function setupContactListeners() {
    const contactForm = document.getElementById("contact-form");
    if(!contactForm) return;

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        showToast("Transmission received. An orbital technician will signal back within 24 hours.", "success");
        contactForm.reset();
    });
}

// Checkout Page Forms
function setupCheckoutListeners() {
    const authBtn = document.getElementById("submit-order-btn");
    if (!authBtn) return;

    authBtn.addEventListener("click", () => {
        // Collect address details
        const name = document.getElementById("chk-name").value;
        const card = document.getElementById("chk-card").value;

        if (!name || !card) {
            showToast("Shipping and Payment credentials cannot be blank.", "error");
            return;
        }

        // Simulate secure verification delay
        authBtn.disabled = true;
        authBtn.innerHTML = `AUTHORIZING SECURE LINE <span class="logo-dot" style="margin-left: 10px; width: 6px; height: 6px;"></span>`;
        
        setTimeout(() => {
            const randId = "ORD-" + Math.floor(Math.random() * 90000 + 10000);
            const finalTotal = calculateCartTotals().total.toFixed(2);
            window.location.hash = `#order-success-${randId}-${finalTotal}`;
        }, 1500);
    });
}

// Floating Buy Trigger Page Redirect
const floatBuyTrigger = document.getElementById("float-buy-trigger");
floatBuyTrigger.addEventListener("click", () => {
    // Collect details of current product page
    const hash = window.location.hash;
    if (hash.startsWith("#product-")) {
        const prodId = hash.replace("#product-", "");
        const prod = AUDIO_DB.products.find(p => p.id === prodId);
        if(prod) {
            const col = APP_STATE.currentProductDetailsColor || prod.colors[0].name;
            addToCart(prodId, col, 1, false);
            window.location.hash = "#checkout";
        }
    }
});

// Sticky Header scrolled state
function setupHeaderSticky() {
    const header = document.querySelector("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            header.classList.add("header-scrolled");
            // Add custom border style
            header.style.borderBottomColor = "var(--border-hover)";
        } else {
            header.classList.remove("header-scrolled");
            header.style.borderBottomColor = "var(--border-color)";
        }
    });
}

// Scroll Triggered CSS animations
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("page-transition");
                entry.target.style.opacity = 1;
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    const scrollElements = document.querySelectorAll(".fade-in-on-scroll");
    scrollElements.forEach(el => {
        el.style.opacity = 0; // Hide initially
        observer.observe(el);
    });
}

// ----------------------------------------------------
// 5. Drawer Controls (Cart & Wishlist overlays)
// ----------------------------------------------------
function setupDrawerControls() {
    const cartTrigger = document.getElementById("cart-trigger");
    const cartClose = document.getElementById("cart-close");
    const cartOverlay = document.getElementById("cart-overlay");
    const cartDrawer = document.getElementById("cart-drawer");

    const wishlistTrigger = document.getElementById("wishlist-trigger");
    const wishlistClose = document.getElementById("wishlist-close");
    const wishlistOverlay = document.getElementById("wishlist-overlay");
    const wishlistDrawer = document.getElementById("wishlist-drawer");

    const mobileToggle = document.getElementById("mobile-toggle");
    const mobileClose = document.getElementById("mobile-close");
    const mobileDrawer = document.getElementById("mobile-menu");

    // Drawer Open Triggers
    cartTrigger.addEventListener("click", () => {
        renderCartDrawerItems();
        cartDrawer.classList.add("active");
    });
    wishlistTrigger.addEventListener("click", () => {
        renderWishlistDrawerItems();
        wishlistDrawer.classList.add("active");
    });
    mobileToggle.addEventListener("click", () => {
        mobileDrawer.classList.add("active");
    });

    // Close Triggers
    cartClose.addEventListener("click", () => cartDrawer.classList.remove("active"));
    cartOverlay.addEventListener("click", () => cartDrawer.classList.remove("active"));
    
    wishlistClose.addEventListener("click", () => wishlistDrawer.classList.remove("active"));
    wishlistOverlay.addEventListener("click", () => wishlistDrawer.classList.remove("active"));
    
    mobileClose.addEventListener("click", () => mobileDrawer.classList.remove("active"));

    // Close drawers on click inside drawer links
    document.addEventListener("click", (e) => {
        if (e.target.closest(".drawer-close-trigger") || e.target.closest(".mobile-nav-item")) {
            closeAllDrawers();
        }
    });
}

function closeAllDrawers() {
    document.getElementById("cart-drawer").classList.remove("active");
    document.getElementById("wishlist-drawer").classList.remove("active");
    document.getElementById("mobile-menu").classList.remove("active");
}

// ----------------------------------------------------
// 6. Core Shop Cart & Wishlist State Operations
// ----------------------------------------------------
function addToCart(productId, colorName, qty = 1, notify = true) {
    const product = AUDIO_DB.products.find(p => p.id === productId);
    if (!product) return;

    // Check if item color match already exists in cart
    const existingIndex = APP_STATE.cart.findIndex(item => 
        item.product.id === productId && item.color === colorName
    );

    if (existingIndex > -1) {
        APP_STATE.cart[existingIndex].qty += qty;
    } else {
        APP_STATE.cart.push({
            product: product,
            color: colorName,
            qty: qty
        });
    }

    saveLocalStorage();
    updateHeaderBadges();

    if (notify) {
        showToast(`${product.name} (${colorName}) added to cart!`, "success");
        // Open Cart Drawer automatically
        setTimeout(() => {
            renderCartDrawerItems();
            document.getElementById("cart-drawer").classList.add("active");
        }, 300);
    }
}

function removeFromCart(productId, colorName) {
    APP_STATE.cart = APP_STATE.cart.filter(item => 
        !(item.product.id === productId && item.color === colorName)
    );
    saveLocalStorage();
    updateHeaderBadges();
    renderCartDrawerItems();
    
    // Rerender checkout page if currently on it
    if(APP_STATE.currentPage === "checkout") {
        handleRouting();
    }
}

function updateCartQty(productId, colorName, delta) {
    const item = APP_STATE.cart.find(item => 
        item.product.id === productId && item.color === colorName
    );
    
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            removeFromCart(productId, colorName);
        } else {
            saveLocalStorage();
            renderCartDrawerItems();
            updateHeaderBadges();
            if(APP_STATE.currentPage === "checkout") {
                handleRouting();
            }
        }
    }
}

function toggleWishlist(productId) {
    const idx = APP_STATE.wishlist.indexOf(productId);
    const prod = AUDIO_DB.products.find(p => p.id === productId);

    if (idx > -1) {
        APP_STATE.wishlist.splice(idx, 1);
        showToast(`${prod.name} removed from saved orbits.`, "info");
    } else {
        APP_STATE.wishlist.push(productId);
        showToast(`${prod.name} saved to orbital wishlist!`, "success");
    }

    saveLocalStorage();
    updateHeaderBadges();
    renderWishlistDrawerItems();
}

// ----------------------------------------------------
// 7. Cart & Wishlist DOM Renderers (Inside Drawers)
// ----------------------------------------------------
function renderCartDrawerItems() {
    const list = document.getElementById("cart-items-container");
    const emptyMsg = document.getElementById("cart-empty-message");
    const footerSec = document.getElementById("cart-summary-section");

    if (APP_STATE.cart.length === 0) {
        list.innerHTML = "";
        emptyMsg.classList.remove("hidden");
        footerSec.classList.add("hidden");
        return;
    }

    emptyMsg.classList.add("hidden");
    footerSec.classList.remove("hidden");

    list.innerHTML = APP_STATE.cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-img-wrap">
                <img src="${item.product.images[item.color] || item.product.image}" alt="${item.product.name}" onerror="this.src='https://picsum.photos/100/100?random=${item.product.id}'">
            </div>
            
            <div class="cart-item-details">
                <h4 class="cart-item-name">${item.product.name}</h4>
                <div class="cart-item-meta">${item.color}</div>
                <div class="cart-item-price">$${item.product.price}</div>
                
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 8px;">
                    <div class="cart-qty-ctrl">
                        <button class="qty-btn qty-dec-btn" data-id="${item.product.id}" data-color="${item.color}"><i data-lucide="minus" style="width: 12px; height: 12px;"></i></button>
                        <span class="qty-val">${item.qty}</span>
                        <button class="qty-btn qty-inc-btn" data-id="${item.product.id}" data-color="${item.color}"><i data-lucide="plus" style="width: 12px; height: 12px;"></i></button>
                    </div>
                    
                    <button class="cart-item-remove" data-id="${item.product.id}" data-color="${item.color}"><i data-lucide="trash-2" style="width: 16px; height: 16px;"></i></button>
                </div>
            </div>
        </div>
    `).join("");

    lucide.createIcons();
    setupCartEventHandlers();
    updateCartDrawersSummary();
}

function setupCartEventHandlers() {
    // Dec Qty
    document.querySelectorAll(".qty-dec-btn").forEach(btn => {
        btn.onclick = () => updateCartQty(btn.dataset.id, btn.dataset.color, -1);
    });

    // Inc Qty
    document.querySelectorAll(".qty-inc-btn").forEach(btn => {
        btn.onclick = () => updateCartQty(btn.dataset.id, btn.dataset.color, 1);
    });

    // Remove
    document.querySelectorAll(".cart-item-remove").forEach(btn => {
        btn.onclick = () => removeFromCart(btn.dataset.id, btn.dataset.color);
    });

    // Proceed to checkout button
    document.getElementById("proceed-checkout").onclick = () => {
        window.location.hash = "#checkout";
    };
}

function updateCartDrawersSummary() {
    const totals = calculateCartTotals();
    
    document.getElementById("cart-subtotal").textContent = `$${totals.subtotal.toFixed(2)}`;
    document.getElementById("cart-total").textContent = `$${totals.total.toFixed(2)}`;

    const discountRow = document.getElementById("discount-row");
    if (APP_STATE.discount.percent > 0) {
        discountRow.classList.remove("hidden");
        document.getElementById("discount-percent").textContent = APP_STATE.discount.percent;
        document.getElementById("cart-discount").textContent = `-$${totals.discount.toFixed(2)}`;
    } else {
        discountRow.classList.add("hidden");
    }
}

function calculateCartTotals() {
    const subtotal = APP_STATE.cart.reduce((sum, item) => sum + (item.product.price * item.qty), 0);
    const discount = subtotal * (APP_STATE.discount.percent / 100);
    const total = subtotal - discount;

    return {
        subtotal: subtotal,
        discount: discount,
        total: Math.max(0, total)
    };
}

function renderWishlistDrawerItems() {
    const list = document.getElementById("wishlist-items-container");
    const emptyMsg = document.getElementById("wishlist-empty-message");

    if (APP_STATE.wishlist.length === 0) {
        list.innerHTML = "";
        emptyMsg.classList.remove("hidden");
        return;
    }

    emptyMsg.classList.add("hidden");

    list.innerHTML = APP_STATE.wishlist.map(id => {
        const prod = AUDIO_DB.products.find(p => p.id === id);
        if(!prod) return '';

        return `
            <div class="cart-item" style="border-bottom: 1px solid var(--border-color); padding-bottom: 1rem;">
                <div class="cart-item-img-wrap" style="width: 60px; height: 60px;">
                    <img src="${prod.image}" alt="${prod.name}" onerror="this.src='https://picsum.photos/100/100?random=${prod.id}'">
                </div>
                
                <div class="cart-item-details">
                    <h4 class="cart-item-name" style="font-size: 0.9rem;"><a href="#product-${prod.id}" class="drawer-close-trigger">${prod.name}</a></h4>
                    <div class="cart-item-price" style="font-size: 0.85rem; margin: 4px 0 8px 0;">$${prod.price}</div>
                    
                    <div style="display: flex; gap: 10px;">
                        <button class="btn btn-primary btn-xs wishlist-add-cart-direct" data-id="${prod.id}">Add Cart</button>
                        <button class="btn btn-outline btn-xs wishlist-remove-direct" data-id="${prod.id}"><i data-lucide="trash" style="width: 10px; height: 10px;"></i></button>
                    </div>
                </div>
            </div>
        `;
    }).join("");

    lucide.createIcons();
    setupWishlistEventHandlers();
}

function setupWishlistEventHandlers() {
    // Add cart directly from wishlist
    document.querySelectorAll(".wishlist-add-cart-direct").forEach(btn => {
        btn.onclick = () => {
            const id = btn.dataset.id;
            const prod = AUDIO_DB.products.find(p => p.id === id);
            addToCart(id, prod.colors[0].name, 1);
            toggleWishlist(id); // remove from wishlist once added
        };
    });

    // Remove directly from wishlist
    document.querySelectorAll(".wishlist-remove-direct").forEach(btn => {
        btn.onclick = () => {
            toggleWishlist(btn.dataset.id);
        };
    });
}

function updateHeaderBadges() {
    const cartCount = document.getElementById("cart-count");
    const wishlistCount = document.getElementById("wishlist-count");

    const totalQty = APP_STATE.cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalQty;
    wishlistCount.textContent = APP_STATE.wishlist.length;
}

// ----------------------------------------------------
// 8. Promo Code System
// ----------------------------------------------------
function setupPromoCode() {
    const promoInput = document.getElementById("promo-input");
    const promoBtn = document.getElementById("apply-promo");

    promoBtn.addEventListener("click", () => {
        const code = promoInput.value.toUpperCase().trim();
        if (code === "GRAVITY20") {
            APP_STATE.discount.code = "GRAVITY20";
            APP_STATE.discount.percent = 20;
            showToast("Promo Code 'GRAVITY20' authorized! 20% discount applied.", "success");
            saveLocalStorage();
            updateCartDrawersSummary();
            
            // Rerender checkout page if currently on it
            if(APP_STATE.currentPage === "checkout") {
                handleRouting();
            }
        } else {
            showToast("Promo code verification failed. Code out of bounds.", "error");
        }
    });
}

// ----------------------------------------------------
// 9. Newsletter loop
// ----------------------------------------------------
function setupNewsletter() {
    document.addEventListener("submit", (e) => {
        if(e.target && e.target.id === "newsletter-subscribe") {
            e.preventDefault();
            showToast("Signal locked. Welcome to the orbital mailing list!", "success");
            e.target.reset();
        }
    });
}

// ----------------------------------------------------
// 10. Theme Mode Switcher
// ----------------------------------------------------
function setupThemeToggle() {
    const themeBtn = document.getElementById("theme-switcher");
    
    // Check local storage setting
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
    }

    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
        if (document.body.classList.contains("light-mode")) {
            localStorage.setItem("theme", "light");
            showToast("Light mode calibrated.", "info");
        } else {
            localStorage.setItem("theme", "dark");
            showToast("Default dark mode calibrated.", "info");
        }
    });
}

// ----------------------------------------------------
// 11. AI Sound Recommendation wizard
// ----------------------------------------------------
function setupAIWizard() {
    const wizardModal = document.getElementById("ai-wizard-modal");
    const closeBtn = document.getElementById("close-ai-wizard");
    const restartBtn = document.getElementById("restart-wizard");
    const viewRecBtn = document.getElementById("view-recommended-btn");
    
    let answers = {};
    let recommendedProd = null;

    // Show modal trigger inside Home or details
    document.addEventListener("click", (e) => {
        if(e.target.closest("#hero-recommend-trigger") || e.target.closest(".ai-wizard-launch")) {
            // Open modal
            wizardModal.classList.remove("hidden");
            resetWizard();
        }
    });

    closeBtn.addEventListener("click", () => {
        wizardModal.classList.add("hidden");
    });

    // Handle option selections
    document.querySelectorAll(".wizard-opt").forEach(btn => {
        btn.addEventListener("click", () => {
            const key = btn.getAttribute("data-key");
            const val = btn.getAttribute("data-val");
            answers[key] = val;

            // Transition steps
            const currentStep = btn.closest(".wizard-step");
            const nextStep = currentStep.nextElementSibling;

            currentStep.classList.remove("active");
            if (nextStep && nextStep.classList.contains("wizard-step")) {
                nextStep.classList.add("active");
                if (nextStep.id === "wizard-result") {
                    calculateAIRecommendation();
                }
            }
        });
    });

    restartBtn.addEventListener("click", resetWizard);

    viewRecBtn.addEventListener("click", () => {
        if(recommendedProd) {
            wizardModal.classList.add("hidden");
            window.location.hash = `#product-${recommendedProd.id}`;
        }
    });

    function resetWizard() {
        answers = {};
        recommendedProd = null;
        document.querySelectorAll(".wizard-step").forEach(step => step.classList.remove("active"));
        document.getElementById("wizard-step-1").classList.add("active");
    }

    function calculateAIRecommendation() {
        // Algorithm matches:
        // Studio -> Gravity X1
        // Travel -> Orbit Air
        // Gaming -> Singularity Pro
        // Fallback: Zero Sonic if they like flat & workouts
        
        let matchId = "gravity-x1"; // Default
        
        if (answers.usecase === "gaming") {
            matchId = "singularity-pro";
        } else if (answers.usecase === "travel") {
            matchId = "orbit-air";
        } else if (answers.usecase === "studio" && answers.signature === "flat" && answers.wear === "active") {
            matchId = "zero-sonic";
        } else if (answers.signature === "bass") {
            matchId = "singularity-pro";
        } else if (answers.wear === "casual") {
            matchId = "orbit-air";
        }

        recommendedProd = AUDIO_DB.products.find(p => p.id === matchId);
        
        const resultContainer = document.getElementById("wizard-recommendation-content");
        resultContainer.innerHTML = `
            <div class="glass-panel" style="padding: 1.5rem; display: flex; gap: 1.5rem; align-items: center;">
                <div style="width: 80px; height: 80px; background: rgba(0,0,0,0.2); border-radius: 8px; display: flex; align-items: center; justify-content: center; padding: 5px;">
                    <img src="${recommendedProd.image}" style="max-width: 90%; max-height: 90%; object-fit: contain;">
                </div>
                <div>
                    <h3 style="font-family: var(--font-heading); font-size: 1.2rem; font-weight: 800; color: var(--text-primary);">${recommendedProd.name}</h3>
                    <p style="font-size: 0.8rem; color: var(--accent-blue); text-transform: uppercase; margin-bottom: 4px;">${recommendedProd.tagline}</p>
                    <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.4;">Matched 98% based on your sound signature preference and wear lifestyle.</p>
                </div>
            </div>
        `;
    }
}

// ----------------------------------------------------
// 12. Live Chat Gravity AI Widget
// ----------------------------------------------------
function setupChatWidget() {
    const chatToggle = document.getElementById("chat-toggle");
    const chatMinBtn = document.getElementById("chat-min-btn");
    const chatBox = document.getElementById("chat-box");
    const chatSendBtn = document.getElementById("chat-send-btn");
    const userInput = document.getElementById("chat-user-input");
    const chatMsgBox = document.getElementById("chat-msg-box");
    const openIcon = document.querySelector(".chat-icon-open");
    const closeIcon = document.querySelector(".chat-icon-close");

    chatToggle.addEventListener("click", toggleChat);
    chatMinBtn.addEventListener("click", toggleChat);

    function toggleChat() {
        chatBox.classList.toggle("hidden");
        openIcon.classList.toggle("hidden");
        closeIcon.classList.toggle("hidden");
        
        // Auto scroll to bottom
        chatMsgBox.scrollTop = chatMsgBox.scrollHeight;
    }

    chatSendBtn.addEventListener("click", sendUserMessage);
    userInput.addEventListener("keypress", (e) => {
        if(e.key === "Enter") sendUserMessage();
    });

    function sendUserMessage() {
        const text = userInput.value.trim();
        if(!text) return;

        // User Message node
        const userNode = document.createElement("div");
        userNode.className = "msg user";
        userNode.innerHTML = `<div class="msg-content">${text}</div>`;
        chatMsgBox.appendChild(userNode);
        
        userInput.value = "";
        chatMsgBox.scrollTop = chatMsgBox.scrollHeight;

        // AI Response trigger
        setTimeout(() => {
            const aiText = getAIResponse(text);
            const aiNode = document.createElement("div");
            aiNode.className = "msg bot";
            aiNode.innerHTML = `<div class="msg-content">${aiText}</div>`;
            chatMsgBox.appendChild(aiNode);
            chatMsgBox.scrollTop = chatMsgBox.scrollHeight;
        }, 1000);
    }

    function getAIResponse(query) {
        const q = query.toLowerCase();
        if (q.includes("price") || q.includes("cost") || q.includes("buy")) {
            return "Our standard premium orbits range from $179.99 for the Zero Sonic up to $399.99 for the Singularity Pro. We are offering free shipping globally today.";
        }
        if (q.includes("battery") || q.includes("charge")) {
            return "The Gravity X1 offers up to 50 hours of active listening on a single cycle. With USB-C ultra-fast charging enabled, you receive 5 hours of play in 10 minutes.";
        }
        if (q.includes("anc") || q.includes("noise")) {
            return "Our flagship models use advanced hybrid feedback Active Noise Cancelation, generating inverted sound phase algorithms to isolate ambient noises up to -45dB.";
        }
        if (q.includes("shipping") || q.includes("delivery")) {
            return "We ship worldwide with secure tracked cargo loops. Standard shipping takes 3-5 business days and is completely free of charge.";
        }
        if (q.includes("promo") || q.includes("discount") || q.includes("coupon")) {
            return "Use code 'GRAVITY20' during checkout to reduce your basket total by 20%. Apply it directly in the cart panel.";
        }
        return "Your signal is clear. I can answer inquiries regarding our spatial audio, ANC parameters, promo codes (try asking about discounts!), or shipping coordinates. How would you like to configure your query?";
    }
}

// ----------------------------------------------------
// 13. Toast System
// ----------------------------------------------------
function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    let icon = "check-circle";
    if(type === "error") icon = "alert-triangle";
    if(type === "info") icon = "info";

    toast.innerHTML = `
        <i data-lucide="${icon}"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);
    lucide.createIcons();

    // Remove toast after duration
    setTimeout(() => {
        toast.style.animation = "slide-in-toast 0.3s reverse forwards";
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// ----------------------------------------------------
// 14. Local Storage Synchronization
// ----------------------------------------------------
function saveLocalStorage() {
    localStorage.setItem("cart", JSON.stringify(APP_STATE.cart));
    localStorage.setItem("wishlist", JSON.stringify(APP_STATE.wishlist));
    localStorage.setItem("discount", JSON.stringify(APP_STATE.discount));
}

function loadLocalStorage() {
    try {
        const savedCart = localStorage.getItem("cart");
        const savedWishlist = localStorage.getItem("wishlist");
        const savedDiscount = localStorage.getItem("discount");

        if (savedCart) APP_STATE.cart = JSON.parse(savedCart);
        if (savedWishlist) APP_STATE.wishlist = JSON.parse(savedWishlist);
        if (savedDiscount) APP_STATE.discount = JSON.parse(savedDiscount);
        
        updateHeaderBadges();
    } catch (e) {
        console.error("Local storage calibration error, resetting variables", e);
    }
}

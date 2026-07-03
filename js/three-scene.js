// ====================================================
// Anti Gravity Audio - Animated Product Image Showcase
// Replaces primitive 3D with premium image animations
// ====================================================

// Color image mapping
const HERO_IMAGES = {
    "Matte Black": "assets/images/headphone_black.png",
    "Chrome Silver": "assets/images/headphone_silver.png",
    "Cosmic Purple": "assets/images/headphone_purple.png"
};

let currentHeroColor = "Matte Black";

function initThreeScene() {
    // Instead of Three.js primitives, we create a stunning animated image showcase
    const container = document.querySelector(".hero-3d-container");
    const canvas = document.getElementById("three-canvas");
    if (!container) return;

    // Hide the canvas - we'll use an image-based approach
    if (canvas) canvas.style.display = "none";

    // Check if showcase already exists
    if (container.querySelector(".hero-showcase")) return;

    // Build the premium image showcase
    const showcase = document.createElement("div");
    showcase.className = "hero-showcase";
    showcase.innerHTML = `
        <div class="hero-glow-orb orb-1"></div>
        <div class="hero-glow-orb orb-2"></div>
        <div class="hero-glow-orb orb-3"></div>
        <div class="hero-product-wrapper">
            <div class="hero-product-shadow"></div>
            <img 
                src="${HERO_IMAGES[currentHeroColor]}" 
                alt="Anti Gravity Audio Headphones" 
                class="hero-product-img"
                id="hero-product-img"
                draggable="false"
            >
        </div>
        <div class="hero-specs-float">
            <div class="spec-tag spec-tag-1">
                <span class="spec-dot"></span>
                <span>50hr Battery</span>
            </div>
            <div class="spec-tag spec-tag-2">
                <span class="spec-dot"></span>
                <span>Spatial Audio</span>
            </div>
            <div class="spec-tag spec-tag-3">
                <span class="spec-dot"></span>
                <span>-45dB ANC</span>
            </div>
        </div>
    `;
    container.appendChild(showcase);

    // Inject the showcase CSS styles
    injectShowcaseStyles();

    // Mouse parallax tilt effect
    setupParallaxTilt(container);
}

function injectShowcaseStyles() {
    if (document.getElementById("showcase-styles")) return;

    const style = document.createElement("style");
    style.id = "showcase-styles";
    style.textContent = `
        .hero-showcase {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
        }

        /* Animated glow orbs behind the headphone */
        .hero-glow-orb {
            position: absolute;
            border-radius: 50%;
            filter: blur(80px);
            pointer-events: none;
            animation: orbPulse 6s ease-in-out infinite;
        }
        .orb-1 {
            width: 350px; height: 350px;
            background: radial-gradient(circle, rgba(0, 240, 255, 0.2) 0%, transparent 70%);
            top: 15%; left: 10%;
            animation-delay: 0s;
        }
        .orb-2 {
            width: 300px; height: 300px;
            background: radial-gradient(circle, rgba(189, 0, 255, 0.18) 0%, transparent 70%);
            bottom: 10%; right: 5%;
            animation-delay: 2s;
        }
        .orb-3 {
            width: 200px; height: 200px;
            background: radial-gradient(circle, rgba(0, 240, 255, 0.1) 0%, transparent 70%);
            top: 50%; left: 50%;
            transform: translate(-50%, -50%);
            animation-delay: 4s;
        }

        @keyframes orbPulse {
            0%, 100% { transform: scale(1); opacity: 0.6; }
            50% { transform: scale(1.3); opacity: 1; }
        }

        /* Product wrapper with floating animation */
        .hero-product-wrapper {
            position: relative;
            z-index: 5;
            animation: heroFloat 5s ease-in-out infinite;
            transition: transform 0.15s ease-out;
            will-change: transform;
        }

        @keyframes heroFloat {
            0%, 100% { transform: translateY(0) rotate(-2deg); }
            25% { transform: translateY(-15px) rotate(0deg); }
            50% { transform: translateY(-5px) rotate(2deg); }
            75% { transform: translateY(-20px) rotate(0deg); }
        }

        /* The product image */
        .hero-product-img {
            width: 420px;
            max-width: 85vw;
            height: auto;
            filter: drop-shadow(0 30px 60px rgba(0, 0, 0, 0.6))
                    drop-shadow(0 0 40px rgba(0, 240, 255, 0.08));
            transition: filter 0.4s ease, transform 0.5s cubic-bezier(0.25, 1, 0.5, 1);
            user-select: none;
            -webkit-user-drag: none;
        }

        .hero-product-img:hover {
            filter: drop-shadow(0 35px 70px rgba(0, 0, 0, 0.7))
                    drop-shadow(0 0 60px rgba(0, 240, 255, 0.15))
                    drop-shadow(0 0 100px rgba(189, 0, 255, 0.1));
            transform: scale(1.04);
        }

        /* Animated shadow under product */
        .hero-product-shadow {
            position: absolute;
            bottom: -30px;
            left: 50%;
            transform: translateX(-50%);
            width: 200px;
            height: 20px;
            background: radial-gradient(ellipse, rgba(0, 240, 255, 0.15) 0%, transparent 70%);
            border-radius: 50%;
            animation: shadowPulse 5s ease-in-out infinite;
        }

        @keyframes shadowPulse {
            0%, 100% { transform: translateX(-50%) scaleX(1); opacity: 0.5; }
            50% { transform: translateX(-50%) scaleX(1.3); opacity: 0.8; }
        }

        /* Floating spec tags */
        .hero-specs-float {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 6;
        }

        .spec-tag {
            position: absolute;
            display: flex;
            align-items: center;
            gap: 8px;
            background: rgba(255, 255, 255, 0.04);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.08);
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 0.75rem;
            font-weight: 600;
            letter-spacing: 0.5px;
            color: var(--text-secondary);
            white-space: nowrap;
            opacity: 0;
            animation: tagAppear 0.6s ease forwards;
        }

        .spec-dot {
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: var(--accent-blue);
            box-shadow: 0 0 8px var(--accent-blue-glow);
        }

        .spec-tag-1 {
            top: 18%; right: 8%;
            animation-delay: 1.2s;
        }
        .spec-tag-2 {
            bottom: 30%; right: 5%;
            animation-delay: 1.6s;
        }
        .spec-tag-3 {
            top: 45%; left: 3%;
            animation-delay: 2.0s;
        }

        @keyframes tagAppear {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* Image swap transition */
        .hero-product-img.swapping {
            transform: scale(0.9) rotateY(15deg);
            opacity: 0;
            transition: all 0.3s ease;
        }

        /* Light mode adjustments */
        body.light-mode .hero-product-img {
            filter: drop-shadow(0 30px 60px rgba(0, 0, 0, 0.2))
                    drop-shadow(0 0 30px rgba(0, 0, 0, 0.05));
        }
        body.light-mode .hero-product-shadow {
            background: radial-gradient(ellipse, rgba(0, 0, 0, 0.08) 0%, transparent 70%);
        }

        @media (max-width: 768px) {
            .hero-product-img {
                width: 300px;
            }
            .spec-tag {
                font-size: 0.65rem;
                padding: 6px 12px;
            }
            .spec-tag-3 { left: 2%; }
        }
    `;
    document.head.appendChild(style);
}

function setupParallaxTilt(container) {
    container.addEventListener("mousemove", (e) => {
        const rect = container.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;  // -0.5 to 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        const wrapper = container.querySelector(".hero-product-wrapper");
        if (wrapper) {
            // Subtle tilt based on cursor position
            const rotateY = x * 12;  // max 6deg each side
            const rotateX = -y * 8;  // max 4deg each side
            wrapper.style.transform = `perspective(800px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) translateY(${Math.sin(Date.now() * 0.0012) * 15}px)`;
        }
    });

    container.addEventListener("mouseleave", () => {
        const wrapper = container.querySelector(".hero-product-wrapper");
        if (wrapper) {
            wrapper.style.transform = "";
        }
    });
}

// Global color switcher - swaps image with smooth transition
window.update3DHeadphoneColor = function(colorName) {
    const img = document.getElementById("hero-product-img");
    if (!img || !HERO_IMAGES[colorName]) return;

    currentHeroColor = colorName;

    // Add swap animation class
    img.classList.add("swapping");

    setTimeout(() => {
        img.src = HERO_IMAGES[colorName];
        img.classList.remove("swapping");
    }, 300);
};

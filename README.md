# Anti Gravity Audio | E-Commerce Platform

A luxurious, futuristic, and fully responsive e-commerce web platform for **Anti Gravity Audio**, built using a custom Single Page Application (SPA) architecture with HTML5, Vanilla CSS3, JavaScript, and Three.js.

---

## 🚀 Quick Start (Running the Website)

Since this is a lightweight, zero-dependency, static client-side web application, you can run it instantly using any of the following methods:

### Method 1: Direct Browser Launch
1. Double-click the [index.html](file:///C:/Users/MANOJGNA/OneDrive/Desktop/headphones%20sony/index.html) file to open it directly in Google Chrome, Microsoft Edge, Brave, or Safari.

### Method 2: Python Development Server (Recommended)
Running through a local server ensures smooth loading of WebGL assets and dynamic layouts.
1. Open terminal inside the project directory and run:
   ```bash
   python -m http.server 8000
   ```
2. Open your browser and navigate to:
   ```text
   http://localhost:8000
   ```

---

## 🎨 Architecture & File Design

- [index.html](file:///C:/Users/MANOJGNA/OneDrive/Desktop/headphones%20sony/index.html): The base wrapper. Houses the sticky glass header, cart/wishlist drawers, loading overlay, global widgets, and the main rendering container (`#app-content`).
- [css/style.css](file:///C:/Users/MANOJGNA/OneDrive/Desktop/headphones%20sony/css/style.css): Custom stylesheet. Implements glassmorphism (`backdrop-filter`), CSS custom properties (variables), theme configurations (dark mode default with light mode option), smooth layout transitions, custom scrollbars, and keyframe animations.
- [js/data.js](file:///C:/Users/MANOJGNA/OneDrive/Desktop/headphones%20sony/js/data.js): Product catalog specifications, review logs, journal entries, features, and assets configuration.
- [js/components.js](file:///C:/Users/MANOJGNA/OneDrive/Desktop/headphones%20sony/js/components.js): SPA templates generator. Produces structural HTML elements for page view states.
- [js/three-scene.js](file:///C:/Users/MANOJGNA/OneDrive/Desktop/headphones%20sony/js/three-scene.js): Interactive WebGL viewer. Models a floating, rotating 3D wireless headphone using Three.js primitives and metallic/matte materials, responding to user color changes and drag orbits.
- [js/app.js](file:///C:/Users/MANOJGNA/OneDrive/Desktop/headphones%20sony/js/app.js): Application orchestrator. Manages central state (cart, wishlist, active page, promo codes, current color), maps hash-based client routing, launches the AI sound matcher, handles forms, and animates system alerts.

---

## ⭐ Key Premium Features

1. **3D Interactive Headphone Viewer**: Users can drag to spin the 3D model in the hero section. Changing color swatches updates the LED rings and headband details on the active 3D model.
2. **Dynamic Client-Side Routing**: Completely smooth, instant transitions across all pages (Home, Products, Details, About, Reviews, Blog, Contact, Checkout) without reloading the page—preserving shopping cart state.
3. **Advanced Filtering & Sorting**: Real-time category checklist, price slider, and sorting selectors on the products page.
4. **AI Sound Recommendation wizard**: Interactive 3-step sound matching quiz that computes acoustic profiles and recommends a matching headphone model.
5. **Interactive Support Chat Widget**: Minimizable chat box powered by a mock AI helper ("Gravity AI") that responds instantly to user queries about ANC, shipping, pricing, and promo codes.
6. **Cart & Wishlist Drawers**: High-end side panels sliding in from the right, supporting live quantity adjustments, items deletion, wishlist transfers, and promo code authorizations (e.g. use **`GRAVITY20`** for a 20% discount).
7. **Secure Checkout Flow**: A mock multi-step checkout flow (Shipping protocols, payment gateways, authorization states) ending in a custom order confirmation screen.

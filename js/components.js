// ==========================================
// Anti Gravity Audio - UI Components Builder
// ==========================================

const UI = {
    // 1. HOME VIEW
    renderHome: (products, features, reviews) => {
        // Feature products
        const featuredProductsHTML = products
            .map(prod => UI.components.productCard(prod))
            .join("");

        // Features list
        const featuresHTML = features
            .map(feat => `
                <div class="feature-card glass-panel fade-in-on-scroll">
                    <div class="feature-icon-container">
                        <i data-lucide="${feat.icon}"></i>
                    </div>
                    <h3 class="feature-title">${feat.title}</h3>
                    <p class="feature-text">${feat.desc}</p>
                </div>
            `).join("");

        // Testimonials
        const reviewsHTML = reviews
            .slice(0, 3)
            .map(rev => `
                <div class="review-card glass-panel fade-in-on-scroll">
                    <div class="review-stars">
                        ${'<i data-lucide="star" class="fill-current"></i>'.repeat(rev.stars)}
                        ${'<i data-lucide="star" class="text-muted"></i>'.repeat(5 - rev.stars)}
                    </div>
                    <p class="review-quote">"${rev.quote}"</p>
                    <div class="reviewer-profile">
                        <div class="reviewer-avatar flex items-center justify-center text-xs font-bold text-muted border border-dashed rounded-full border-color" style="display: flex; align-items: center; justify-content: center; background: rgba(255,255,255,0.02)">
                            ${rev.author.split(' ').map(n=>n[0]).join('')}
                        </div>
                        <div class="reviewer-info">
                            <h4>${rev.author}</h4>
                            <span>${rev.role}</span>
                        </div>
                    </div>
                </div>
            `).join("");

        // Instagram Gallery
        const instagramHTML = AUDIO_DB.instagram
            .map(item => `
                <div class="insta-item">
                    <img src="${item.img}" alt="Acoustic lifestyle" class="insta-img" onerror="this.src='https://picsum.photos/400/400?random=${item.id}'">
                    <div class="insta-overlay">
                        <div class="text-center">
                            <i data-lucide="heart" class="fill-current text-red-500"></i>
                            <p>${item.likes} Likes</p>
                        </div>
                    </div>
                </div>
            `).join("");

        return `
            <div class="page-transition">
                <!-- Hero Section -->
                <section class="hero-section" id="hero-anchor">
                    <div class="hero-bg-glow"></div>
                    <div class="container hero-grid">
                        <div class="hero-content">
                            <span class="section-subtitle">Acoustic Breakthrough</span>
                            <h1 class="hero-title">Hear <br><span class="glow-text">Beyond Gravity.</span></h1>
                            <p class="hero-subtitle">Experience immersive spatial sound with next-generation active noise cancellation and minimalist physical design.</p>
                            <div class="hero-actions">
                                <a href="#products" class="btn btn-primary">Shop Now <i data-lucide="shopping-bag"></i></a>
                                <button class="btn btn-outline" id="hero-recommend-trigger">AI Sound Match <i data-lucide="cpu"></i></button>
                            </div>
                        </div>
                        
                        <div class="hero-3d-container">
                            <canvas id="three-canvas"></canvas>
                            <div class="model-controls">
                                <span class="text-xs font-bold text-muted">COLOR</span>
                                <button class="color-option-btn active" data-color="Matte Black" style="background-color: #0d0d0e;" title="Matte Black"></button>
                                <button class="color-option-btn" data-color="Chrome Silver" style="background-color: #d1d5db;" title="Chrome Silver"></button>
                                <button class="color-option-btn" data-color="Cosmic Purple" style="background-color: #8b5cf6;" title="Cosmic Purple"></button>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Featured Products -->
                <section class="section" style="background: rgba(0,0,0,0.2);">
                    <div class="container">
                        <div class="section-header">
                            <span class="section-subtitle">Exclusive Range</span>
                            <h2 class="section-title">Acoustic Orbits</h2>
                        </div>
                        <div class="carousel-wrapper">
                            <button class="carousel-btn carousel-btn-prev" id="carousel-prev" aria-label="Previous Slide"><i data-lucide="chevron-left"></i></button>
                            <div class="carousel-container" id="featured-carousel">
                                ${products.map(prod => `<div class="carousel-slide">${UI.components.productCard(prod)}</div>`).join("")}
                            </div>
                            <button class="carousel-btn carousel-btn-next" id="carousel-next" aria-label="Next Slide"><i data-lucide="chevron-right"></i></button>
                        </div>
                    </div>
                </section>

                <!-- Features Section -->
                <section class="section">
                    <div class="container">
                        <div class="section-header">
                            <span class="section-subtitle">Anti Gravity Core</span>
                            <h2 class="section-title">Zero Gravity Technology</h2>
                        </div>
                        <div class="features-grid">
                            ${featuresHTML}
                        </div>
                    </div>
                </section>

                <!-- Testimonials -->
                <section class="section" style="background: rgba(0,0,0,0.15);">
                    <div class="container">
                        <div class="section-header">
                            <span class="section-subtitle">Testimonials</span>
                            <h2 class="section-title">Orbital Reviews</h2>
                        </div>
                        <div class="reviews-grid">
                            ${reviewsHTML}
                        </div>
                    </div>
                </section>

                <!-- Instagram Gallery -->
                <section class="section">
                    <div class="container">
                        <div class="section-header">
                            <span class="section-subtitle">Acoustic Lifestyle</span>
                            <h2 class="section-title">#AntiGravityAudio</h2>
                        </div>
                        <div class="insta-grid">
                            ${instagramHTML}
                        </div>
                    </div>
                </section>

                <!-- Newsletter -->
                <section class="section container">
                    <div class="newsletter-panel glass-panel">
                        <span class="section-subtitle">Stay Connected</span>
                        <h2 class="section-title" style="margin-top: 0.5rem;">Join the Gravity Loop</h2>
                        <p style="color: var(--text-secondary); margin-top: 1rem; max-width: 500px; margin-left: auto; margin-right: auto; line-height: 1.6;">
                            Subscribe to receive launch announcements, firmware updates, and exclusive access to limited-edition drops.
                        </p>
                        <form class="newsletter-form" id="newsletter-subscribe">
                            <input type="email" placeholder="Your orbital email..." required>
                            <button type="submit" class="btn btn-primary btn-sm">SUBSCRIBE</button>
                        </form>
                    </div>
                </section>

                <!-- Footer -->
                ${UI.components.footer()}
            </div>
        `;
    },

    // 2. PRODUCTS SHOP VIEW
    renderProducts: (products, activeCategory = 'all', sortOption = 'default') => {
        // Collect all categories
        const categories = ['all', ...new Set(products.map(p => p.category))];
        
        // Render category filters
        const categoryFiltersHTML = categories
            .map(cat => `
                <li class="filter-list-item">
                    <label class="filter-checkbox-label">
                        <input type="checkbox" class="category-filter-checkbox" value="${cat}" ${activeCategory === cat ? 'checked' : ''}>
                        <span style="text-transform: capitalize;">${cat === 'all' ? 'All Orbits' : cat}</span>
                    </label>
                </li>
            `).join("");

        // Product grid list
        const productsHTML = products.length > 0 
            ? products.map(prod => UI.components.productCard(prod)).join("")
            : `
                <div class="text-center" style="grid-column: 1 / -1; padding: 4rem 2rem;">
                    <i data-lucide="frown" style="width: 48px; height: 48px; margin: 0 auto 1rem auto; color: var(--text-muted);"></i>
                    <h3>No Audio Sources Found</h3>
                    <p style="color: var(--text-muted); margin-top: 0.5rem;">Try clearing your filters or widening your price query.</p>
                    <button class="btn btn-outline btn-sm" id="reset-filters-btn" style="margin-top: 1.5rem;">Reset All Filters</button>
                </div>
            `;

        return `
            <div class="page-transition container" style="padding-top: calc(var(--header-height) + 2rem); padding-bottom: 6rem;">
                <div class="section-header" style="margin-bottom: 3rem;">
                    <span class="section-subtitle">Audio Catalog</span>
                    <h1 class="section-title">Explore Soundscapes</h1>
                </div>

                <div class="shop-layout">
                    <!-- Filters Sidebar -->
                    <aside class="filter-sidebar glass-panel">
                        <div class="filter-section">
                            <h3 class="filter-title">Categories</h3>
                            <ul class="filter-list" id="category-filter-list">
                                ${categoryFiltersHTML}
                            </ul>
                        </div>

                        <div class="filter-section">
                            <h3 class="filter-title">Price Range</h3>
                            <div class="price-slider-wrap">
                                <input type="range" id="price-range-slider" min="150" max="450" step="10" value="450">
                                <div class="price-range-inputs">
                                    <span>Min: $150</span>
                                    <span id="price-slider-label">Max: $450</span>
                                </div>
                            </div>
                        </div>

                        <div class="filter-section">
                            <h3 class="filter-title">Colorway</h3>
                            <div class="filter-colors-wrap" style="display: flex; gap: 8px; flex-wrap: wrap;">
                                <button class="color-filter-btn" data-color="Black" style="width: 20px; height: 20px; border-radius: 50%; background: #000; border: 1px solid var(--border-color);"></button>
                                <button class="color-filter-btn" data-color="White" style="width: 20px; height: 20px; border-radius: 50%; background: #fff; border: 1px solid var(--border-color);"></button>
                                <button class="color-filter-btn" data-color="Silver" style="width: 20px; height: 20px; border-radius: 50%; background: #d1d5db; border: 1px solid var(--border-color);"></button>
                                <button class="color-filter-btn" data-color="Purple" style="width: 20px; height: 20px; border-radius: 50%; background: #8b5cf6; border: 1px solid var(--border-color);"></button>
                                <button class="color-filter-btn" data-color="Blue" style="width: 20px; height: 20px; border-radius: 50%; background: #06b6d4; border: 1px solid var(--border-color);"></button>
                            </div>
                        </div>
                    </aside>

                    <!-- Main Grid -->
                    <section class="shop-main">
                        <div class="shop-controls">
                            <div class="shop-results-count">
                                Showing <span id="results-count">${products.length}</span> devices
                            </div>
                            <div class="shop-sort">
                                <select id="sort-select">
                                    <option value="default" ${sortOption === 'default' ? 'selected' : ''}>Sort: Default</option>
                                    <option value="price-low-high" ${sortOption === 'price-low-high' ? 'selected' : ''}>Price: Low to High</option>
                                    <option value="price-high-low" ${sortOption === 'price-high-low' ? 'selected' : ''}>Price: High to Low</option>
                                    <option value="rating" ${sortOption === 'rating' ? 'selected' : ''}>Top Rated</option>
                                </select>
                            </div>
                        </div>

                        <div class="shop-grid" id="shop-products-grid">
                            ${productsHTML}
                        </div>
                    </section>
                </div>
            </div>
            ${UI.components.footer()}
        `;
    },

    // 3. PRODUCT DETAILS VIEW
    renderProductDetails: (product, selectedColorName) => {
        const colorOpt = product.colors.find(c => c.name === selectedColorName) || product.colors[0];
        const selectedImage = product.images[colorOpt.name] || product.image;

        // Render color selectors
        const colorsHTML = product.colors
            .map(c => `
                <button class="detail-color-btn ${c.name === colorOpt.name ? 'active' : ''}" 
                        data-color-name="${c.name}"
                        style="background-color: ${c.hex};" 
                        title="${c.name}">
                </button>
            `).join("");

        // Specifications
        const specsHTML = Object.entries(product.specs)
            .map(([label, val]) => {
                let icon = "info";
                if(label.includes("Battery")) icon = "battery";
                if(label.includes("Bluetooth")) icon = "wifi";
                if(label.includes("ANC") || label.includes("Noise")) icon = "shield";
                if(label.includes("Drivers") || label.includes("Frequency")) icon = "music";
                if(label.includes("Charging")) icon = "zap";
                
                return `
                    <div class="spec-item">
                        <i data-lucide="${icon}"></i>
                        <div class="spec-item-details">
                            <h5>${label}</h5>
                            <p>${val}</p>
                        </div>
                    </div>
                `;
            }).join("");

        // Highlights list
        const highlightsHTML = product.highlights
            .map(h => `<li><i data-lucide="check" class="text-green-500 inline-block mr-2" style="width: 14px; height: 14px; stroke-width: 3;"></i> ${h}</li>`)
            .join("");

        return `
            <div class="page-transition container" style="padding-top: calc(var(--header-height) + 3rem); padding-bottom: 6rem;">
                <a href="#products" class="btn btn-outline btn-sm" style="margin-bottom: 2rem;">
                    <i data-lucide="arrow-left"></i> Back to Shop
                </a>

                <div class="product-details-container">
                    <!-- Gallery -->
                    <div class="product-gallery">
                        <div class="main-product-image glass-panel">
                            <img src="${selectedImage}" id="detail-main-img" alt="${product.name}" onerror="this.src='https://picsum.photos/600/600?random=${product.id}'">
                        </div>
                        <div class="product-thumbs">
                            ${product.colors.map(c => `
                                <button class="thumb-btn ${c.name === colorOpt.name ? 'active' : ''}" data-thumb-color="${c.name}">
                                    <img src="${product.images[c.name] || product.image}" alt="${c.name}" onerror="this.src='https://picsum.photos/200/200?random=${c.name}'">
                                </button>
                            `).join("")}
                        </div>
                    </div>

                    <!-- Details -->
                    <div class="product-info-panel">
                        <span class="product-category">${product.category} Orbit</span>
                        <h1 class="product-detail-name">${product.name}</h1>
                        <div class="product-rating" style="margin-bottom: 1.5rem;">
                            ${'<i data-lucide="star" class="fill-current"></i>'.repeat(Math.floor(product.rating))}
                            ${'<i data-lucide="star" class="text-muted"></i>'.repeat(5 - Math.floor(product.rating))}
                            <span>${product.rating} (${product.reviewsCount} reviews)</span>
                        </div>
                        <div class="product-detail-price">$${product.price}</div>
                        <p class="product-detail-desc">${product.description}</p>

                        <!-- Color Selector -->
                        <div class="product-color-selector">
                            <div class="selector-label">Color: <span id="selected-color-label" style="color: var(--text-primary); text-transform: uppercase;">${colorOpt.name}</span></div>
                            <div class="color-options-wrap" id="detail-color-selector">
                                ${colorsHTML}
                            </div>
                        </div>

                        <!-- Highlights -->
                        <div class="product-highlights-wrap" style="margin-bottom: 2rem;">
                            <div class="selector-label">Highlights</div>
                            <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.9rem; color: var(--text-secondary);">
                                ${highlightsHTML}
                            </ul>
                        </div>

                        <!-- Specs Grid -->
                        <div class="selector-label">Specifications</div>
                        <div class="product-specs-list">
                            ${specsHTML}
                        </div>

                        <!-- Actions -->
                        <div class="purchase-actions">
                            <button class="btn btn-primary" id="detail-add-cart" style="flex: 1;">
                                ADD TO CART <i data-lucide="shopping-bag"></i>
                            </button>
                            <button class="btn btn-outline" id="detail-wishlist" style="padding: 0.8rem 1.2rem;">
                                <i data-lucide="heart" id="detail-wishlist-icon"></i>
                            </button>
                            <button class="btn btn-outline" id="detail-buy-now" style="background: var(--text-primary); color: var(--bg-primary); border-color: var(--text-primary); flex: 1;">
                                BUY NOW <i data-lucide="zap"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            ${UI.components.footer()}
        `;
    },

    // 4. ABOUT US VIEW
    renderAbout: () => {
        return `
            <div class="page-transition container" style="padding-top: calc(var(--header-height) + 4rem); padding-bottom: 6rem;">
                <div class="section-header">
                    <span class="section-subtitle">Our Manifesto</span>
                    <h1 class="section-title">Defying Sound Gravity</h1>
                </div>

                <div class="about-grid" style="margin-bottom: 6rem;">
                    <div class="about-img-wrap glass-panel">
                        <img src="assets/images/about_brand.jpg" alt="Anti Gravity Labs" onerror="this.src='https://picsum.photos/600/500?random=about'">
                    </div>
                    <div class="about-info">
                        <h3>We believe audio should feel weightless.</h3>
                        <p>Founded in 2024 by a coalition of rogue acoustic physicists and design perfectionists, Anti Gravity Audio was born out of dissatisfaction with commercial audio giants. Traditional headphones are heavy, cluttered with unnecessary logos, and tune their audio signature to mimic flat, muddy frequencies.</p>
                        <p>We re-engineered the listening environment. By utilizing state-of-the-art Beryllium transducers, aerospace-grade physical polymers, and vacuum active noise isolation systems, we create a soundstage that detaches you from the pull of your environment. You don't just listen to the music—you enter orbit inside it.</p>
                        <a href="#products" class="btn btn-primary">Browse the Orbits <i data-lucide="arrow-right"></i></a>
                    </div>
                </div>

                <div class="section-header">
                    <span class="section-subtitle">Core Pillars</span>
                    <h2 class="section-title">Why Anti Gravity?</h2>
                </div>
                <div class="features-grid">
                    <div class="feature-card glass-panel">
                        <div class="feature-icon-container"><i data-lucide="feather"></i></div>
                        <h3 class="feature-title">Weightless Comfort</h3>
                        <p class="feature-text">Our structural bands use titanium-alloy memories to distribute load evenly, preventing temporal pressure fatigue during hours-long listening blocks.</p>
                    </div>
                    <div class="feature-card glass-panel">
                        <div class="feature-icon-container"><i data-lucide="shield-check"></i></div>
                        <h3 class="feature-title">Vacuum Isolation</h3>
                        <p class="feature-text">Custom DSPs analyze surrounding ambient frequency graphs, generating precise anti-soundscapes to isolate you in a silent, static bubble.</p>
                    </div>
                    <div class="feature-card glass-panel">
                        <div class="feature-icon-container"><i data-lucide="audio-lines"></i></div>
                        <h3 class="feature-title">Uncolored Audio</h3>
                        <p class="feature-text">We tune our drivers to a highly detailed, open soundstage, ensuring you hear vocals, midtones, and high-frequency resonances exactly as they were engineered.</p>
                    </div>
                </div>
            </div>
            ${UI.components.footer()}
        `;
    },

    // 5. REVIEWS VIEW
    renderReviews: (reviews) => {
        const reviewCards = reviews
            .map(rev => `
                <div class="review-card glass-panel">
                    <div class="review-stars">
                        ${'<i data-lucide="star" class="fill-current"></i>'.repeat(rev.stars)}
                        ${'<i data-lucide="star" class="text-muted"></i>'.repeat(5 - rev.stars)}
                    </div>
                    <h3 style="font-family: var(--font-heading); font-size: 1.1rem; font-weight: 700; margin-bottom: 0.5rem;">${rev.title}</h3>
                    <p class="review-quote" style="margin-bottom: 1.5rem;">"${rev.quote}"</p>
                    <div class="reviewer-profile">
                        <div class="reviewer-avatar" style="display: flex; align-items: center; justify-content: center; background: rgba(255,255,255,0.02); font-size: 0.75rem; font-weight: 700; border: 1px solid var(--border-color);">
                            ${rev.author.split(' ').map(n=>n[0]).join('')}
                        </div>
                        <div class="reviewer-info">
                            <h4>${rev.author}</h4>
                            <span>${rev.role || 'Verified Customer'} - ${rev.date}</span>
                        </div>
                    </div>
                </div>
            `).join("");

        return `
            <div class="page-transition container" style="padding-top: calc(var(--header-height) + 4rem); padding-bottom: 6rem;">
                <div class="section-header">
                    <span class="section-subtitle">Customer Voices</span>
                    <h1 class="section-title">Orbital Testimonials</h1>
                </div>

                <div class="reviews-layout" style="display: grid; grid-template-columns: 1fr 2fr; gap: 4rem;">
                    <!-- Left Column: Summary & Write Review -->
                    <div class="reviews-summary-panel glass-panel" style="padding: 2.5rem; height: fit-content;">
                        <h2 style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800;">4.8</h2>
                        <div class="review-stars" style="margin: 0.5rem 0 1rem 0;">
                            <i data-lucide="star" class="fill-current"></i>
                            <i data-lucide="star" class="fill-current"></i>
                            <i data-lucide="star" class="fill-current"></i>
                            <i data-lucide="star" class="fill-current"></i>
                            <i data-lucide="star" class="fill-current"></i>
                        </div>
                        <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.6; margin-bottom: 2rem;">
                            Based on over 300+ global ratings. 97% of reviewers recommend our sound architecture.
                        </p>
                        
                        <h4 style="font-family: var(--font-heading); font-weight: 700; margin-bottom: 1rem;">Share Your Experience</h4>
                        <form id="write-review-form" class="contact-form" style="gap: 1rem;">
                            <div class="form-group">
                                <label>Your Name</label>
                                <input type="text" id="rev-form-name" required>
                            </div>
                            <div class="form-group">
                                <label>Review Title</label>
                                <input type="text" id="rev-form-title" placeholder="Summary of experience" required>
                            </div>
                            <div class="form-group">
                                <label>Rating</label>
                                <select id="rev-form-stars" style="background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); border-radius: 8px; padding: 0.8rem; color: var(--text-primary);">
                                    <option value="5">5 Stars - Outstanding</option>
                                    <option value="4">4 Stars - Very Good</option>
                                    <option value="3">3 Stars - Average</option>
                                    <option value="2">2 Stars - Below expectations</option>
                                    <option value="1">1 Star - Unusable</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Review Details</label>
                                <textarea id="rev-form-text" rows="4" placeholder="How does the music sound?" required></textarea>
                            </div>
                            <button type="submit" class="btn btn-primary btn-sm btn-block">Submit Review</button>
                        </form>
                    </div>

                    <!-- Right Column: Reviews Grid -->
                    <div class="reviews-list-col" style="display: flex; flex-direction: column; gap: 2rem;" id="reviews-feed">
                        ${reviewCards}
                    </div>
                </div>
            </div>
            ${UI.components.footer()}
        `;
    },

    // 6. BLOG VIEW
    renderBlog: (blogPosts) => {
        const blogHTML = blogPosts
            .map(post => `
                <article class="blog-card glass-panel" data-blog-id="${post.id}" style="cursor: pointer;">
                    <div class="blog-img-container">
                        <img src="${post.image}" alt="${post.title}" class="blog-img" onerror="this.src='https://picsum.photos/600/400?random=${post.id}'">
                    </div>
                    <div class="blog-card-content">
                        <span class="blog-date">${post.date} &bull; ${post.category}</span>
                        <h3 class="blog-title">${post.title}</h3>
                        <p class="blog-excerpt">${post.excerpt}</p>
                        <span class="blog-readmore">READ JOURNAL <i data-lucide="arrow-right"></i></span>
                    </div>
                </article>
            `).join("");

        return `
            <div class="page-transition container" style="padding-top: calc(var(--header-height) + 4rem); padding-bottom: 6rem;">
                <div class="section-header">
                    <span class="section-subtitle">Audio Chronicles</span>
                    <h1 class="section-title">The Gravity Journal</h1>
                </div>

                <div class="blog-grid" id="blog-posts-grid">
                    ${blogHTML}
                </div>
            </div>
            ${UI.components.footer()}
        `;
    },

    // 6b. BLOG DETAILS DETAILED VIEW
    renderBlogDetail: (post) => {
        return `
            <div class="page-transition container" style="padding-top: calc(var(--header-height) + 3rem); padding-bottom: 6rem;">
                <a href="#blog" class="btn btn-outline btn-sm" style="margin-bottom: 2rem;">
                    <i data-lucide="arrow-left"></i> Back to Journal
                </a>

                <article class="glass-panel" style="padding: 3rem; max-width: 800px; margin: 0 auto;">
                    <span class="blog-date" style="font-weight: 700; color: var(--accent-blue); letter-spacing: 1px; font-size: 0.8rem; text-transform: uppercase;">
                        ${post.date} &bull; ${post.category} &bull; ${post.readTime}
                    </span>
                    <h1 style="font-family: var(--font-heading); font-size: 2.8rem; font-weight: 800; line-height: 1.15; margin-top: 1rem; margin-bottom: 2rem;">
                        ${post.title}
                    </h1>

                    <div style="width: 100%; height: 350px; border-radius: var(--border-radius-md); overflow: hidden; margin-bottom: 2.5rem;">
                        <img src="${post.image}" alt="${post.title}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.src='https://picsum.photos/800/400?random=${post.id}'">
                    </div>

                    <div class="blog-content-markdown" style="font-size: 1.05rem; line-height: 1.8; color: var(--text-secondary);">
                        <p style="margin-bottom: 1.5rem;">${post.content}</p>
                        <p style="margin-bottom: 1.5rem;">As we push the envelope of audio delivery, we constantly face the balance of isolation versus realism. When engineering anti-frequency arrays, the DSP must not only output inverted sound waves but do so selectively. Certain high-frequency resonances must remain intact to ensure the listeners stay aware of their mechanical surroundings when in transparency modes.</p>
                        <p style="margin-bottom: 1.5rem;">The research team at Anti Gravity Labs will continue to study these cognitive acoustic patterns, publishing regular findings and integrating mathematical firmware refinements in all updates. Stay connected to our orbits to learn more.</p>
                    </div>

                    <div style="border-top: 1px solid var(--border-color); padding-top: 2rem; margin-top: 3rem; display: flex; justify-content: space-between; align-items: center;">
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <div style="width: 40px; height: 40px; border-radius: 50%; background: var(--border-color); display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 700;">AG</div>
                            <div>
                                <h5 style="font-size: 0.85rem; font-weight: 700;">Anti Gravity Editorial</h5>
                                <span style="font-size: 0.75rem; color: var(--text-muted);">Acoustic Science Team</span>
                            </div>
                        </div>
                        <div class="social-share" style="display: flex; gap: 10px; color: var(--text-secondary);">
                            <a href="#" style="hover: color: var(--text-primary);"><i data-lucide="twitter"></i></a>
                            <a href="#" style="hover: color: var(--text-primary);"><i data-lucide="instagram"></i></a>
                        </div>
                    </div>
                </article>
            </div>
            ${UI.components.footer()}
        `;
    },

    // 7. CONTACT VIEW
    renderContact: () => {
        return `
            <div class="page-transition container" style="padding-top: calc(var(--header-height) + 4rem); padding-bottom: 6rem;">
                <div class="section-header">
                    <span class="section-subtitle">Reach Us</span>
                    <h1 class="section-title">Connect with the System</h1>
                </div>

                <div class="contact-grid">
                    <!-- Details Info -->
                    <div class="contact-info-panel">
                        <div>
                            <h2 style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800; margin-bottom: 1rem;">Direct Frequencies</h2>
                            <p style="color: var(--text-secondary); line-height: 1.6;">Have questions about shipping coordinates, firmware calibration, or bulk orders? Connect directly with our support matrix.</p>
                        </div>

                        <div class="contact-detail-item">
                            <div class="contact-icon-box"><i data-lucide="map-pin"></i></div>
                            <div class="contact-text-box">
                                <h4>Headquarters</h4>
                                <p>01 Gravity Orbit Way, Suite 404<br>Acoustic Valley, CA 94025</p>
                            </div>
                        </div>

                        <div class="contact-detail-item">
                            <div class="contact-icon-box"><i data-lucide="mail"></i></div>
                            <div class="contact-text-box">
                                <h4>Support Node</h4>
                                <p>frequencies@antigravityaudio.com<br>support@antigravityaudio.com</p>
                            </div>
                        </div>

                        <div class="contact-detail-item">
                            <div class="contact-icon-box"><i data-lucide="phone"></i></div>
                            <div class="contact-text-box">
                                <h4>Comms Hotline</h4>
                                <p>+1 (800) Zero-Gravity<br>Mon-Fri, 9am - 6pm EST</p>
                            </div>
                        </div>
                    </div>

                    <!-- Contact Form -->
                    <div class="contact-form-panel glass-panel">
                        <form id="contact-form" class="contact-form">
                            <div class="form-group-row">
                                <div class="form-group">
                                    <label>First Name</label>
                                    <input type="text" id="contact-fname" required>
                                </div>
                                <div class="form-group">
                                    <label>Last Name</label>
                                    <input type="text" id="contact-lname" required>
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <label>Orbital Email</label>
                                <input type="email" id="contact-email" required>
                            </div>

                            <div class="form-group">
                                <label>Subject</label>
                                <select id="contact-subject" style="background: rgba(255, 255, 255, 0.02); border: 1px solid var(--border-color); border-radius: 8px; padding: 0.8rem 1rem; color: var(--text-primary);">
                                    <option value="sales">Product Order & Sales</option>
                                    <option value="support">Technical Support & Firmware</option>
                                    <option value="press">Press & Collaborations</option>
                                </select>
                            </div>

                            <div class="form-group">
                                <label>Transmission Content</label>
                                <textarea id="contact-message" rows="5" placeholder="Type message..." required></textarea>
                            </div>

                            <button type="submit" class="btn btn-primary">Transmit Signal <i data-lucide="send"></i></button>
                        </form>
                    </div>
                </div>
            </div>
            ${UI.components.footer()}
        `;
    },

    // 8. CHECKOUT VIEW
    renderCheckout: (cartItems, totals, discountApplied = 0) => {
        const itemsHTML = cartItems
            .map(item => `
                <div style="display: flex; justify-content: space-between; align-items: center; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color); margin-bottom: 1rem;">
                    <div style="display: flex; gap: 10px; align-items: center;">
                        <div style="width: 44px; height: 44px; background: rgba(0,0,0,0.2); border-radius: 4px; padding: 3px; display: flex; align-items: center; justify-content: center;">
                            <img src="${item.product.images[item.color] || item.product.image}" style="max-width: 90%; max-height: 90%; object-fit: contain;">
                        </div>
                        <div>
                            <h5 style="font-size: 0.85rem; font-weight: 700;">${item.product.name}</h5>
                            <span style="font-size: 0.7rem; color: var(--text-muted); text-transform: uppercase;">${item.color} &bull; Qty: ${item.qty}</span>
                        </div>
                    </div>
                    <span style="font-size: 0.85rem; font-weight: 700;">$${(item.product.price * item.qty).toFixed(2)}</span>
                </div>
            `).join("");

        return `
            <div class="page-transition container" style="padding-top: calc(var(--header-height) + 3rem); padding-bottom: 6rem;">
                <div class="section-header" style="margin-bottom: 3rem;">
                    <span class="section-subtitle">Gateway Secure</span>
                    <h1 class="section-title">Orbital Checkout</h1>
                </div>

                <div class="checkout-layout">
                    <!-- Left: Form Steps -->
                    <div class="checkout-steps-container">
                        <!-- Step 1: Shipping -->
                        <div class="checkout-step-block glass-panel">
                            <h3 class="checkout-step-title">
                                <span class="checkout-step-num">1</span> SHIPPING PROTOCOLS
                            </h3>
                            <form id="shipping-form" class="contact-form">
                                <div class="form-group-row">
                                    <div class="form-group">
                                        <label>Full Name</label>
                                        <input type="text" id="chk-name" required value="Marcus Aurelius">
                                    </div>
                                    <div class="form-group">
                                        <label>Phone Number</label>
                                        <input type="tel" id="chk-phone" required value="+1 (555) 300-8888">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label>Shipping Address</label>
                                    <input type="text" id="chk-addr" required value="404 Gravity Well Avenue">
                                </div>
                                <div class="form-group-row">
                                    <div class="form-group">
                                        <label>City</label>
                                        <input type="text" id="chk-city" required value="San Francisco">
                                    </div>
                                    <div class="form-group">
                                        <label>State / Region</label>
                                        <input type="text" id="chk-state" required value="CA">
                                    </div>
                                    <div class="form-group">
                                        <label>Postal Code</label>
                                        <input type="text" id="chk-zip" required value="94101">
                                    </div>
                                </div>
                            </form>
                        </div>

                        <!-- Step 2: Payment -->
                        <div class="checkout-step-block glass-panel">
                            <h3 class="checkout-step-title">
                                <span class="checkout-step-num">2</span> SECURE GATEWAY METHOD
                            </h3>
                            <form id="payment-form" class="contact-form">
                                <div class="form-group" style="margin-bottom: 1.5rem;">
                                    <label>Card Number</label>
                                    <div style="position: relative;">
                                        <input type="text" id="chk-card" placeholder="4242 4242 4242 4242" required value="4242424242424242" style="padding-left: 3rem;">
                                        <i data-lucide="credit-card" style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--text-muted); width: 18px; height: 18px;"></i>
                                    </div>
                                </div>
                                <div class="form-group-row">
                                    <div class="form-group">
                                        <label>Expiration Date</label>
                                        <input type="text" id="chk-exp" placeholder="MM/YY" required value="12/28">
                                    </div>
                                    <div class="form-group">
                                        <label>Security Code (CVC)</label>
                                        <input type="text" id="chk-cvc" placeholder="***" required value="342">
                                    </div>
                                </div>
                            </form>
                        </div>

                        <button class="btn btn-primary btn-block" id="submit-order-btn">
                            AUTHORIZE ORDER ($${totals.total.toFixed(2)}) <i data-lucide="shield-check"></i>
                        </button>
                    </div>

                    <!-- Right: Order Summary Sidebar -->
                    <div class="checkout-summary-panel glass-panel">
                        <h3 class="filter-title" style="margin-bottom: 1.5rem;">Review Cart</h3>
                        
                        <div class="checkout-summary-items">
                            ${itemsHTML}
                        </div>

                        <div class="summary-row">
                            <span>Subtotal</span>
                            <span>$${totals.subtotal.toFixed(2)}</span>
                        </div>
                        ${discountApplied > 0 ? `
                            <div class="summary-row discount-row">
                                <span>Promo Discount (${discountApplied}%)</span>
                                <span>-$${totals.discount.toFixed(2)}</span>
                            </div>
                        ` : ''}
                        <div class="summary-row">
                            <span>Shipping Protocols</span>
                            <span class="free-shipping">SECURE FREE</span>
                        </div>
                        <div class="summary-row total-row">
                            <span>Final Charge</span>
                            <span>$${totals.total.toFixed(2)}</span>
                        </div>

                        <div style="display: flex; gap: 8px; align-items: center; color: var(--text-muted); font-size: 0.75rem; justify-content: center; margin-top: 1.5rem;">
                            <i data-lucide="lock" style="width: 12px; height: 12px;"></i>
                            <span>Military-Grade AES 256bit Encrypted Transaction</span>
                        </div>
                    </div>
                </div>
            </div>
            ${UI.components.footer()}
        `;
    },

    // 8b. SUCCESS SCREEN VIEW
    renderOrderSuccess: (orderId, total) => {
        return `
            <div class="page-transition container text-center" style="padding-top: calc(var(--header-height) + 5rem); padding-bottom: 6rem; max-width: 600px;">
                <div class="glass-panel" style="padding: 4rem 2rem;">
                    <i data-lucide="check-circle" class="icon-glow-success" style="width: 72px; height: 72px; margin: 0 auto 2rem auto;"></i>
                    <h1 style="font-family: var(--font-heading); font-size: 2.5rem; font-weight: 800; margin-bottom: 1rem;">Orbit Achieved!</h1>
                    <p style="color: var(--text-secondary); font-size: 1rem; line-height: 1.6; margin-bottom: 2rem;">
                        Your payment has been successfully authorized. Your headphones are being packaged in our vacuum chambers for shipment.
                    </p>

                    <div style="background: rgba(255,255,255,0.01); border: 1px solid var(--border-color); border-radius: var(--border-radius-sm); padding: 1.5rem; margin-bottom: 2.5rem; text-align: left;">
                        <div style="display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.8rem;">
                            <span>Orbital Receipt ID:</span>
                            <span style="color: var(--text-primary); font-family: monospace; font-weight: 600;">${orderId}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.8rem;">
                            <span>Total Authorized:</span>
                            <span style="color: var(--accent-blue); font-weight: 700;">$${total}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--text-secondary);">
                            <span>Delivery Status:</span>
                            <span style="color: #10b981; font-weight: 700; text-transform: uppercase;">Pre-orbit prep</span>
                        </div>
                    </div>

                    <div style="display: flex; gap: 1.2rem; justify-content: center;">
                        <a href="#home" class="btn btn-primary">Return Home</a>
                        <a href="#products" class="btn btn-outline">Shop More</a>
                    </div>
                </div>
            </div>
            ${UI.components.footer()}
        `;
    },

    // COMPONENT SUB-TEMPLATES
    components: {
        productCard: (product) => {
            const hasColors = product.colors && product.colors.length > 0;
            const primaryColor = hasColors ? product.colors[0].name : "";
            
            // Check if product is in wishlist
            const isInWishlist = APP_STATE?.wishlist?.includes(product.id) ? "wishlist-active" : "";

            return `
                <div class="product-card glass-panel fade-in-on-scroll" data-product-id="${product.id}">
                    <div class="product-image-container">
                        <img src="${product.image}" alt="${product.name}" class="product-img" onerror="this.src='https://picsum.photos/400/400?random=${product.id}'">
                        <div class="product-card-actions">
                            <button class="card-action-btn ${isInWishlist} card-wishlist-toggle" data-id="${product.id}" aria-label="Save to Orbit"><i data-lucide="heart"></i></button>
                            <button class="card-action-btn card-quick-view" data-id="${product.id}" aria-label="Quick View"><i data-lucide="eye"></i></button>
                        </div>
                    </div>
                    <div class="product-details-summary">
                        <span class="product-category">${product.category}</span>
                        <h3 class="product-name"><a href="#product-${product.id}">${product.name}</a></h3>
                        <div class="product-rating">
                            ${'<i data-lucide="star" class="fill-current"></i>'.repeat(Math.floor(product.rating))}
                            ${'<i data-lucide="star" class="text-muted"></i>'.repeat(5 - Math.floor(product.rating))}
                            <span>(${product.reviewsCount})</span>
                        </div>
                        <div class="product-bottom-row">
                            <span class="product-price">$${product.price}</span>
                            <button class="btn btn-primary btn-xs add-to-cart-btn" data-id="${product.id}" data-color="${primaryColor}">
                                ADD TO CART <i data-lucide="shopping-bag"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        },

        footer: () => {
            return `
                <footer class="premium-footer">
                    <div class="container footer-grid">
                        <div class="footer-info-col">
                            <a href="#home" class="footer-logo">
                                <span class="footer-logo-dot"></span>
                                <span>AG.AUDIO</span>
                            </a>
                            <p class="footer-text">
                                Disrupting modern acoustic technology by engineering weightless, uncolored high-resolution audio experiences.
                            </p>
                            <div class="footer-social-row">
                                <a href="#" class="footer-social-link"><i data-lucide="instagram"></i></a>
                                <a href="#" class="footer-social-link"><i data-lucide="twitter"></i></a>
                                <a href="#" class="footer-social-link"><i data-lucide="youtube"></i></a>
                            </div>
                        </div>

                        <div>
                            <h4 class="footer-title">Soundscapes</h4>
                            <ul class="footer-links">
                                <li><a href="#product-gravity-x1" class="footer-link-item">Gravity X1 Flagship</a></li>
                                <li><a href="#product-orbit-air" class="footer-link-item">Orbit Air Commute</a></li>
                                <li><a href="#product-singularity-pro" class="footer-link-item">Singularity Pro Gaming</a></li>
                                <li><a href="#products" class="footer-link-item">View All Audio</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 class="footer-title">Chronicles</h4>
                            <ul class="footer-links">
                                <li><a href="#about" class="footer-link-item">Our Story</a></li>
                                <li><a href="#blog" class="footer-link-item">Acoustic Research</a></li>
                                <li><a href="#reviews" class="footer-link-item">Customer Reviews</a></li>
                                <li><a href="#contact" class="footer-link-item">Contact Matrix</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 class="footer-title">Support Matrix</h4>
                            <ul class="footer-links">
                                <li><a href="#" class="footer-link-item">Firmware Downloads</a></li>
                                <li><a href="#" class="footer-link-item">Coordinates Shipping</a></li>
                                <li><a href="#" class="footer-link-item">Warranty Registry</a></li>
                                <li><a href="#" class="footer-link-item">Secure Returns</a></li>
                            </ul>
                        </div>
                    </div>

                    <div class="container footer-bottom">
                        <p>&copy; 2026 Anti Gravity Audio Inc. All physical rights reserved.</p>
                        <div class="footer-bottom-links">
                            <a href="#">Security Protocol</a>
                            <a href="#">Privacy Loop</a>
                            <a href="#">Sensory Terms</a>
                        </div>
                    </div>
                </footer>
            `;
        }
    }
};

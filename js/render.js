// Helper to generate the product card HTML
function createProductCard(product) {
    let priceHtml = `₹ ${product.price}`;
    if (product.originalPrice) {
        priceHtml = `<del>₹ ${product.originalPrice}</del> ₹ ${product.price}`;
    }

    let badgeHtml = '';
    if (product.badge) {
        const badgeClass = product.badge.toLowerCase() === 'sale' ? 'badge-sale' : 'badge-new';
        badgeHtml = `<div class="badge ${badgeClass}">${product.badge}</div>`;
    }

    return `
        <a href="product.html?id=${product.id}" class="product-card animate-fade-in">
            ${badgeHtml}
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null; this.src='https://via.placeholder.com/400x500?text=Product';">
            </div>
            <div class="product-info">
                <div class="product-category">${product.subcategory || product.type || ''}</div>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">${priceHtml}</div>
            </div>
        </a>
    `;
}

// Function to render a list of products into a container
function renderProducts(productsToRender, containerSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return; // if container is not found on page

    // Loading effect
    container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px;">
            <i class="fa-solid fa-spinner fa-spin" style="font-size: 2rem; color: var(--clr-primary);"></i>
            <p style="margin-top: 10px; color: var(--clr-text-muted);">Loading products...</p>
        </div>
    `;

    setTimeout(() => {
        if (productsToRender.length === 0) {
            container.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 40px; font-size: 1.2rem; color: #666;">No products found matching your criteria.</div>`;
            return;
        }

        const html = productsToRender.map(product => createProductCard(product)).join('');
        container.innerHTML = html;
    }, 400); // 400ms delay for smoothness
}

// Function to load product details on product.html
function loadProductDetails() {
    const params = new URLSearchParams(window.location.search);
    const productId = parseInt(params.get('id'));

    if (!productId) return; // Not on product page or no ID

    const product = products.find(p => p.id === productId);
    
    if (!product) {
        document.querySelector('.product-detail-layout').innerHTML = '<h2>Product not found.</h2>';
        return;
    }

    // Update Breadcrumbs
    const breadcrumb = document.querySelector('.breadcrumb');
    if (breadcrumb) {
        breadcrumb.innerHTML = `Home / ${product.category.charAt(0).toUpperCase() + product.category.slice(1)} / ${product.subcategory || product.type || ''} / ${product.name}`;
    }

    // Update Title
    document.title = `${product.name} | AURA`;

    // Update Main Image & Thumbnails
    const mainImg = document.querySelector('.gallery-main img');
    if (mainImg) {
        mainImg.src = product.image;
        mainImg.onerror = function() { this.onerror=null; this.src='https://via.placeholder.com/400x500?text=Product'; };
    }

    const thumbnails = document.querySelectorAll('.gallery-thumbnails img');
    thumbnails.forEach(thumb => {
        thumb.src = product.image; // For demo, using same image for all thumbs
        thumb.onerror = function() { this.onerror=null; this.src='https://via.placeholder.com/400x500?text=Product'; };
    });

    // Update Details
    const categoryTag = document.querySelector('.category-tag');
    if (categoryTag) categoryTag.textContent = product.subcategory || product.type || '';

    const titleElem = document.querySelector('.product-info-detail h1');
    if (titleElem) titleElem.textContent = product.name;

    const priceElem = document.querySelector('.price');
    if (priceElem) {
        if (product.originalPrice) {
            priceElem.innerHTML = `<del style="font-size:1.2rem; color:#888;">₹ ${product.originalPrice}</del> ₹ ${product.price}`;
        } else {
            priceElem.textContent = `₹ ${product.price}`;
        }
    }

    const descElem = document.querySelector('.product-desc');
    if (descElem) descElem.textContent = product.description || '';
}

// Global initialization
document.addEventListener('DOMContentLoaded', () => {
    // If we are on product.html, load product details
    if (window.location.pathname.includes('product.html')) {
        loadProductDetails();
        // Render some recommendations
        const relatedProducts = products.filter(p => p.category === 'women').slice(0, 4); // Example filter
        renderProducts(relatedProducts, '.products-section .product-grid');
    }
});

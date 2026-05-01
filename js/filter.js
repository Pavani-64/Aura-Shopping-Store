// Function to handle global search
function setupSearch() {
    const searchInputs = document.querySelectorAll('.nav-search input');
    
    searchInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            
            // If we are not on shop.html, we might want to redirect to shop.html with a query param
            // For simplicity, if they search, we can filter whatever grid is on the current page.
            // If they are on index.html and search, it will try to find a .product-grid.
            
            let gridSelector = '.product-grid';
            let grid = document.querySelector(gridSelector);
            
            if (grid) {
                // If there's an active category tab, filter by both category and search
                const activeTab = document.querySelector('.category-tab.active');
                let categoryFilter = activeTab ? activeTab.dataset.category : 'all';
                
                // If we are on women.html, men.html, accessories.html, restrict by that page's category
                const path = window.location.pathname;
                if (path.includes('women.html')) categoryFilter = 'women';
                if (path.includes('men.html')) categoryFilter = 'men';
                if (path.includes('accessories.html')) categoryFilter = 'accessories';

                let filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchTerm));
                
                if (categoryFilter !== 'all') {
                    filteredProducts = filteredProducts.filter(p => p.category === categoryFilter);
                }

                renderProducts(filteredProducts, gridSelector);
            }
        });
    });
}

// Function to handle category tabs on shop.html
function setupCategoryTabs() {
    const tabs = document.querySelectorAll('.category-tab');
    if (tabs.length === 0) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            // Remove active class from all
            tabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked
            e.target.classList.add('active');

            const category = e.target.dataset.category;
            let filteredProducts = products;

            if (category !== 'all') {
                filteredProducts = products.filter(p => p.category === category);
            }

            renderProducts(filteredProducts, '.product-grid');
        });
    });
}

// Function to handle subcategory filters on women.html
function setupWomenSubcategoryFilters() {
    const womenProducts = products.filter(p => p.category === 'women');
    const tabs = document.querySelectorAll('.subcategory-tab');
    const bentoItems = document.querySelectorAll('.bento-item');
    const gridSelector = 'main .product-grid';

    function filterBySubcategory(subcategory) {
        tabs.forEach(t => {
            if (t.dataset.subcategory === subcategory) {
                t.classList.add('active', 'btn-primary');
                t.classList.remove('btn-secondary');
            } else {
                t.classList.remove('active', 'btn-primary');
                t.classList.add('btn-secondary');
            }
        });

        let filtered = womenProducts;
        if (subcategory !== 'all') {
            filtered = womenProducts.filter(p => p.subcategory === subcategory);
        }
        renderProducts(filtered, gridSelector);
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            const subcategory = e.target.dataset.subcategory;
            filterBySubcategory(subcategory);
        });
    });

    bentoItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const subcategory = item.dataset.subcategory;
            if (subcategory) {
                filterBySubcategory(subcategory);
            }
        });
    });
}

// Function to handle subcategory filters on men.html
function setupMenSubcategoryFilters() {
    const menProducts = products.filter(p => p.category === 'men');
    const tabs = document.querySelectorAll('.subcategory-tab');
    const bentoItems = document.querySelectorAll('.bento-item');
    const gridSelector = 'main .product-grid';

    function filterBySubcategory(subcategory) {
        tabs.forEach(t => {
            if (t.dataset.subcategory === subcategory) {
                t.classList.add('active', 'btn-primary');
                t.classList.remove('btn-secondary');
            } else {
                t.classList.remove('active', 'btn-primary');
                t.classList.add('btn-secondary');
            }
        });

        let filtered = menProducts;
        if (subcategory !== 'all') {
            filtered = menProducts.filter(p => p.subcategory === subcategory);
        }
        renderProducts(filtered, gridSelector);
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            const subcategory = e.target.dataset.subcategory;
            filterBySubcategory(subcategory);
        });
    });

    bentoItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const subcategory = item.dataset.subcategory;
            if (subcategory) {
                filterBySubcategory(subcategory);
            }
        });
    });
}

// Function to handle subcategory filters on accessories.html
function setupAccSubcategoryFilters() {
    const accProducts = products.filter(p => p.category === 'accessories');
    const tabs = document.querySelectorAll('.subcategory-tab');
    const bentoItems = document.querySelectorAll('.bento-item');
    const gridSelector = 'main .product-grid';

    function filterBySubcategory(subcategory) {
        tabs.forEach(t => {
            if (t.dataset.subcategory === subcategory) {
                t.classList.add('active', 'btn-primary');
                t.classList.remove('btn-secondary');
            } else {
                t.classList.remove('active', 'btn-primary');
                t.classList.add('btn-secondary');
            }
        });

        let filtered = accProducts;
        if (subcategory !== 'all') {
            filtered = accProducts.filter(p => p.subcategory === subcategory);
        }
        renderProducts(filtered, gridSelector);
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            const subcategory = e.target.dataset.subcategory;
            filterBySubcategory(subcategory);
        });
    });

    bentoItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const subcategory = item.dataset.subcategory;
            if (subcategory) {
                filterBySubcategory(subcategory);
            }
        });
    });
}

// Function to initialize the page based on its URL
function initializePage() {
    const path = window.location.pathname;
    
    if (path.includes('shop.html')) {
        renderProducts(products, '.shop-layout section .product-grid');
        setupCategoryTabs();
    } 
    else if (path.includes('women.html')) {
        renderProducts(products.filter(p => p.category === 'women'), 'main .product-grid');
        setupWomenSubcategoryFilters();
    }
    else if (path.includes('men.html')) {
        renderProducts(products.filter(p => p.category === 'men'), 'main .product-grid');
        setupMenSubcategoryFilters();
    }
    else if (path.includes('accessories.html')) {
        renderProducts(products.filter(p => p.category === 'accessories'), 'main .product-grid');
        setupAccSubcategoryFilters();
    }
    else if (path.includes('index.html') || path === '/' || path.endsWith('/Clothing ecommerce_website/')) {
        // Render some featured products on index
        renderProducts(products.slice(0, 4), 'section .product-grid');
    }

    setupSearch();
}

document.addEventListener('DOMContentLoaded', initializePage);

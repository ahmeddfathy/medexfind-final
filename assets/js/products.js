// Mock Products Data
const productsData = [
    {
        id: 1,
        name: 'باراسيتامول 500 مجم',
        scientificName: 'Paracetamol',
        category: 'pain',
        manufacturer: 'شركة الدواء',
        image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop',
        purchasePrice: 25.00,
        salePrice: 35.00,
        discount: 10,
        finalPrice: 31.50,
        quantity: 150,
        unit: 'box',
        reorderLevel: 20,
        status: 'in-stock',
        barcode: '123456789012'
    },
    {
        id: 2,
        name: 'أموكسيسيللين 500 مجم',
        scientificName: 'Amoxicillin',
        category: 'antibiotics',
        manufacturer: 'فارما',
        image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=400&fit=crop',
        purchasePrice: 45.00,
        salePrice: 60.00,
        discount: 0,
        finalPrice: 60.00,
        quantity: 18,
        unit: 'box',
        reorderLevel: 20,
        status: 'low-stock',
        barcode: '123456789013'
    },
    {
        id: 3,
        name: 'فيتامين سي فوار',
        scientificName: 'Vitamin C',
        category: 'vitamins',
        manufacturer: 'هيلث كير',
        image: 'https://images.unsplash.com/photo-1550572017-4a6e8d8d3e0e?w=400&h=400&fit=crop',
        purchasePrice: 30.00,
        salePrice: 45.00,
        discount: 15,
        finalPrice: 38.25,
        quantity: 0,
        unit: 'box',
        reorderLevel: 15,
        status: 'out-stock',
        barcode: '123456789014'
    },
    {
        id: 4,
        name: 'أوميبرازول 20 مجم',
        scientificName: 'Omeprazole',
        category: 'pain',
        manufacturer: 'ميديكال',
        image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=400&fit=crop',
        purchasePrice: 35.00,
        salePrice: 50.00,
        discount: 0,
        finalPrice: 50.00,
        quantity: 85,
        unit: 'box',
        reorderLevel: 25,
        status: 'in-stock',
        barcode: '123456789015'
    },
    {
        id: 5,
        name: 'كومتركس أقراص',
        scientificName: 'Comtrex',
        category: 'cold',
        manufacturer: 'جلوبال فارما',
        image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop',
        purchasePrice: 28.00,
        salePrice: 40.00,
        discount: 5,
        finalPrice: 38.00,
        quantity: 120,
        unit: 'box',
        reorderLevel: 30,
        status: 'in-stock',
        barcode: '123456789016'
    },
    {
        id: 6,
        name: 'جلوكوفاج 500 مجم',
        scientificName: 'Metformin',
        category: 'diabetes',
        manufacturer: 'نوفارتس',
        image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400&h=400&fit=crop',
        purchasePrice: 40.00,
        salePrice: 55.00,
        discount: 0,
        finalPrice: 55.00,
        quantity: 12,
        unit: 'box',
        reorderLevel: 20,
        status: 'low-stock',
        barcode: '123456789017'
    },
    {
        id: 7,
        name: 'أسبرين 100 مجم',
        scientificName: 'Aspirin',
        category: 'pain',
        manufacturer: 'باير',
        image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=400&fit=crop',
        purchasePrice: 15.00,
        salePrice: 22.00,
        discount: 0,
        finalPrice: 22.00,
        quantity: 200,
        unit: 'box',
        reorderLevel: 30,
        status: 'in-stock',
        barcode: '123456789018'
    },
    {
        id: 8,
        name: 'كونكور 5 مجم',
        scientificName: 'Bisoprolol',
        category: 'pressure',
        manufacturer: 'ميرك',
        image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=400&fit=crop',
        purchasePrice: 55.00,
        salePrice: 75.00,
        discount: 0,
        finalPrice: 75.00,
        quantity: 45,
        unit: 'box',
        reorderLevel: 15,
        status: 'in-stock',
        barcode: '123456789019'
    }
];

let currentFilter = 'all';
let currentCategory = 'all';
let currentSort = 'name';
let currentView = 'grid'; // 'grid' or 'table'

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateStats();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    // Mobile Menu
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }

    // Search
    const searchInput = document.getElementById('productSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            filterProducts(e.target.value);
        });
    }

    // Filter Tabs
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentFilter = tab.dataset.filter;
            renderProducts();
        });
    });

    // Category Filter
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', (e) => {
            currentCategory = e.target.value;
            renderProducts();
        });
    }

    // Sort Filter
    const sortFilter = document.getElementById('sortFilter');
    if (sortFilter) {
        sortFilter.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderProducts();
        });
    }

    // View Toggle Buttons
    const viewBtns = document.querySelectorAll('.view-btn');
    viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            viewBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentView = btn.dataset.view;
            toggleView();
        });
    });
}

// Toggle View (Grid/Table)
function toggleView() {
    const productsGrid = document.getElementById('productsGrid');
    const productsTable = document.getElementById('productsTable');

    if (currentView === 'grid') {
        productsGrid.style.display = 'grid';
        productsTable.style.display = 'none';
    } else {
        productsGrid.style.display = 'none';
        productsTable.style.display = 'block';
        renderTableView();
    }
}

// Get Filtered Products
function getFilteredProducts() {
    let filteredProducts = [...productsData];

    // Apply status filter
    if (currentFilter !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.status === currentFilter);
    }

    // Apply category filter
    if (currentCategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === currentCategory);
    }

    // Apply sorting
    filteredProducts.sort((a, b) => {
        switch (currentSort) {
            case 'name':
                return a.name.localeCompare(b.name, 'ar');
            case 'price-low':
                return a.finalPrice - b.finalPrice;
            case 'price-high':
                return b.finalPrice - a.finalPrice;
            case 'stock':
                return b.quantity - a.quantity;
            default:
                return 0;
        }
    });

    return filteredProducts;
}

// Render Products
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    const filteredProducts = getFilteredProducts();

    productsGrid.innerHTML = '';

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<p style="text-align: center; color: #999; padding: 40px; grid-column: 1/-1;">لا توجد منتجات</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Render Table View
function renderTableView() {
    const tableBody = document.getElementById('productsTableBody');
    if (!tableBody) return;

    const filteredProducts = getFilteredProducts();

    tableBody.innerHTML = '';

    if (filteredProducts.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="8" style="text-align: center; color: #999; padding: 40px;">لا توجد منتجات</td></tr>';
        return;
    }

    filteredProducts.forEach(product => {
        const row = createTableRow(product);
        tableBody.appendChild(row);
    });
}

// Create Table Row
function createTableRow(product) {
    const row = document.createElement('tr');
    
    const statusText = getStatusText(product.status);
    const statusClass = product.status;

    row.innerHTML = `
        <td>
            <div style="display: flex; align-items: center; gap: 12px;">
                <img src="${product.image}" alt="${product.name}" style="width: 50px; height: 50px; border-radius: 8px; object-fit: cover;">
                <div>
                    <div style="font-weight: 600; color: #333;">${product.name}</div>
                    <div style="font-size: 12px; color: #999;">${product.scientificName}</div>
                </div>
            </div>
        </td>
        <td>${getCategoryText(product.category)}</td>
        <td>${product.manufacturer}</td>
        <td style="font-weight: 700; color: #7C3AED;">${product.finalPrice.toFixed(2)} ج.م</td>
        <td>${product.quantity} ${getUnitText(product.unit)}</td>
        <td><span class="status-badge ${statusClass}">${statusText}</span></td>
        <td>${product.barcode}</td>
        <td>
            <div style="display: flex; gap: 8px; justify-content: center;">
                <button class="table-action-btn btn-view" onclick="viewProduct(${product.id})" title="عرض">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="table-action-btn btn-edit" onclick="editProduct(${product.id})" title="تعديل">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="table-action-btn btn-delete" onclick="deleteProduct(${product.id})" title="حذف">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </td>
    `;

    return row;
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const statusText = getStatusText(product.status);
    const statusClass = product.status;

    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <span class="product-badge ${statusClass}">${statusText}</span>
        <div class="product-info">
            <h3>${product.name}</h3>
            <p class="product-scientific">${product.scientificName}</p>
            <span class="product-category">${getCategoryText(product.category)}</span>
            <div class="product-price">
                <span class="price">${product.finalPrice.toFixed(2)} ج.م</span>
                ${product.discount > 0 ? `<span class="old-price">${product.salePrice.toFixed(2)} ج.م</span>` : ''}
            </div>
            <p class="product-stock">المخزون: ${product.quantity} ${getUnitText(product.unit)}</p>
            <div class="product-actions">
                <button class="product-action-btn btn-view" onclick="viewProduct(${product.id})">
                    <i class="fas fa-eye"></i>
                    <span>عرض</span>
                </button>
                <button class="product-action-btn btn-edit-small" onclick="editProduct(${product.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="product-action-btn btn-delete-small" onclick="deleteProduct(${product.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `;

    return card;
}

// Filter Products by Search
function filterProducts(searchTerm) {
    const productsGrid = document.getElementById('productsGrid');
    const cards = productsGrid.querySelectorAll('.product-card');

    cards.forEach(card => {
        const productName = card.querySelector('h3').textContent.toLowerCase();
        const scientificName = card.querySelector('.product-scientific').textContent.toLowerCase();
        const search = searchTerm.toLowerCase();

        if (productName.includes(search) || scientificName.includes(search)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Update Stats
function updateStats() {
    const totalProducts = productsData.length;
    const inStock = productsData.filter(p => p.status === 'in-stock').length;
    const lowStock = productsData.filter(p => p.status === 'low-stock').length;
    const outStock = productsData.filter(p => p.status === 'out-stock').length;

    document.getElementById('totalProducts').textContent = totalProducts;
    document.getElementById('inStock').textContent = inStock;
    document.getElementById('lowStock').textContent = lowStock;
    document.getElementById('outStock').textContent = outStock;
}

// Helper Functions
function getStatusText(status) {
    const statusMap = {
        'in-stock': 'متوفر',
        'low-stock': 'مخزون منخفض',
        'out-stock': 'نفذ من المخزون'
    };
    return statusMap[status] || status;
}

function getCategoryText(category) {
    const categoryMap = {
        'pain': 'مسكنات',
        'antibiotics': 'مضادات حيوية',
        'vitamins': 'فيتامينات',
        'cold': 'أدوية البرد',
        'diabetes': 'أدوية السكري',
        'pressure': 'أدوية الضغط'
    };
    return categoryMap[category] || category;
}

function getUnitText(unit) {
    const unitMap = {
        'box': 'علبة',
        'strip': 'شريط',
        'bottle': 'زجاجة',
        'tube': 'أنبوب'
    };
    return unitMap[unit] || unit;
}

// Action Functions
window.viewProduct = function(productId) {
    window.location.href = `product-details.html?id=${productId}`;
};

window.editProduct = function(productId) {
    window.location.href = `edit-product.html?id=${productId}`;
};

window.deleteProduct = function(productId) {
    if (confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
        const index = productsData.findIndex(p => p.id === productId);
        if (index > -1) {
            productsData.splice(index, 1);
            renderProducts();
            updateStats();
            alert('تم حذف المنتج بنجاح');
        }
    }
};

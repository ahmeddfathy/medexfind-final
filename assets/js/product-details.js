// Mock product data (in real app, fetch from server)
const productData = {
    id: 1,
    name: 'باراسيتامول 500 مجم',
    scientificName: 'Paracetamol',
    category: 'مسكنات',
    manufacturer: 'شركة الدواء',
    description: 'باراسيتامول هو دواء مسكن للألم وخافض للحرارة. يستخدم لعلاج الصداع، آلام العضلات، التهاب المفاصل، آلام الظهر، آلام الأسنان، نزلات البرد والحمى.',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop',
    sku: 'PRD-001',
    status: 'in-stock',
    purchasePrice: 25.00,
    salePrice: 35.00,
    discount: 10,
    finalPrice: 31.50,
    profitMargin: 6.50,
    profitPercentage: 20.6,
    quantity: 150,
    unit: 'علبة',
    reorderLevel: 20,
    location: 'رف A - صف 3',
    barcode: '123456789012',
    manufactureDate: '2024-01-15',
    expiryDate: '2026-01-15',
    batchNumber: 'BATCH-2024-001',
    requiresPrescription: false,
    isControlled: false,
    isRefrigerated: false,
    totalSales: 450,
    monthlySales: 45,
    avgMonthlySales: 38
};

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    loadProductDetails();
    setupEventListeners();
});

// Load Product Details
function loadProductDetails() {
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    // In real app, fetch product data from server
    console.log('Loading product details:', productId);

    // Fill page with product data
    document.getElementById('productImage').src = productData.image;
    document.getElementById('productName').textContent = productData.name;
    document.getElementById('scientificName').textContent = productData.scientificName;
    document.getElementById('category').textContent = productData.category;
    document.getElementById('manufacturer').textContent = productData.manufacturer;
    document.getElementById('sku').textContent = `SKU: ${productData.sku}`;
    
    // Stock Status
    const stockStatus = document.getElementById('stockStatus');
    stockStatus.textContent = getStatusText(productData.status);
    stockStatus.className = `status-badge ${productData.status}`;

    // Pricing
    document.getElementById('purchasePrice').textContent = `${productData.purchasePrice.toFixed(2)} ج.م`;
    document.getElementById('salePrice').textContent = `${productData.salePrice.toFixed(2)} ج.م`;
    document.getElementById('discount').textContent = `${productData.discount}%`;
    document.getElementById('finalPrice').textContent = `${productData.finalPrice.toFixed(2)} ج.م`;
    document.getElementById('profitMargin').textContent = `${productData.profitMargin.toFixed(2)} ج.م (${productData.profitPercentage}%)`;

    // Stock
    document.getElementById('quantity').textContent = `${productData.quantity} ${productData.unit}`;
    document.getElementById('reorderLevel').textContent = `${productData.reorderLevel} ${productData.unit}`;
    document.getElementById('location').textContent = productData.location;
    document.getElementById('barcode').textContent = productData.barcode;

    // Description
    document.getElementById('description').textContent = productData.description;

    // Additional Info
    document.getElementById('manufactureDate').textContent = formatDate(productData.manufactureDate);
    document.getElementById('expiryDate').textContent = formatDate(productData.expiryDate);
    document.getElementById('batchNumber').textContent = productData.batchNumber;

    // Requirements
    document.getElementById('prescriptionReq').textContent = productData.requiresPrescription ? 'يتطلب وصفة طبية' : 'لا يتطلب وصفة طبية';
    document.getElementById('controlledReq').textContent = productData.isControlled ? 'دواء مراقب' : 'غير مراقب';
    document.getElementById('refrigeratedReq').textContent = productData.isRefrigerated ? 'يحتاج تبريد' : 'لا يحتاج تبريد';
}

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

function formatDate(dateString) {
    const date = new Date(dateString);
    const months = [
        'يناير', 'فبراير', 'مارس', 'إبريل', 'مايو', 'يونيو',
        'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];

    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    return `${day} ${month} ${year}`;
}

// Action Functions
window.editProduct = function() {
    window.location.href = `edit-product.html?id=${productData.id}`;
};

window.deleteProduct = function() {
    if (confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
        // In real app, send delete request to server
        console.log('Deleting product:', productData.id);
        alert('تم حذف المنتج بنجاح');
        window.location.href = 'index.html';
    }
};

window.printBarcode = function() {
    alert('سيتم طباعة الباركود للمنتج: ' + productData.name);
    console.log('Printing barcode for:', productData.barcode);
};

window.adjustStock = function() {
    const newQuantity = prompt('أدخل الكمية الجديدة:', productData.quantity);
    if (newQuantity !== null && !isNaN(newQuantity)) {
        productData.quantity = parseInt(newQuantity);
        document.getElementById('quantity').textContent = `${productData.quantity} ${productData.unit}`;
        alert('تم تحديث المخزون بنجاح');
    }
};

window.createOrder = function() {
    alert('إنشاء طلب جديد للمنتج: ' + productData.name);
    console.log('Creating order for product:', productData.id);
};

window.viewHistory = function() {
    alert('عرض سجل المنتج: ' + productData.name);
    console.log('Viewing history for product:', productData.id);
};

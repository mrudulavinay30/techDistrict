// utils/filterProducts.js
// Helper to filter out products that should not be displayed.
// Currently removes products with category "Lounge Wear" and gender "women".

/**
 * Filters an array of product documents.
 * @param {Array} products - Array of product objects.
 * @returns {Array} Filtered products.
 */
function filterProducts(products) {
    if (!Array.isArray(products)) return [];
    return products.filter(p => {
        // Exclude lounge wear category
        if (p.category && p.category.toLowerCase() === 'lounge wear') return false;
        // Exclude women gender if present
        if (p.gender && p.gender.toLowerCase() === 'women') return false;
        return true;
    });
}

module.exports = filterProducts;

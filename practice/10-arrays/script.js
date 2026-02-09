/*
================================================
PRACTICE 10: ARRAY METHODS
================================================

These array methods are ESSENTIAL for JavaScript!
You'll use them constantly in real-world projects.

Complete each exercise below.
*/

// ============================================
// SAMPLE DATA
// ============================================

const products = [
    { id: 1, name: "Laptop", price: 999, category: "Electronics", inStock: true, quantity: 5 },
    { id: 2, name: "Phone", price: 699, category: "Electronics", inStock: true, quantity: 12 },
    { id: 3, name: "Headphones", price: 199, category: "Electronics", inStock: false, quantity: 0 },
    { id: 4, name: "Keyboard", price: 49, category: "Accessories", inStock: true, quantity: 25 },
    { id: 5, name: "Mouse", price: 29, category: "Accessories", inStock: true, quantity: 30 },
    { id: 6, name: "Monitor", price: 349, category: "Electronics", inStock: true, quantity: 8 },
    { id: 7, name: "Desk Chair", price: 199, category: "Furniture", inStock: false, quantity: 0 },
    { id: 8, name: "Webcam", price: 79, category: "Electronics", inStock: true, quantity: 15 }
];

const categories = ["Electronics", "Accessories", "Furniture", "Clothing"];

// Display sample data
document.getElementById('sample-data').textContent = JSON.stringify(products, null, 2);

// Helper function
function showOutput(id, text) {
    document.getElementById(id).textContent = text;
}


/*
------------------------------------------------
EXERCISE 1: forEach
------------------------------------------------
forEach loops through each item but does NOT return anything.
Use it for side effects (logging, updating external variables).

Syntax:
array.forEach((item, index, array) => {
    // do something with item
});
*/

function exercise1() {
    let output = "Products list:\n";

    // TODO: Use forEach to add each product name and price to output
    // products.forEach((product) => {
    //     output += `- ${product.name}: $${product.price}\n`;
    // });

    // Delete this and uncomment the TODO above:
    output = "Complete the TODO in script.js";

    showOutput('output1', output);
}


/*
------------------------------------------------
EXERCISE 2: map
------------------------------------------------
map transforms each item and returns a NEW array.
The original array is NOT modified.

Syntax:
const newArray = array.map((item, index) => {
    return transformedItem;
});
*/

function exercise2() {
    // TODO: Create an array of just product names
    // const productNames = products.map(product => product.name);

    // TODO: Create an array of price strings (e.g., "$999")
    // const priceStrings = products.map(product => `$${product.price}`);

    // const output = `Names: ${productNames.join(', ')}\n\nPrices: ${priceStrings.join(', ')}`;
    // showOutput('output2', output);

    showOutput('output2', 'Complete the TODO in script.js');
}


/*
------------------------------------------------
EXERCISE 3: filter
------------------------------------------------
filter keeps only items that pass the test (return true).
Returns a NEW array with filtered items.

Syntax:
const filtered = array.filter((item) => {
    return condition; // true = keep, false = remove
});
*/

function exercise3() {
    // TODO: Filter products over $50
    // const expensiveProducts = products.filter(product => product.price > 50);

    // TODO: Filter products in stock
    // const inStockProducts = products.filter(product => product.inStock);

    // TODO: Filter electronics
    // const electronics = products.filter(product => product.category === "Electronics");

    // const output = `
    // Products over $50:
    // ${expensiveProducts.map(p => p.name).join(', ')}
    //
    // In Stock:
    // ${inStockProducts.map(p => p.name).join(', ')}
    //
    // Electronics:
    // ${electronics.map(p => p.name).join(', ')}
    // `;
    // showOutput('output3', output);

    showOutput('output3', 'Complete the TODO in script.js');
}


/*
------------------------------------------------
EXERCISE 4: find
------------------------------------------------
find returns the FIRST item that matches.
Returns undefined if nothing matches.

Syntax:
const found = array.find((item) => {
    return condition;
});
*/

function exercise4() {
    // TODO: Find product with id 3
    // const product3 = products.find(product => product.id === 3);

    // TODO: Find first product under $50
    // const cheapProduct = products.find(product => product.price < 50);

    // TODO: Find product named "Monitor"
    // const monitor = products.find(product => product.name === "Monitor");

    // const output = `
    // Product ID 3: ${product3?.name || 'Not found'}
    // First under $50: ${cheapProduct?.name || 'Not found'}
    // Monitor: ${monitor ? `$${monitor.price}` : 'Not found'}
    // `;
    // showOutput('output4', output);

    showOutput('output4', 'Complete the TODO in script.js');
}


/*
------------------------------------------------
EXERCISE 5: findIndex
------------------------------------------------
findIndex returns the INDEX of the first match.
Returns -1 if nothing matches.

Syntax:
const index = array.findIndex((item) => condition);
*/

function exercise5() {
    // TODO: Find index of Headphones
    // const headphonesIndex = products.findIndex(p => p.name === "Headphones");

    // TODO: Find index of first out-of-stock item
    // const outOfStockIndex = products.findIndex(p => !p.inStock);

    // TODO: Find index of non-existent product
    // const notFoundIndex = products.findIndex(p => p.name === "TV");

    // const output = `
    // Index of Headphones: ${headphonesIndex}
    // Index of first out-of-stock: ${outOfStockIndex}
    // Index of "TV": ${notFoundIndex} (not found = -1)
    // `;
    // showOutput('output5', output);

    showOutput('output5', 'Complete the TODO in script.js');
}


/*
------------------------------------------------
EXERCISE 6: some & every
------------------------------------------------
some: Returns true if AT LEAST ONE item passes
every: Returns true if ALL items pass

Syntax:
const hasAny = array.some((item) => condition);
const allPass = array.every((item) => condition);
*/

function exercise6() {
    // TODO: Check if any product is out of stock
    // const anyOutOfStock = products.some(p => !p.inStock);

    // TODO: Check if all products are under $1000
    // const allUnder1000 = products.every(p => p.price < 1000);

    // TODO: Check if all products are in stock
    // const allInStock = products.every(p => p.inStock);

    // const output = `
    // Any out of stock? ${anyOutOfStock}
    // All under $1000? ${allUnder1000}
    // All in stock? ${allInStock}
    // `;
    // showOutput('output6', output);

    showOutput('output6', 'Complete the TODO in script.js');
}


/*
------------------------------------------------
EXERCISE 7: reduce
------------------------------------------------
reduce "reduces" an array to a single value.
Perfect for sums, averages, counting, grouping.

Syntax:
const result = array.reduce((accumulator, current) => {
    return newAccumulatorValue;
}, initialValue);
*/

function exercise7() {
    // TODO: Calculate total price of all products
    // const totalPrice = products.reduce((sum, product) => {
    //     return sum + product.price;
    // }, 0);

    // TODO: Calculate total inventory value (price × quantity)
    // const inventoryValue = products.reduce((sum, product) => {
    //     return sum + (product.price * product.quantity);
    // }, 0);

    // TODO: Count products by category
    // const categoryCount = products.reduce((counts, product) => {
    //     counts[product.category] = (counts[product.category] || 0) + 1;
    //     return counts;
    // }, {});

    // const output = `
    // Total price (sum): $${totalPrice}
    // Total inventory value: $${inventoryValue}
    // Products by category: ${JSON.stringify(categoryCount)}
    // `;
    // showOutput('output7', output);

    showOutput('output7', 'Complete the TODO in script.js');
}


/*
------------------------------------------------
EXERCISE 8: sort
------------------------------------------------
sort modifies the original array! Make a copy first if needed.

For numbers: provide a compare function
- Return negative: a comes first
- Return positive: b comes first
- Return 0: keep original order

Syntax:
array.sort((a, b) => a - b); // ascending
array.sort((a, b) => b - a); // descending
*/

function exercise8a() {
    // TODO: Sort by price (low to high)
    // Make a copy first to avoid modifying original
    // const sorted = [...products].sort((a, b) => a.price - b.price);

    // const output = sorted.map(p => `${p.name}: $${p.price}`).join('\n');
    // showOutput('output8', output);

    showOutput('output8', 'Complete the TODO in script.js');
}

function exercise8b() {
    // TODO: Sort by name (A-Z)
    // const sorted = [...products].sort((a, b) => a.name.localeCompare(b.name));

    // const output = sorted.map(p => p.name).join('\n');
    // showOutput('output8', output);

    showOutput('output8', 'Complete the TODO in script.js');
}


/*
------------------------------------------------
EXERCISE 9: includes & indexOf
------------------------------------------------
includes: Returns true/false if array contains value
indexOf: Returns index of value (-1 if not found)

Note: These work best with primitive values (strings, numbers).
For objects, use find/findIndex.
*/

function exercise9() {
    // TODO: Check if categories include certain values
    // const hasElectronics = categories.includes("Electronics");
    // const hasBooks = categories.includes("Books");

    // TODO: Get index of categories
    // const furnitureIndex = categories.indexOf("Furniture");
    // const booksIndex = categories.indexOf("Books");

    // const output = `
    // Categories: ${categories.join(', ')}
    //
    // Has "Electronics"? ${hasElectronics}
    // Has "Books"? ${hasBooks}
    //
    // Index of "Furniture": ${furnitureIndex}
    // Index of "Books": ${booksIndex}
    // `;
    // showOutput('output9', output);

    showOutput('output9', 'Complete the TODO in script.js');
}


/*
------------------------------------------------
EXERCISE 10: METHOD CHAINING
------------------------------------------------
You can chain methods together for powerful transformations!
Each method returns a new array that the next method works on.
*/

function exercise10() {
    // TODO: Chain methods to:
    // 1. Filter products that are in stock AND over $30
    // 2. Map to get just the names
    // 3. Sort alphabetically

    // const result = products
    //     .filter(p => p.inStock && p.price > 30)
    //     .map(p => p.name)
    //     .sort();

    // showOutput('output10', `In-stock products over $30:\n${result.join('\n')}`);

    showOutput('output10', 'Complete the TODO in script.js');
}


/*
------------------------------------------------
BONUS: REAL-WORLD SCENARIO
------------------------------------------------
Shopping cart calculation with discounts and tax.
*/

function exerciseBonus() {
    const cart = [
        { name: "Laptop", price: 999, quantity: 1 },
        { name: "Mouse", price: 29, quantity: 2 },
        { name: "Keyboard", price: 49, quantity: 1 }
    ];

    const discountPercent = 10;
    const taxPercent = 8;

    // TODO: Calculate cart
    // 1. Calculate subtotal (price × quantity for each, then sum)
    // const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // 2. Apply discount
    // const discount = subtotal * (discountPercent / 100);
    // const afterDiscount = subtotal - discount;

    // 3. Calculate tax
    // const tax = afterDiscount * (taxPercent / 100);

    // 4. Calculate total
    // const total = afterDiscount + tax;

    // const output = `
    // SHOPPING CART
    // ─────────────────────────
    // ${cart.map(item => `${item.name} × ${item.quantity}: $${item.price * item.quantity}`).join('\n')}
    // ─────────────────────────
    // Subtotal:    $${subtotal.toFixed(2)}
    // Discount:   -$${discount.toFixed(2)} (${discountPercent}%)
    // Tax:        +$${tax.toFixed(2)} (${taxPercent}%)
    // ─────────────────────────
    // TOTAL:       $${total.toFixed(2)}
    // `;
    // showOutput('outputBonus', output);

    showOutput('outputBonus', 'Complete the TODO in script.js');
}


console.log('=== Array Methods Practice Loaded ===');
console.log('Complete the TODOs in script.js');

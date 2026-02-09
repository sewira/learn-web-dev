/*
================================================
SOLUTION: ARRAY METHODS
================================================
*/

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

document.getElementById('sample-data').textContent = JSON.stringify(products, null, 2);

function showOutput(id, text) {
    document.getElementById(id).textContent = text;
}


// EXERCISE 1: forEach
function exercise1() {
    let output = "Products list:\n";

    products.forEach((product, index) => {
        output += `${index + 1}. ${product.name}: $${product.price}\n`;
    });

    showOutput('output1', output);
}


// EXERCISE 2: map
function exercise2() {
    const productNames = products.map(product => product.name);
    const priceStrings = products.map(product => `$${product.price}`);
    const productSummaries = products.map(p => `${p.name} ($${p.price})`);

    const output = `Names: ${productNames.join(', ')}

Prices: ${priceStrings.join(', ')}

Summaries: ${productSummaries.join(', ')}`;

    showOutput('output2', output);
}


// EXERCISE 3: filter
function exercise3() {
    const expensiveProducts = products.filter(p => p.price > 50);
    const inStockProducts = products.filter(p => p.inStock);
    const electronics = products.filter(p => p.category === "Electronics");

    const output = `Products over $50:
${expensiveProducts.map(p => `  - ${p.name}: $${p.price}`).join('\n')}

In Stock:
${inStockProducts.map(p => `  - ${p.name}`).join('\n')}

Electronics:
${electronics.map(p => `  - ${p.name}`).join('\n')}`;

    showOutput('output3', output);
}


// EXERCISE 4: find
function exercise4() {
    const product3 = products.find(p => p.id === 3);
    const cheapProduct = products.find(p => p.price < 50);
    const monitor = products.find(p => p.name === "Monitor");
    const notFound = products.find(p => p.name === "TV");

    const output = `Product ID 3: ${product3?.name} - $${product3?.price}
First under $50: ${cheapProduct?.name} - $${cheapProduct?.price}
Monitor price: $${monitor?.price}
TV (not found): ${notFound || 'undefined'}`;

    showOutput('output4', output);
}


// EXERCISE 5: findIndex
function exercise5() {
    const headphonesIndex = products.findIndex(p => p.name === "Headphones");
    const outOfStockIndex = products.findIndex(p => !p.inStock);
    const notFoundIndex = products.findIndex(p => p.name === "TV");

    const output = `Index of Headphones: ${headphonesIndex} (${products[headphonesIndex]?.name})
Index of first out-of-stock: ${outOfStockIndex} (${products[outOfStockIndex]?.name})
Index of "TV": ${notFoundIndex} (not found returns -1)`;

    showOutput('output5', output);
}


// EXERCISE 6: some & every
function exercise6() {
    const anyOutOfStock = products.some(p => !p.inStock);
    const anyOver1000 = products.some(p => p.price > 1000);
    const allUnder1000 = products.every(p => p.price < 1000);
    const allInStock = products.every(p => p.inStock);
    const allHaveIds = products.every(p => p.id !== undefined);

    const output = `some() checks if ANY match:
  - Any out of stock? ${anyOutOfStock}
  - Any over $1000? ${anyOver1000}

every() checks if ALL match:
  - All under $1000? ${allUnder1000}
  - All in stock? ${allInStock}
  - All have IDs? ${allHaveIds}`;

    showOutput('output6', output);
}


// EXERCISE 7: reduce
function exercise7() {
    const totalPrice = products.reduce((sum, p) => sum + p.price, 0);

    const inventoryValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);

    const avgPrice = totalPrice / products.length;

    const categoryCount = products.reduce((counts, p) => {
        counts[p.category] = (counts[p.category] || 0) + 1;
        return counts;
    }, {});

    const groupedByStock = products.reduce((groups, p) => {
        const key = p.inStock ? 'inStock' : 'outOfStock';
        groups[key].push(p.name);
        return groups;
    }, { inStock: [], outOfStock: [] });

    const output = `Sum of all prices: $${totalPrice}
Total inventory value: $${inventoryValue.toLocaleString()}
Average price: $${avgPrice.toFixed(2)}

Products by category:
${Object.entries(categoryCount).map(([cat, count]) => `  ${cat}: ${count}`).join('\n')}

Grouped by stock:
  In Stock: ${groupedByStock.inStock.join(', ')}
  Out of Stock: ${groupedByStock.outOfStock.join(', ')}`;

    showOutput('output7', output);
}


// EXERCISE 8a: sort by price
function exercise8a() {
    const sortedByPriceLow = [...products].sort((a, b) => a.price - b.price);
    const sortedByPriceHigh = [...products].sort((a, b) => b.price - a.price);

    const output = `Sorted by price (low to high):
${sortedByPriceLow.map(p => `  $${p.price} - ${p.name}`).join('\n')}

Sorted by price (high to low):
${sortedByPriceHigh.map(p => `  $${p.price} - ${p.name}`).join('\n')}`;

    showOutput('output8', output);
}


// EXERCISE 8b: sort by name
function exercise8b() {
    const sortedAZ = [...products].sort((a, b) => a.name.localeCompare(b.name));
    const sortedZA = [...products].sort((a, b) => b.name.localeCompare(a.name));

    const output = `Sorted A-Z:
${sortedAZ.map(p => `  ${p.name}`).join('\n')}

Sorted Z-A:
${sortedZA.map(p => `  ${p.name}`).join('\n')}`;

    showOutput('output8', output);
}


// EXERCISE 9: includes & indexOf
function exercise9() {
    const hasElectronics = categories.includes("Electronics");
    const hasBooks = categories.includes("Books");
    const furnitureIndex = categories.indexOf("Furniture");
    const booksIndex = categories.indexOf("Books");

    const output = `Categories: ${categories.join(', ')}

includes() - check if value exists:
  Has "Electronics"? ${hasElectronics}
  Has "Books"? ${hasBooks}

indexOf() - get position:
  Index of "Furniture": ${furnitureIndex}
  Index of "Books": ${booksIndex} (not found = -1)`;

    showOutput('output9', output);
}


// EXERCISE 10: Method Chaining
function exercise10() {
    const result = products
        .filter(p => p.inStock && p.price > 30)
        .map(p => p.name)
        .sort();

    const expensiveElectronics = products
        .filter(p => p.category === "Electronics" && p.price > 100)
        .sort((a, b) => b.price - a.price)
        .map(p => `${p.name}: $${p.price}`);

    const output = `In-stock products over $30 (sorted A-Z):
${result.map(name => `  - ${name}`).join('\n')}

Expensive Electronics (sorted by price):
${expensiveElectronics.map(s => `  - ${s}`).join('\n')}`;

    showOutput('output10', output);
}


// BONUS: Shopping Cart
function exerciseBonus() {
    const cart = [
        { name: "Laptop", price: 999, quantity: 1 },
        { name: "Mouse", price: 29, quantity: 2 },
        { name: "Keyboard", price: 49, quantity: 1 }
    ];

    const discountPercent = 10;
    const taxPercent = 8;

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = subtotal * (discountPercent / 100);
    const afterDiscount = subtotal - discount;
    const tax = afterDiscount * (taxPercent / 100);
    const total = afterDiscount + tax;

    const output = `╔═══════════════════════════════╗
║        SHOPPING CART          ║
╠═══════════════════════════════╣
${cart.map(item => `║ ${item.name.padEnd(12)} × ${item.quantity}    $${(item.price * item.quantity).toString().padStart(6)}`).join(' ║\n')} ║
╠═══════════════════════════════╣
║ Subtotal:           $${subtotal.toFixed(2).padStart(7)} ║
║ Discount (${discountPercent}%):     -$${discount.toFixed(2).padStart(6)} ║
║ Tax (${taxPercent}%):          +$${tax.toFixed(2).padStart(6)} ║
╠═══════════════════════════════╣
║ TOTAL:              $${total.toFixed(2).padStart(7)} ║
╚═══════════════════════════════╝`;

    showOutput('outputBonus', output);
}


console.log('=== Solution Loaded ===');

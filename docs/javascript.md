# Week 1: JavaScript Fundamentals

JavaScript is the **programming language of the web**. While HTML creates structure and CSS adds styling, JavaScript makes pages **interactive** - responding to clicks, validating forms, fetching data, and updating content dynamically.

---

## How to Run JavaScript

**1. In the Browser Console:**
- Open any webpage
- Press `F12` or right-click → "Inspect"
- Go to "Console" tab
- Type JavaScript code and press Enter

**2. In an HTML File:**
```html
<!DOCTYPE html>
<html>
<head>
    <title>My Page</title>
</head>
<body>
    <h1>Hello</h1>

    <!-- JavaScript at the end of body (recommended) -->
    <script src="script.js"></script>

    <!-- Or inline JavaScript -->
    <script>
        console.log('Hello from JavaScript!');
    </script>
</body>
</html>
```

**3. With Node.js (in terminal):**
```bash
node script.js
```

---

## Variables and Data Types

### What are Variables?

Variables are **containers for storing data**. Think of them as labeled boxes where you put values.

```javascript
// Creating a variable is like creating a labeled box
let age = 25;        // Box labeled "age" contains 25
let name = 'John';   // Box labeled "name" contains 'John'
```

### let, const, and var

```javascript
// CONST - value cannot be reassigned (use by default)
const PI = 3.14159;
const API_URL = 'https://api.example.com';

PI = 3.14;  // ERROR! Cannot reassign const

// LET - value can be reassigned
let count = 0;
count = 1;      // OK
count = 2;      // OK

// VAR - old way, avoid using it
// Has confusing scope rules that can cause bugs
var oldWay = 'not recommended';
```

**Rule of thumb:**
1. Use `const` by default
2. Use `let` only when you need to reassign
3. Never use `var`

### Data Types

JavaScript has several types of data:

```javascript
// ==========================================
// STRING - text, always in quotes
// ==========================================
const firstName = 'John';         // single quotes
const lastName = "Doe";           // double quotes
const greeting = `Hello!`;        // backticks (template literal)

// Template literals - can include variables and expressions
const message = `Hello, ${firstName}!`;  // "Hello, John!"
const math = `2 + 2 = ${2 + 2}`;         // "2 + 2 = 4"

// String properties and methods
const text = 'Hello World';
console.log(text.length);           // 11
console.log(text.toUpperCase());    // "HELLO WORLD"
console.log(text.toLowerCase());    // "hello world"
console.log(text.includes('World')); // true
console.log(text.indexOf('World')); // 6
console.log(text.slice(0, 5));      // "Hello"
console.log(text.split(' '));       // ["Hello", "World"]
console.log(text.replace('World', 'JavaScript')); // "Hello JavaScript"

// ==========================================
// NUMBER - integers and decimals
// ==========================================
const age = 25;
const price = 19.99;
const negative = -10;
const million = 1_000_000;  // underscores for readability

// Number methods
console.log(price.toFixed(1));      // "20.0" (string)
console.log(parseInt('42'));        // 42
console.log(parseFloat('3.14'));    // 3.14
console.log(Number.isInteger(25));  // true
console.log(Number.isNaN(NaN));     // true

// Math operations
console.log(Math.round(4.7));       // 5
console.log(Math.floor(4.7));       // 4 (round down)
console.log(Math.ceil(4.2));        // 5 (round up)
console.log(Math.max(1, 5, 3));     // 5
console.log(Math.min(1, 5, 3));     // 1
console.log(Math.random());         // 0 to 0.999...
console.log(Math.floor(Math.random() * 10));  // 0 to 9

// ==========================================
// BOOLEAN - true or false
// ==========================================
const isLoggedIn = true;
const hasPermission = false;

// Booleans are often the result of comparisons
const isAdult = age >= 18;          // true
const isEmpty = text.length === 0;  // false

// ==========================================
// NULL - intentional absence of value
// ==========================================
let selectedUser = null;  // "I know there's nothing here"

// ==========================================
// UNDEFINED - variable exists but has no value yet
// ==========================================
let notYetAssigned;
console.log(notYetAssigned);  // undefined

// ==========================================
// OBJECT - collection of key-value pairs
// ==========================================
const person = {
    name: 'John',
    age: 25,
    isStudent: true,
    address: {
        city: 'Jakarta',
        country: 'Indonesia'
    }
};

// ==========================================
// ARRAY - ordered list of values
// ==========================================
const colors = ['red', 'green', 'blue'];
const numbers = [1, 2, 3, 4, 5];
const mixed = [1, 'hello', true, null];
```

### Checking Types

```javascript
// typeof operator returns a string describing the type
console.log(typeof 'hello');     // "string"
console.log(typeof 42);          // "number"
console.log(typeof true);        // "boolean"
console.log(typeof undefined);   // "undefined"
console.log(typeof null);        // "object" (this is a JavaScript bug!)
console.log(typeof {});          // "object"
console.log(typeof []);          // "object" (arrays are objects)
console.log(typeof function(){}); // "function"

// Check if something is an array
console.log(Array.isArray([]));        // true
console.log(Array.isArray('hello'));   // false
```

### Type Conversion

JavaScript can convert between types:

```javascript
// ==========================================
// STRING TO NUMBER
// ==========================================
const str = '42';
const num1 = Number(str);        // 42
const num2 = parseInt(str);      // 42 (integer only)
const num3 = parseFloat('3.14'); // 3.14
const num4 = +'42';              // 42 (unary plus trick)

// What happens with invalid conversions
Number('hello');    // NaN (Not a Number)
parseInt('42abc');  // 42 (stops at first non-number)
parseInt('abc42');  // NaN (starts with non-number)

// ==========================================
// NUMBER TO STRING
// ==========================================
const num = 42;
const str1 = String(num);        // "42"
const str2 = num.toString();     // "42"
const str3 = num + '';           // "42" (concatenation trick)
const str4 = `${num}`;           // "42" (template literal)

// ==========================================
// TO BOOLEAN
// ==========================================
Boolean(1);           // true
Boolean(0);           // false
Boolean('hello');     // true
Boolean('');          // false (empty string)
Boolean(null);        // false
Boolean(undefined);   // false
Boolean([]);          // true (empty array is truthy!)
Boolean({});          // true (empty object is truthy!)

// FALSY VALUES - these convert to false:
// false, 0, -0, '', null, undefined, NaN

// TRUTHY VALUES - everything else, including:
// true, any number except 0, any non-empty string, [], {}, functions
```

---

## Operators

### Arithmetic Operators

Operators perform operations on values:

```javascript
const a = 10;
const b = 3;

// Basic math
console.log(a + b);   // 13 (addition)
console.log(a - b);   // 7  (subtraction)
console.log(a * b);   // 30 (multiplication)
console.log(a / b);   // 3.333... (division)
console.log(a % b);   // 1  (modulo - remainder after division)
console.log(a ** b);  // 1000 (exponentiation - 10 to the power of 3)

// Modulo is useful for:
// - Checking if number is even/odd: num % 2 === 0
// - Wrapping around: index % arrayLength
// - Getting last digit: num % 10

// Increment and Decrement
let count = 5;
count++;              // count is now 6 (increment by 1)
count--;              // count is now 5 (decrement by 1)

// Compound assignment
count += 10;          // count = count + 10 → 15
count -= 5;           // count = count - 5 → 10
count *= 2;           // count = count * 2 → 20
count /= 4;           // count = count / 4 → 5
```

### Comparison Operators

Comparison operators return `true` or `false`:

```javascript
const x = 5;
const y = '5';

// ==========================================
// EQUALITY - Use === (strict) not == (loose)
// ==========================================

// Loose equality (==) - converts types before comparing
console.log(x == y);    // true (5 equals '5' after conversion)
console.log(1 == true); // true
console.log(0 == false);// true
console.log(null == undefined); // true
// This causes bugs! Avoid ==

// Strict equality (===) - no type conversion, ALWAYS USE THIS
console.log(x === y);   // false (number !== string)
console.log(x === 5);   // true
console.log(1 === true);// false

// Inequality
console.log(x != y);    // false (loose)
console.log(x !== y);   // true (strict) - USE THIS

// ==========================================
// COMPARISON
// ==========================================
console.log(5 > 3);     // true
console.log(5 >= 5);    // true
console.log(5 < 10);    // true
console.log(5 <= 4);    // false

// String comparison (alphabetical order)
console.log('apple' < 'banana');  // true
console.log('a' < 'b');           // true
console.log('A' < 'a');           // true (uppercase comes first)
```

### Logical Operators

Combine multiple conditions:

```javascript
const age = 25;
const hasLicense = true;
const isTired = false;

// ==========================================
// AND (&&) - ALL conditions must be true
// ==========================================
console.log(true && true);    // true
console.log(true && false);   // false
console.log(false && true);   // false
console.log(false && false);  // false

// Real example: Can drive only if 18+ AND has license
if (age >= 18 && hasLicense) {
    console.log('Can drive');
}

// ==========================================
// OR (||) - AT LEAST ONE must be true
// ==========================================
console.log(true || true);    // true
console.log(true || false);   // true
console.log(false || true);   // true
console.log(false || false);  // false

// Real example: Day off if weekend OR holiday
const isWeekend = true;
const isHoliday = false;
if (isWeekend || isHoliday) {
    console.log('Day off!');
}

// ==========================================
// NOT (!) - inverts the value
// ==========================================
console.log(!true);   // false
console.log(!false);  // true
console.log(!isTired); // true

// Double NOT (!!) converts to boolean
console.log(!!'hello');  // true
console.log(!!'');       // false
console.log(!!0);        // false
console.log(!!1);        // true

// ==========================================
// SHORT-CIRCUIT EVALUATION
// ==========================================

// OR returns the first truthy value (or the last value)
const name = userName || 'Guest';
// If userName is falsy (undefined, null, ''), use 'Guest'

const port = process.env.PORT || 3000;
// Use environment variable or default to 3000

// AND returns the first falsy value (or the last value)
const isValid = user && user.isActive;
// Only access user.isActive if user exists

// Practical example
const displayName = user && user.profile && user.profile.name || 'Anonymous';

// ==========================================
// NULLISH COALESCING (??) - only checks null/undefined
// ==========================================
const value1 = null ?? 'default';     // 'default'
const value2 = undefined ?? 'default'; // 'default'
const value3 = 0 ?? 'default';        // 0 (0 is not null/undefined)
const value4 = '' ?? 'default';       // '' (empty string is not null/undefined)

// Compare with ||
const value5 = 0 || 'default';        // 'default' (0 is falsy)
const value6 = '' || 'default';       // 'default' ('' is falsy)

// Use ?? when 0 or '' are valid values you want to keep
```

---

## Functions

Functions are **reusable blocks of code**. They help you:
- Avoid repeating code
- Organize code into logical pieces
- Make code easier to test and debug

### Function Declaration

```javascript
// Define a function
function greet(name) {
    return `Hello, ${name}!`;
}

// Call (use) the function
console.log(greet('John'));   // "Hello, John!"
console.log(greet('Sarah'));  // "Hello, Sarah!"

// Function with multiple parameters
function add(a, b) {
    return a + b;
}

console.log(add(5, 3));  // 8

// Function with no parameters
function sayHello() {
    return 'Hello!';
}

console.log(sayHello());  // "Hello!"

// Function with no return (returns undefined)
function logMessage(message) {
    console.log(message);
    // No return statement
}

const result = logMessage('Hi');  // Logs "Hi"
console.log(result);               // undefined
```

### Default Parameters

```javascript
// Default values if argument not provided
function greet(name = 'Guest', greeting = 'Hello') {
    return `${greeting}, ${name}!`;
}

console.log(greet());                    // "Hello, Guest!"
console.log(greet('John'));              // "Hello, John!"
console.log(greet('John', 'Welcome'));   // "Welcome, John!"
```

### Function Expressions

```javascript
// Store a function in a variable
const greet = function(name) {
    return `Hello, ${name}!`;
};

console.log(greet('John'));  // "Hello, John!"

// Key difference: function declarations are "hoisted"
// This works:
sayHi();  // "Hi!"
function sayHi() {
    return 'Hi!';
}

// This does NOT work:
sayBye();  // ERROR! sayBye is not defined
const sayBye = function() {
    return 'Bye!';
};
```

### Arrow Functions

Arrow functions are a shorter syntax for writing functions:

```javascript
// Regular function
const add = function(a, b) {
    return a + b;
};

// Arrow function (same thing, shorter)
const addArrow = (a, b) => {
    return a + b;
};

// Even shorter - implicit return (one expression)
const addShort = (a, b) => a + b;

// Single parameter - parentheses optional
const double = n => n * 2;
const square = n => n * n;

// No parameters - empty parentheses required
const sayHello = () => 'Hello!';
const getTime = () => new Date().toLocaleTimeString();

// Returning an object - wrap in parentheses
const createUser = (name, age) => ({ name: name, age: age });
// Or with shorthand:
const createUser2 = (name, age) => ({ name, age });

// Examples
console.log(double(5));      // 10
console.log(square(4));      // 16
console.log(sayHello());     // "Hello!"
console.log(createUser('John', 25));  // { name: 'John', age: 25 }
```

### Callback Functions

A callback is a function passed as an argument to another function:

```javascript
// The function that accepts a callback
function processData(data, callback) {
    // Do something with data
    const result = data.toUpperCase();
    // Call the callback with the result
    callback(result);
}

// Using with a regular function
processData('hello', function(result) {
    console.log(result);  // "HELLO"
});

// Using with an arrow function
processData('world', (result) => {
    console.log(result);  // "WORLD"
});

// Real-world example: setTimeout
console.log('Start');

setTimeout(() => {
    console.log('This runs after 2 seconds');
}, 2000);

console.log('End');

// Output:
// "Start"
// "End"
// "This runs after 2 seconds" (after 2 seconds)

// Callbacks are everywhere in JavaScript:
// - Event handlers
// - Array methods (map, filter, forEach)
// - Timers (setTimeout, setInterval)
// - API calls
```

### Scope

Scope determines where variables can be accessed:

```javascript
// ==========================================
// GLOBAL SCOPE - accessible everywhere
// ==========================================
const globalVar = 'I am global';

function test() {
    console.log(globalVar);  // Accessible here
}

console.log(globalVar);  // Accessible here too

// ==========================================
// FUNCTION SCOPE - only inside the function
// ==========================================
function myFunction() {
    const functionVar = 'I am local to this function';
    console.log(functionVar);  // Accessible here
}

myFunction();
console.log(functionVar);  // ERROR! Not accessible outside

// ==========================================
// BLOCK SCOPE - only inside { }
// ==========================================
if (true) {
    const blockVar = 'I am in this block';
    let anotherBlockVar = 'Also block scoped';
    console.log(blockVar);  // Accessible here
}

console.log(blockVar);  // ERROR! Not accessible outside the block

// var is NOT block scoped (one reason to avoid it)
if (true) {
    var notBlockScoped = 'I leak out!';
}
console.log(notBlockScoped);  // "I leak out!" - This works!

// ==========================================
// PRACTICAL EXAMPLE
// ==========================================
function calculateTotal(items) {
    let total = 0;  // Function scope

    for (let i = 0; i < items.length; i++) {  // i is block scoped
        const price = items[i].price;  // Block scope
        total += price;
    }

    // console.log(i);      // ERROR! i not accessible
    // console.log(price);  // ERROR! price not accessible
    console.log(total);     // OK! total is function scoped

    return total;
}
```

---

## Control Flow

Control flow determines which code runs based on conditions.

### if/else Statements

```javascript
const age = 18;

// Basic if
if (age >= 18) {
    console.log('You are an adult');
}

// if/else
if (age >= 18) {
    console.log('You are an adult');
} else {
    console.log('You are a minor');
}

// if/else if/else (multiple conditions)
if (age >= 65) {
    console.log('Senior citizen');
} else if (age >= 18) {
    console.log('Adult');
} else if (age >= 13) {
    console.log('Teenager');
} else {
    console.log('Child');
}

// Multiple conditions with && and ||
const hasTicket = true;
const isVIP = false;

if (age >= 18 && hasTicket) {
    console.log('You can enter');
}

if (isVIP || hasTicket) {
    console.log('Access granted');
}

// Nested if statements
if (age >= 18) {
    if (hasTicket) {
        console.log('Welcome to the event!');
    } else {
        console.log('Please buy a ticket');
    }
}
```

### Ternary Operator

A short way to write simple if/else:

```javascript
// condition ? valueIfTrue : valueIfFalse

const age = 20;

// Instead of:
let status;
if (age >= 18) {
    status = 'adult';
} else {
    status = 'minor';
}

// Write:
const status = age >= 18 ? 'adult' : 'minor';

// More examples
const greeting = hour < 12 ? 'Good morning' : 'Good afternoon';

const message = isLoggedIn ? `Welcome, ${userName}` : 'Please log in';

const price = isMember ? 10 : 20;

// Nested ternary (use sparingly - can be hard to read)
const category = age >= 65 ? 'senior' : age >= 18 ? 'adult' : 'minor';

// Better to use if/else for complex conditions
```

### Switch Statement

Use switch when comparing one value against many options:

```javascript
const day = 'Monday';

switch (day) {
    case 'Monday':
        console.log('Start of work week');
        break;
    case 'Tuesday':
    case 'Wednesday':
    case 'Thursday':
        console.log('Midweek');
        break;
    case 'Friday':
        console.log('TGIF!');
        break;
    case 'Saturday':
    case 'Sunday':
        console.log('Weekend!');
        break;
    default:
        console.log('Invalid day');
}

// IMPORTANT: Don't forget 'break'!
// Without break, code "falls through" to next case

// Practical example: get month name
function getMonthName(month) {
    switch (month) {
        case 1: return 'January';
        case 2: return 'February';
        case 3: return 'March';
        // ... etc
        default: return 'Invalid month';
    }
}
```

---

## Loops

Loops repeat code multiple times.

### for Loop

The most common loop - use when you know how many times to repeat:

```javascript
// for (initialization; condition; update)
for (let i = 0; i < 5; i++) {
    console.log(i);
}
// Output: 0, 1, 2, 3, 4

// How it works:
// 1. let i = 0     → Start with i = 0
// 2. i < 5         → Continue while i is less than 5
// 3. Run the code  → console.log(i)
// 4. i++           → Increment i
// 5. Go back to step 2

// Loop through an array
const colors = ['red', 'green', 'blue'];

for (let i = 0; i < colors.length; i++) {
    console.log(`Color ${i}: ${colors[i]}`);
}
// "Color 0: red"
// "Color 1: green"
// "Color 2: blue"

// Loop backwards
for (let i = colors.length - 1; i >= 0; i--) {
    console.log(colors[i]);
}
// "blue", "green", "red"

// Loop with different step
for (let i = 0; i <= 10; i += 2) {
    console.log(i);
}
// 0, 2, 4, 6, 8, 10
```

### for...of Loop

Easier way to loop through arrays (and other iterables):

```javascript
const fruits = ['apple', 'banana', 'orange'];

// Instead of:
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// Use for...of:
for (const fruit of fruits) {
    console.log(fruit);
}
// "apple", "banana", "orange"

// If you need the index too:
for (const [index, fruit] of fruits.entries()) {
    console.log(`${index}: ${fruit}`);
}
// "0: apple", "1: banana", "2: orange"

// Works with strings too
for (const char of 'Hello') {
    console.log(char);
}
// "H", "e", "l", "l", "o"
```

### for...in Loop

Loop through object keys:

```javascript
const person = {
    name: 'John',
    age: 30,
    city: 'Jakarta'
};

for (const key in person) {
    console.log(`${key}: ${person[key]}`);
}
// "name: John"
// "age: 30"
// "city: Jakarta"

// Note: Don't use for...in with arrays (use for...of instead)
```

### while Loop

Use when you don't know how many times to repeat:

```javascript
let count = 0;

while (count < 5) {
    console.log(count);
    count++;
}
// 0, 1, 2, 3, 4

// Be careful of infinite loops!
// This would run forever:
// while (true) {
//     console.log('Forever!');
// }

// Practical example: keep asking until valid input
let input = '';
while (input !== 'quit') {
    input = prompt('Enter command (type "quit" to exit):');
    console.log(`You entered: ${input}`);
}
```

### do...while Loop

Like while, but always runs at least once:

```javascript
let num = 10;

// This won't run because condition is false
while (num < 5) {
    console.log(num);
    num++;
}

// This runs once even though condition is false
do {
    console.log(num);
    num++;
} while (num < 5);
// Output: 10

// Useful for menus, validation, etc.
let choice;
do {
    choice = prompt('Choose: 1) Start  2) Options  3) Quit');
} while (choice !== '3');
```

### break and continue

Control loop flow:

```javascript
// BREAK - exit the loop entirely
for (let i = 0; i < 10; i++) {
    if (i === 5) {
        break;  // Stop the loop
    }
    console.log(i);
}
// Output: 0, 1, 2, 3, 4

// Practical use: find first match and stop
const numbers = [1, 3, 5, 8, 10, 12];
let firstEven;

for (const num of numbers) {
    if (num % 2 === 0) {
        firstEven = num;
        break;  // Found it, stop looking
    }
}
console.log(firstEven);  // 8

// CONTINUE - skip to next iteration
for (let i = 0; i < 5; i++) {
    if (i === 2) {
        continue;  // Skip this iteration
    }
    console.log(i);
}
// Output: 0, 1, 3, 4 (skipped 2)

// Practical use: skip invalid items
const items = [1, null, 3, undefined, 5];

for (const item of items) {
    if (item == null) {  // Checks both null and undefined
        continue;
    }
    console.log(item);
}
// Output: 1, 3, 5
```

---

## Arrays

Arrays store **ordered lists of values**. Use them when you have multiple related items.

### Creating and Accessing Arrays

```javascript
// Creating arrays
const fruits = ['apple', 'banana', 'orange'];
const numbers = [1, 2, 3, 4, 5];
const mixed = [1, 'hello', true, null, { name: 'John' }];
const empty = [];

// Arrays are zero-indexed (first item is at index 0)
//              0         1         2
const colors = ['red', 'green', 'blue'];

console.log(colors[0]);    // 'red' (first item)
console.log(colors[1]);    // 'green' (second item)
console.log(colors[2]);    // 'blue' (third item)
console.log(colors[3]);    // undefined (doesn't exist)

// Get the last item
console.log(colors[colors.length - 1]);  // 'blue'
console.log(colors.at(-1));              // 'blue' (ES2022)

// Array length
console.log(colors.length);  // 3

// Modifying elements
colors[0] = 'yellow';
console.log(colors);  // ['yellow', 'green', 'blue']

// Check if something is an array
console.log(Array.isArray(colors));  // true
console.log(Array.isArray('hello')); // false
```

### Array Methods - Adding/Removing Items

These methods **modify the original array**:

```javascript
const arr = ['a', 'b', 'c'];

// ==========================================
// PUSH - add to END
// ==========================================
arr.push('d');
console.log(arr);  // ['a', 'b', 'c', 'd']

arr.push('e', 'f');  // Add multiple
console.log(arr);  // ['a', 'b', 'c', 'd', 'e', 'f']

// ==========================================
// POP - remove from END
// ==========================================
const removed = arr.pop();  // Returns removed item
console.log(removed);  // 'f'
console.log(arr);      // ['a', 'b', 'c', 'd', 'e']

// ==========================================
// UNSHIFT - add to BEGINNING
// ==========================================
arr.unshift('z');
console.log(arr);  // ['z', 'a', 'b', 'c', 'd', 'e']

// ==========================================
// SHIFT - remove from BEGINNING
// ==========================================
const first = arr.shift();
console.log(first);  // 'z'
console.log(arr);    // ['a', 'b', 'c', 'd', 'e']

// ==========================================
// SPLICE - add/remove at ANY position
// splice(startIndex, deleteCount, ...itemsToAdd)
// ==========================================

// Remove items
arr.splice(1, 2);  // Remove 2 items starting at index 1
console.log(arr);  // ['a', 'd', 'e']

// Insert items
arr.splice(1, 0, 'b', 'c');  // Insert at index 1, delete 0
console.log(arr);  // ['a', 'b', 'c', 'd', 'e']

// Replace items
arr.splice(2, 1, 'X');  // Replace 1 item at index 2
console.log(arr);  // ['a', 'b', 'X', 'd', 'e']
```

### Array Methods - Non-Mutating

These return new arrays/values **without changing the original**:

```javascript
const numbers = [1, 2, 3, 4, 5];

// ==========================================
// SLICE - extract a portion
// slice(start, end) - end is NOT included
// ==========================================
console.log(numbers.slice(1, 4));   // [2, 3, 4]
console.log(numbers.slice(2));      // [3, 4, 5] (from index 2 to end)
console.log(numbers.slice(-2));     // [4, 5] (last 2 items)
console.log(numbers.slice(0, -1));  // [1, 2, 3, 4] (all except last)
console.log(numbers);               // [1, 2, 3, 4, 5] (unchanged!)

// ==========================================
// CONCAT - combine arrays
// ==========================================
const arr1 = [1, 2];
const arr2 = [3, 4];
const combined = arr1.concat(arr2);
console.log(combined);  // [1, 2, 3, 4]
// Or use spread: [...arr1, ...arr2]

// ==========================================
// INCLUDES - check if item exists
// ==========================================
console.log(numbers.includes(3));   // true
console.log(numbers.includes(10));  // false

// ==========================================
// INDEXOF - find index of item
// ==========================================
console.log(numbers.indexOf(3));    // 2
console.log(numbers.indexOf(10));   // -1 (not found)

// ==========================================
// JOIN - convert array to string
// ==========================================
console.log(numbers.join(', '));    // "1, 2, 3, 4, 5"
console.log(numbers.join('-'));     // "1-2-3-4-5"
console.log(numbers.join(''));      // "12345"

// ==========================================
// REVERSE - reverse order (DOES mutate!)
// ==========================================
const letters = ['a', 'b', 'c'];
letters.reverse();
console.log(letters);  // ['c', 'b', 'a']

// To avoid mutation, copy first:
const reversed = [...numbers].reverse();
```

### Array Iteration Methods

These are **powerful methods** for working with arrays:

```javascript
const numbers = [1, 2, 3, 4, 5];

// ==========================================
// FOREACH - do something for each item
// Returns: undefined
// ==========================================
numbers.forEach((num, index) => {
    console.log(`Index ${index}: ${num}`);
});
// "Index 0: 1"
// "Index 1: 2"
// etc.

// ==========================================
// MAP - transform each item
// Returns: new array with transformed items
// ==========================================
const doubled = numbers.map(num => num * 2);
console.log(doubled);  // [2, 4, 6, 8, 10]

const words = ['hello', 'world'];
const upper = words.map(word => word.toUpperCase());
console.log(upper);  // ['HELLO', 'WORLD']

// Map with objects
const users = [
    { name: 'John', age: 25 },
    { name: 'Jane', age: 30 }
];
const names = users.map(user => user.name);
console.log(names);  // ['John', 'Jane']

// ==========================================
// FILTER - keep items that pass a test
// Returns: new array with only matching items
// ==========================================
const evens = numbers.filter(num => num % 2 === 0);
console.log(evens);  // [2, 4]

const adults = users.filter(user => user.age >= 18);

// Filter out falsy values
const items = [0, 1, '', 'hello', null, 'world'];
const truthy = items.filter(Boolean);
console.log(truthy);  // [1, 'hello', 'world']

// ==========================================
// FIND - find first matching item
// Returns: the item, or undefined
// ==========================================
const firstEven = numbers.find(num => num % 2 === 0);
console.log(firstEven);  // 2

const john = users.find(user => user.name === 'John');
console.log(john);  // { name: 'John', age: 25 }

// ==========================================
// FINDINDEX - find index of first match
// Returns: index, or -1 if not found
// ==========================================
const evenIndex = numbers.findIndex(num => num % 2 === 0);
console.log(evenIndex);  // 1 (index of 2)

// ==========================================
// SOME - check if ANY item passes test
// Returns: true or false
// ==========================================
const hasEven = numbers.some(num => num % 2 === 0);
console.log(hasEven);  // true

const hasNegative = numbers.some(num => num < 0);
console.log(hasNegative);  // false

// ==========================================
// EVERY - check if ALL items pass test
// Returns: true or false
// ==========================================
const allPositive = numbers.every(num => num > 0);
console.log(allPositive);  // true

const allEven = numbers.every(num => num % 2 === 0);
console.log(allEven);  // false

// ==========================================
// REDUCE - reduce array to single value
// Most powerful but complex method
// ==========================================

// Sum all numbers
const sum = numbers.reduce((accumulator, current) => {
    return accumulator + current;
}, 0);  // 0 is the initial value
console.log(sum);  // 15

// Shorter version:
const sum2 = numbers.reduce((acc, cur) => acc + cur, 0);

// Product
const product = numbers.reduce((acc, cur) => acc * cur, 1);
console.log(product);  // 120

// Find maximum
const max = numbers.reduce((acc, cur) => cur > acc ? cur : acc);
console.log(max);  // 5

// Count occurrences
const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
const counts = fruits.reduce((acc, fruit) => {
    acc[fruit] = (acc[fruit] || 0) + 1;
    return acc;
}, {});
console.log(counts);  // { apple: 3, banana: 2, orange: 1 }

// Group by property
const people = [
    { name: 'John', city: 'NYC' },
    { name: 'Jane', city: 'LA' },
    { name: 'Bob', city: 'NYC' }
];

const byCity = people.reduce((acc, person) => {
    const city = person.city;
    acc[city] = acc[city] || [];
    acc[city].push(person);
    return acc;
}, {});

console.log(byCity);
// {
//   NYC: [{ name: 'John', city: 'NYC' }, { name: 'Bob', city: 'NYC' }],
//   LA: [{ name: 'Jane', city: 'LA' }]
// }
```

### Method Chaining

Combine multiple array methods:

```javascript
const products = [
    { name: 'Phone', price: 999, inStock: true },
    { name: 'Tablet', price: 599, inStock: false },
    { name: 'Laptop', price: 1299, inStock: true },
    { name: 'Watch', price: 399, inStock: true }
];

// Get names of in-stock products under $1000
const result = products
    .filter(product => product.inStock)           // Keep in-stock
    .filter(product => product.price < 1000)      // Keep under $1000
    .map(product => product.name);                // Get just names

console.log(result);  // ['Phone', 'Watch']

// Calculate total of in-stock products
const total = products
    .filter(product => product.inStock)
    .reduce((sum, product) => sum + product.price, 0);

console.log(total);  // 2697 (999 + 1299 + 399)
```

### Spread Operator with Arrays

```javascript
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// Combine arrays
const combined = [...arr1, ...arr2];
console.log(combined);  // [1, 2, 3, 4, 5, 6]

// Copy an array
const copy = [...arr1];
copy.push(4);
console.log(arr1);  // [1, 2, 3] (unchanged)
console.log(copy);  // [1, 2, 3, 4]

// Add items while copying
const withMore = [0, ...arr1, 4, 5];
console.log(withMore);  // [0, 1, 2, 3, 4, 5]

// Convert string to array
const chars = [...'hello'];
console.log(chars);  // ['h', 'e', 'l', 'l', 'o']

// Use with functions
const nums = [5, 2, 8, 1, 9];
console.log(Math.max(...nums));  // 9
console.log(Math.min(...nums));  // 1
```

---

## Objects

Objects store **collections of related data and functionality** as key-value pairs.

### Creating and Accessing Objects

```javascript
// Creating an object
const person = {
    firstName: 'John',
    lastName: 'Doe',
    age: 30,
    isEmployed: true,
    hobbies: ['reading', 'gaming', 'cooking'],
    address: {
        street: '123 Main St',
        city: 'Jakarta',
        country: 'Indonesia'
    }
};

// ==========================================
// ACCESSING PROPERTIES
// ==========================================

// Dot notation (preferred when key is known)
console.log(person.firstName);        // 'John'
console.log(person.address.city);     // 'Jakarta'

// Bracket notation (required for dynamic keys or special characters)
console.log(person['lastName']);      // 'Doe'
console.log(person['first-name']);    // For keys with hyphens

// Dynamic key access
const key = 'age';
console.log(person[key]);             // 30

// Accessing array inside object
console.log(person.hobbies[0]);       // 'reading'

// ==========================================
// MODIFYING OBJECTS
// ==========================================

// Change existing property
person.age = 31;

// Add new property
person.email = 'john@example.com';

// Delete property
delete person.isEmployed;

console.log(person);
// { firstName: 'John', lastName: 'Doe', age: 31, ... email: 'john@example.com' }
```

### Object Methods

Functions inside objects are called methods:

```javascript
const person = {
    firstName: 'John',
    lastName: 'Doe',

    // Method (shorthand syntax)
    getFullName() {
        return `${this.firstName} ${this.lastName}`;
    },

    // Method (older syntax)
    greet: function() {
        return `Hello, I'm ${this.firstName}`;
    }
};

console.log(person.getFullName());  // 'John Doe'
console.log(person.greet());        // "Hello, I'm John"

// 'this' refers to the object the method belongs to
```

### Object Utilities

```javascript
const person = {
    name: 'John',
    age: 30,
    city: 'Jakarta'
};

// Get all keys
const keys = Object.keys(person);
console.log(keys);  // ['name', 'age', 'city']

// Get all values
const values = Object.values(person);
console.log(values);  // ['John', 30, 'Jakarta']

// Get key-value pairs as arrays
const entries = Object.entries(person);
console.log(entries);
// [['name', 'John'], ['age', 30], ['city', 'Jakarta']]

// Check if property exists
console.log('name' in person);              // true
console.log('email' in person);             // false
console.log(person.hasOwnProperty('age'));  // true

// Loop through object
for (const key in person) {
    console.log(`${key}: ${person[key]}`);
}

// Or with entries
for (const [key, value] of Object.entries(person)) {
    console.log(`${key}: ${value}`);
}

// Merge objects
const defaults = { theme: 'light', language: 'en' };
const userSettings = { theme: 'dark' };

const settings = Object.assign({}, defaults, userSettings);
console.log(settings);  // { theme: 'dark', language: 'en' }

// Or with spread (preferred)
const settings2 = { ...defaults, ...userSettings };
```

### Destructuring

Extract values from objects and arrays into variables:

```javascript
// ==========================================
// OBJECT DESTRUCTURING
// ==========================================
const person = {
    name: 'John',
    age: 30,
    city: 'Jakarta',
    country: 'Indonesia'
};

// Instead of:
const name = person.name;
const age = person.age;

// Use destructuring:
const { name, age } = person;
console.log(name);  // 'John'
console.log(age);   // 30

// Rename variables
const { name: userName, age: userAge } = person;
console.log(userName);  // 'John'

// Default values (if property doesn't exist)
const { name, email = 'no email' } = person;
console.log(email);  // 'no email'

// Nested destructuring
const user = {
    id: 1,
    profile: {
        name: 'John',
        avatar: 'john.jpg'
    }
};

const { profile: { name: profileName, avatar } } = user;
console.log(profileName);  // 'John'

// Rest pattern - get remaining properties
const { name, ...rest } = person;
console.log(rest);  // { age: 30, city: 'Jakarta', country: 'Indonesia' }

// ==========================================
// ARRAY DESTRUCTURING
// ==========================================
const colors = ['red', 'green', 'blue'];

const [first, second, third] = colors;
console.log(first);   // 'red'
console.log(second);  // 'green'

// Skip items
const [, , last] = colors;
console.log(last);  // 'blue'

// Default values
const [a, b, c, d = 'yellow'] = colors;
console.log(d);  // 'yellow'

// Rest pattern
const [head, ...tail] = colors;
console.log(head);  // 'red'
console.log(tail);  // ['green', 'blue']

// Swap variables
let x = 1;
let y = 2;
[x, y] = [y, x];
console.log(x, y);  // 2, 1

// ==========================================
// DESTRUCTURING IN FUNCTION PARAMETERS
// ==========================================
function greet({ name, age }) {
    return `Hello, ${name}! You are ${age}.`;
}

console.log(greet(person));  // "Hello, John! You are 30."

// With defaults
function createUser({ name, role = 'user' } = {}) {
    return { name, role };
}

console.log(createUser({ name: 'John' }));  // { name: 'John', role: 'user' }
```

### Spread with Objects

```javascript
const person = { name: 'John', age: 30 };

// Copy an object
const copy = { ...person };

// Merge objects (later properties override earlier)
const address = { city: 'Jakarta', country: 'Indonesia' };
const fullPerson = { ...person, ...address };
console.log(fullPerson);
// { name: 'John', age: 30, city: 'Jakarta', country: 'Indonesia' }

// Update while copying
const updated = { ...person, age: 31 };
console.log(updated);  // { name: 'John', age: 31 }
console.log(person);   // { name: 'John', age: 30 } (unchanged)

// Add new properties
const withEmail = { ...person, email: 'john@example.com' };

// Practical: update state without mutation
const state = { count: 0, user: null };
const newState = { ...state, count: state.count + 1 };
```

### Shorthand Syntax

```javascript
const name = 'John';
const age = 30;

// Property shorthand
const person = { name, age };
// Same as: { name: name, age: age }

// Method shorthand
const obj = {
    greet() {
        return 'Hello!';
    },
    // Instead of: greet: function() { return 'Hello!'; }
};

// Computed property names
const key = 'dynamicKey';
const obj2 = {
    [key]: 'value',
    [`${key}_2`]: 'another value'
};
console.log(obj2);  // { dynamicKey: 'value', dynamicKey_2: 'another value' }

// Useful for creating objects from variables
const field = 'email';
const value = 'john@example.com';
const data = {
    [field]: value
};
console.log(data);  // { email: 'john@example.com' }
```

---

## DOM Manipulation

The DOM (Document Object Model) is how JavaScript interacts with HTML. It represents the page as objects you can modify.

### Selecting Elements

```javascript
// ==========================================
// getElementById - get ONE element by ID
// ==========================================
const header = document.getElementById('header');
// Returns the element or null

// ==========================================
// querySelector - get FIRST matching element
// Uses CSS selector syntax
// ==========================================
const firstButton = document.querySelector('button');
const navLink = document.querySelector('.nav-link');
const mainTitle = document.querySelector('#main-title');
const specific = document.querySelector('nav ul li:first-child a');

// ==========================================
// querySelectorAll - get ALL matching elements
// Returns a NodeList (like an array)
// ==========================================
const allButtons = document.querySelectorAll('button');
const allLinks = document.querySelectorAll('.nav-link');
const allImages = document.querySelectorAll('img[alt]');

// Loop through NodeList
allButtons.forEach(button => {
    console.log(button.textContent);
});

// Convert to array if needed
const buttonsArray = [...allButtons];
const buttonsArray2 = Array.from(allButtons);

// ==========================================
// Other selectors (older, still work)
// ==========================================
const byClass = document.getElementsByClassName('item');    // HTMLCollection
const byTag = document.getElementsByTagName('p');           // HTMLCollection
// HTMLCollection is NOT an array and doesn't have forEach
```

### Changing Content

```javascript
const element = document.querySelector('#content');

// ==========================================
// textContent - get/set text (safer, no HTML)
// ==========================================
console.log(element.textContent);  // Get text
element.textContent = 'New text';  // Set text

// HTML tags are displayed as text, not rendered
element.textContent = '<strong>Bold</strong>';  // Shows: <strong>Bold</strong>

// ==========================================
// innerHTML - get/set HTML (be careful!)
// ==========================================
console.log(element.innerHTML);  // Get HTML
element.innerHTML = '<strong>Bold</strong>';  // Renders: Bold

// WARNING: Never use innerHTML with user input!
// It can cause XSS (cross-site scripting) attacks
const userInput = '<script>alert("hacked!")</script>';
element.innerHTML = userInput;  // DANGEROUS!

// ==========================================
// innerText - like textContent but respects CSS
// ==========================================
// textContent: returns all text including hidden elements
// innerText: returns visible text only

// ==========================================
// value - for form inputs
// ==========================================
const input = document.querySelector('input');
console.log(input.value);     // Get current value
input.value = 'New value';    // Set value
input.value = '';             // Clear input
```

### Changing Styles

```javascript
const box = document.querySelector('.box');

// ==========================================
// Direct style manipulation
// Property names are camelCase
// ==========================================
box.style.backgroundColor = 'blue';
box.style.width = '200px';
box.style.marginTop = '20px';
box.style.border = '2px solid black';
box.style.display = 'none';     // Hide element
box.style.display = 'block';    // Show element

// Set multiple styles at once
Object.assign(box.style, {
    backgroundColor: 'blue',
    padding: '20px',
    borderRadius: '8px'
});

// ==========================================
// classList - add/remove CSS classes (PREFERRED)
// ==========================================
box.classList.add('active');
box.classList.remove('hidden');
box.classList.toggle('visible');      // Add if missing, remove if present
box.classList.replace('old', 'new');

// Check if has class
if (box.classList.contains('active')) {
    console.log('Box is active');
}

// Add multiple classes
box.classList.add('class1', 'class2', 'class3');

// Remove multiple classes
box.classList.remove('class1', 'class2');

// Toggle with condition
box.classList.toggle('dark-mode', isDarkMode);  // Add if isDarkMode is true
```

### Working with Attributes

```javascript
const link = document.querySelector('a');
const img = document.querySelector('img');

// ==========================================
// Get attributes
// ==========================================
const href = link.getAttribute('href');
const src = img.getAttribute('src');
const alt = img.getAttribute('alt');

// ==========================================
// Set attributes
// ==========================================
link.setAttribute('href', 'https://example.com');
link.setAttribute('target', '_blank');
link.setAttribute('rel', 'noopener noreferrer');

img.setAttribute('src', 'new-image.jpg');
img.setAttribute('alt', 'New description');

// ==========================================
// Remove attributes
// ==========================================
link.removeAttribute('target');

// ==========================================
// Check if attribute exists
// ==========================================
if (link.hasAttribute('target')) {
    console.log('Link opens in new tab');
}

// ==========================================
// Data attributes (data-*)
// ==========================================
// HTML: <div data-user-id="123" data-role="admin">

const element = document.querySelector('[data-user-id]');

// Read data attributes via dataset
console.log(element.dataset.userId);   // "123" (camelCase!)
console.log(element.dataset.role);     // "admin"

// Set data attributes
element.dataset.status = 'active';     // Creates data-status="active"
element.dataset.lastLogin = '2024-01-15';

// Useful for storing data on elements
```

### Creating and Removing Elements

```javascript
// ==========================================
// CREATE elements
// ==========================================
const newDiv = document.createElement('div');
newDiv.textContent = 'Hello!';
newDiv.classList.add('card');
newDiv.setAttribute('id', 'new-card');

// Create more complex elements
const listItem = document.createElement('li');
listItem.innerHTML = `
    <span class="item-name">New Item</span>
    <button class="delete-btn">Delete</button>
`;

// ==========================================
// ADD elements to the page
// ==========================================
const container = document.querySelector('#container');

// Add at the end
container.appendChild(newDiv);
// Or (newer, can also add text):
container.append(newDiv);
container.append('Some text');

// Add at the beginning
container.prepend(newDiv);

// Insert before a specific element
const reference = document.querySelector('#reference');
container.insertBefore(newDiv, reference);

// Insert at specific position
reference.insertAdjacentElement('beforebegin', newDiv);  // Before reference
reference.insertAdjacentElement('afterbegin', newDiv);   // First child of reference
reference.insertAdjacentElement('beforeend', newDiv);    // Last child of reference
reference.insertAdjacentElement('afterend', newDiv);     // After reference

// Insert HTML string
container.insertAdjacentHTML('beforeend', '<div class="new">Content</div>');

// ==========================================
// REMOVE elements
// ==========================================
newDiv.remove();

// Or remove a child
container.removeChild(newDiv);

// ==========================================
// CLONE elements
// ==========================================
const clone = newDiv.cloneNode(true);   // true = deep clone (with children)
const shallow = newDiv.cloneNode(false); // Shallow clone (no children)
```

---

## Events

Events are actions that happen in the browser - clicks, key presses, form submissions, etc. JavaScript can listen for and respond to these events.

### Adding Event Listeners

```javascript
const button = document.querySelector('#myButton');

// ==========================================
// addEventListener - the standard way
// ==========================================
button.addEventListener('click', function(event) {
    console.log('Button clicked!');
    console.log(event);  // Event object with details
});

// With arrow function
button.addEventListener('click', (e) => {
    console.log('Clicked!');
});

// Named function (can be removed later)
function handleClick(e) {
    console.log('Clicked!');
}

button.addEventListener('click', handleClick);

// Remove the listener
button.removeEventListener('click', handleClick);

// ==========================================
// Event handler properties (older way)
// ==========================================
button.onclick = function() {
    console.log('Clicked!');
};
// Limitation: only one handler per event

// ==========================================
// Once - listener runs only once
// ==========================================
button.addEventListener('click', () => {
    console.log('This only runs once');
}, { once: true });
```

### Common Events

```javascript
// ==========================================
// MOUSE EVENTS
// ==========================================
element.addEventListener('click', handler);       // Click
element.addEventListener('dblclick', handler);    // Double click
element.addEventListener('mousedown', handler);   // Mouse button pressed
element.addEventListener('mouseup', handler);     // Mouse button released
element.addEventListener('mouseenter', handler);  // Mouse enters element
element.addEventListener('mouseleave', handler);  // Mouse leaves element
element.addEventListener('mousemove', handler);   // Mouse moves over element
element.addEventListener('contextmenu', handler); // Right-click

// ==========================================
// KEYBOARD EVENTS
// ==========================================
document.addEventListener('keydown', (e) => {
    console.log('Key pressed:', e.key);
    console.log('Key code:', e.code);

    if (e.key === 'Enter') {
        console.log('Enter pressed!');
    }

    if (e.key === 'Escape') {
        console.log('Escape pressed!');
    }

    // Check for modifier keys
    if (e.ctrlKey && e.key === 's') {
        e.preventDefault();  // Prevent browser save dialog
        console.log('Ctrl+S pressed!');
    }
});

document.addEventListener('keyup', handler);   // Key released
document.addEventListener('keypress', handler); // Character key pressed (deprecated)

// ==========================================
// FORM EVENTS
// ==========================================
const form = document.querySelector('form');

form.addEventListener('submit', (e) => {
    e.preventDefault();  // Prevent page reload!

    // Get form data
    const formData = new FormData(form);
    console.log(formData.get('username'));
    console.log(formData.get('password'));
});

const input = document.querySelector('input');

input.addEventListener('input', (e) => {
    // Fires on every keystroke
    console.log('Current value:', e.target.value);
});

input.addEventListener('change', (e) => {
    // Fires when input loses focus AND value changed
    console.log('Final value:', e.target.value);
});

input.addEventListener('focus', () => {
    console.log('Input focused');
});

input.addEventListener('blur', () => {
    console.log('Input lost focus');
});

// ==========================================
// WINDOW/DOCUMENT EVENTS
// ==========================================
window.addEventListener('load', () => {
    console.log('Page fully loaded (including images)');
});

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM ready (images may still be loading)');
});

window.addEventListener('resize', () => {
    console.log('Window resized:', window.innerWidth, window.innerHeight);
});

window.addEventListener('scroll', () => {
    console.log('Scroll position:', window.scrollY);
});
```

### Event Object

The event object contains information about the event:

```javascript
element.addEventListener('click', (event) => {
    // ==========================================
    // EVENT TARGET
    // ==========================================
    event.target;         // The element that triggered the event
    event.currentTarget;  // The element the listener is attached to
    // These can be different with event bubbling

    // ==========================================
    // EVENT TYPE
    // ==========================================
    event.type;           // 'click', 'keydown', etc.

    // ==========================================
    // MOUSE POSITION
    // ==========================================
    event.clientX;        // X position relative to viewport
    event.clientY;        // Y position relative to viewport
    event.pageX;          // X position relative to document
    event.pageY;          // Y position relative to document
    event.offsetX;        // X position relative to element
    event.offsetY;        // Y position relative to element

    // ==========================================
    // PREVENT DEFAULT BEHAVIOR
    // ==========================================
    event.preventDefault();

    // Examples:
    // - Prevent link from navigating
    // - Prevent form from submitting
    // - Prevent right-click menu

    // ==========================================
    // STOP PROPAGATION
    // ==========================================
    event.stopPropagation();
    // Prevents event from bubbling up to parent elements
});
```

### Event Delegation

Instead of adding listeners to many elements, add one to their parent:

```javascript
// BAD: Adding listener to each button
const buttons = document.querySelectorAll('.delete-btn');
buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Delete item
    });
});
// Problem: New buttons won't have the listener!

// GOOD: Event delegation
const todoList = document.querySelector('#todo-list');

todoList.addEventListener('click', (e) => {
    // Check what was actually clicked
    if (e.target.classList.contains('delete-btn')) {
        const listItem = e.target.closest('li');  // Find parent li
        listItem.remove();
    }

    if (e.target.classList.contains('edit-btn')) {
        // Handle edit
    }

    if (e.target.matches('.todo-item')) {
        e.target.classList.toggle('completed');
    }
});

// Benefits:
// 1. Works for dynamically added elements
// 2. Only one event listener instead of many
// 3. Better performance
```

---

## Local Storage

Local Storage lets you save data in the browser that persists even after closing the tab.

```javascript
// ==========================================
// STORING DATA
// Values must be strings!
// ==========================================
localStorage.setItem('username', 'John');
localStorage.setItem('theme', 'dark');
localStorage.setItem('fontSize', '16');

// ==========================================
// RETRIEVING DATA
// Returns null if key doesn't exist
// ==========================================
const username = localStorage.getItem('username');  // 'John'
const theme = localStorage.getItem('theme');        // 'dark'
const missing = localStorage.getItem('nonexistent'); // null

// ==========================================
// REMOVING DATA
// ==========================================
localStorage.removeItem('username');  // Remove one item
localStorage.clear();                 // Remove all items

// ==========================================
// STORING OBJECTS AND ARRAYS
// Must convert to string with JSON.stringify
// ==========================================

// Store
const user = { name: 'John', age: 30, hobbies: ['reading', 'gaming'] };
localStorage.setItem('user', JSON.stringify(user));

const todos = ['Learn JS', 'Build project', 'Get job'];
localStorage.setItem('todos', JSON.stringify(todos));

// Retrieve
const storedUser = JSON.parse(localStorage.getItem('user'));
console.log(storedUser.name);  // 'John'

const storedTodos = JSON.parse(localStorage.getItem('todos'));
console.log(storedTodos[0]);   // 'Learn JS'

// ==========================================
// COMMON PATTERNS
// ==========================================

// Get or use default value
const theme = localStorage.getItem('theme') || 'light';

// Check if exists before parsing
const userData = localStorage.getItem('user');
const user = userData ? JSON.parse(userData) : null;

// Helper functions
function saveToStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getFromStorage(key, defaultValue = null) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
}

// Usage
saveToStorage('settings', { theme: 'dark', language: 'en' });
const settings = getFromStorage('settings', { theme: 'light', language: 'en' });

// ==========================================
// PRACTICAL EXAMPLE: Todo App
// ==========================================
let todos = getFromStorage('todos', []);

function addTodo(text) {
    todos.push({ id: Date.now(), text, completed: false });
    saveToStorage('todos', todos);
    renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveToStorage('todos', todos);
    renderTodos();
}

function toggleTodo(id) {
    todos = todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    saveToStorage('todos', todos);
    renderTodos();
}
```

---

## Asynchronous JavaScript

JavaScript is **single-threaded** but can handle async operations (like fetching data) without blocking.

### setTimeout and setInterval

```javascript
// ==========================================
// setTimeout - run code ONCE after delay
// ==========================================
console.log('Start');

setTimeout(() => {
    console.log('This runs after 2 seconds');
}, 2000);  // 2000 milliseconds = 2 seconds

console.log('End');

// Output:
// "Start"
// "End"
// (2 seconds later) "This runs after 2 seconds"

// setTimeout with arguments
setTimeout((name, greeting) => {
    console.log(`${greeting}, ${name}!`);
}, 1000, 'John', 'Hello');

// Cancel a timeout
const timeoutId = setTimeout(() => {
    console.log('This will NOT run');
}, 5000);

clearTimeout(timeoutId);  // Cancels before it runs

// ==========================================
// setInterval - run code REPEATEDLY
// ==========================================
let count = 0;
const intervalId = setInterval(() => {
    count++;
    console.log(`Count: ${count}`);

    if (count >= 5) {
        clearInterval(intervalId);  // Stop after 5
        console.log('Done!');
    }
}, 1000);

// Practical: countdown timer
function countdown(seconds) {
    let remaining = seconds;

    const intervalId = setInterval(() => {
        console.log(remaining);
        remaining--;

        if (remaining < 0) {
            clearInterval(intervalId);
            console.log('Time is up!');
        }
    }, 1000);
}

countdown(5);  // 5, 4, 3, 2, 1, 0, "Time is up!"
```

### Promises

Promises represent a value that may not be available yet:

```javascript
// ==========================================
// CREATING A PROMISE
// ==========================================
const myPromise = new Promise((resolve, reject) => {
    // Async operation here
    const success = true;

    setTimeout(() => {
        if (success) {
            resolve('Operation succeeded!');  // Success
        } else {
            reject('Operation failed!');       // Failure
        }
    }, 1000);
});

// ==========================================
// USING A PROMISE
// ==========================================
myPromise
    .then(result => {
        console.log(result);  // "Operation succeeded!"
        return 'Next value';   // Pass to next .then
    })
    .then(nextResult => {
        console.log(nextResult);  // "Next value"
    })
    .catch(error => {
        console.error(error);  // Handle errors
    })
    .finally(() => {
        console.log('Cleanup - runs no matter what');
    });

// ==========================================
// PROMISE STATES
// ==========================================
// Pending   - initial state, neither fulfilled nor rejected
// Fulfilled - operation completed successfully (resolved)
// Rejected  - operation failed (rejected)

// ==========================================
// PRACTICAL EXAMPLE
// ==========================================
function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

wait(2000).then(() => {
    console.log('2 seconds passed!');
});
```

### Fetch API

Fetch is the modern way to make HTTP requests:

```javascript
// ==========================================
// GET REQUEST
// ==========================================
fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => {
        // Check if request was successful
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();  // Parse JSON
    })
    .then(data => {
        console.log(data);  // Array of users
    })
    .catch(error => {
        console.error('Error:', error);
    });

// ==========================================
// POST REQUEST
// ==========================================
fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        title: 'My Post',
        body: 'Post content here',
        userId: 1
    })
})
    .then(response => response.json())
    .then(data => {
        console.log('Created:', data);
    })
    .catch(error => {
        console.error('Error:', error);
    });

// ==========================================
// OTHER METHODS
// ==========================================
// PUT - update entire resource
fetch(url, { method: 'PUT', headers, body });

// PATCH - update part of resource
fetch(url, { method: 'PATCH', headers, body });

// DELETE
fetch(url, { method: 'DELETE' });
```

### Async/Await

Async/await makes promises easier to read and write:

```javascript
// ==========================================
// BASIC SYNTAX
// ==========================================
async function fetchUsers() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const users = await response.json();
        console.log(users);
        return users;
    } catch (error) {
        console.error('Error:', error);
    }
}

// Call the function
fetchUsers();

// ==========================================
// ARROW FUNCTION SYNTAX
// ==========================================
const fetchPosts = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await response.json();
    return posts;
};

// ==========================================
// MULTIPLE REQUESTS - SEQUENTIAL
// ==========================================
async function getDataSequential() {
    // These run one after another
    const usersResponse = await fetch('/api/users');
    const users = await usersResponse.json();

    const postsResponse = await fetch('/api/posts');
    const posts = await postsResponse.json();

    return { users, posts };
}

// ==========================================
// MULTIPLE REQUESTS - PARALLEL (faster!)
// ==========================================
async function getDataParallel() {
    // These run at the same time
    const [usersResponse, postsResponse] = await Promise.all([
        fetch('/api/users'),
        fetch('/api/posts')
    ]);

    const users = await usersResponse.json();
    const posts = await postsResponse.json();

    return { users, posts };
}

// ==========================================
// PRACTICAL EXAMPLE: Loading Data into Page
// ==========================================
async function loadUserData(userId) {
    const container = document.querySelector('#user-info');
    container.innerHTML = 'Loading...';

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);

        if (!response.ok) {
            throw new Error('User not found');
        }

        const user = await response.json();

        container.innerHTML = `
            <h2>${user.name}</h2>
            <p>Email: ${user.email}</p>
            <p>City: ${user.address.city}</p>
        `;
    } catch (error) {
        container.innerHTML = `<p class="error">Error: ${error.message}</p>`;
    }
}

loadUserData(1);
```

---

## Practice Projects

### Beginner Projects
1. **Calculator** - Basic arithmetic operations with buttons
2. **To-Do List** - Add, delete, mark complete, persist with localStorage
3. **Color Flipper** - Random background color generator
4. **Counter** - Increment, decrement, reset with color changes
5. **Modal/Popup** - Open and close modal windows

### Intermediate Projects
6. **Form Validator** - Real-time validation for email, password, etc.
7. **Quiz App** - Multiple choice questions, score tracking, timer
8. **Expense Tracker** - Add income/expenses, calculate balance, filter by category
9. **Notes App** - Create, edit, delete notes with localStorage
10. **Grocery List** - Add items, mark as purchased, clear list

### API Integration Projects
11. **Weather App** - Fetch weather data from OpenWeatherMap API
12. **Random User Generator** - Display random user profiles
13. **Movie Search** - Search movies using OMDB API
14. **Joke Generator** - Fetch and display random jokes
15. **GitHub Profile Finder** - Search GitHub users and display repos

---

## Quick Reference

### Array Methods Cheat Sheet

| Method | Mutates? | Returns | Use Case |
|--------|----------|---------|----------|
| `push()` | Yes | New length | Add to end |
| `pop()` | Yes | Removed item | Remove from end |
| `unshift()` | Yes | New length | Add to beginning |
| `shift()` | Yes | Removed item | Remove from beginning |
| `splice()` | Yes | Removed items | Add/remove at index |
| `slice()` | No | New array | Extract portion |
| `concat()` | No | New array | Combine arrays |
| `map()` | No | New array | Transform each item |
| `filter()` | No | New array | Keep items that pass test |
| `reduce()` | No | Single value | Reduce to one value |
| `find()` | No | Item or undefined | Find first match |
| `findIndex()` | No | Index or -1 | Find index of first match |
| `some()` | No | Boolean | Check if any pass |
| `every()` | No | Boolean | Check if all pass |
| `includes()` | No | Boolean | Check if exists |
| `indexOf()` | No | Index or -1 | Find index |
| `forEach()` | No | undefined | Execute for each |
| `sort()` | Yes | Sorted array | Sort in place |
| `reverse()` | Yes | Reversed array | Reverse in place |

### Common Patterns

```javascript
// Check if array is empty
if (arr.length === 0) { }
if (!arr.length) { }

// Get last element
const last = arr[arr.length - 1];
const last = arr.at(-1);  // ES2022

// Remove duplicates
const unique = [...new Set(arr)];

// Sum array
const sum = arr.reduce((a, b) => a + b, 0);

// Find max/min
const max = Math.max(...arr);
const min = Math.min(...arr);

// Flatten nested array
const flat = arr.flat();           // One level
const flatDeep = arr.flat(2);      // Two levels
const flatAll = arr.flat(Infinity);

// Clone object/array
const arrCopy = [...arr];
const objCopy = { ...obj };
const deepCopy = JSON.parse(JSON.stringify(obj));

// Random number between min and max (inclusive)
const random = Math.floor(Math.random() * (max - min + 1)) + min;

// Debounce function (limit how often it runs)
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Throttle function (run at most once per interval)
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
```

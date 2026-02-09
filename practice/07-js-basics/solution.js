/*
================================================
SOLUTION: JAVASCRIPT BASICS
================================================
*/

function showOutput(id, text) {
    document.getElementById(id).textContent = text;
}

/*
------------------------------------------------
EXERCISE 1: VARIABLES & DATA TYPES
------------------------------------------------
*/
function exercise1() {
    // Different data types
    let name = "John Doe";           // String
    let age = 25;                     // Number
    let isStudent = true;             // Boolean
    let hobbies = ["coding", "music", "gaming"]; // Array

    const output = `Name: ${name}, Age: ${age}, Student: ${isStudent}, Hobbies: ${hobbies.join(', ')}`;
    showOutput('output1', output);

    // Also log to console for more details
    console.log("Exercise 1 - Data Types:");
    console.log("name:", typeof name, name);
    console.log("age:", typeof age, age);
    console.log("isStudent:", typeof isStudent, isStudent);
    console.log("hobbies:", typeof hobbies, hobbies);
}


/*
------------------------------------------------
EXERCISE 2: BASIC OPERATORS
------------------------------------------------
*/
function exercise2() {
    // Calculator functions
    function add(a, b) {
        return a + b;
    }

    function subtract(a, b) {
        return a - b;
    }

    function multiply(a, b) {
        return a * b;
    }

    function divide(a, b) {
        if (b === 0) {
            return "Cannot divide by zero!";
        }
        return a / b;
    }

    const a = 10, b = 5;
    const output = `${a} + ${b} = ${add(a, b)} | ${a} - ${b} = ${subtract(a, b)} | ${a} × ${b} = ${multiply(a, b)} | ${a} ÷ ${b} = ${divide(a, b)}`;
    showOutput('output2', output);
}


/*
------------------------------------------------
EXERCISE 3: STRING METHODS
------------------------------------------------
*/
function exercise3() {
    const str = "Hello, JavaScript World!";

    const upper = str.toUpperCase();
    const lower = str.toLowerCase();
    const words = str.split(' ');
    const hasJS = str.includes("JavaScript");
    const replaced = str.replace("World", "Developer");

    const output = `Original: ${str} | Upper: ${upper} | Lower: ${lower} | Words: [${words.join(', ')}] | Has JS: ${hasJS} | Replaced: ${replaced}`;
    showOutput('output3', output);

    console.log("Exercise 3 - String Methods:");
    console.log("Original:", str);
    console.log("Uppercase:", upper);
    console.log("Lowercase:", lower);
    console.log("Split:", words);
    console.log("Includes JS:", hasJS);
    console.log("Replace:", replaced);
}


/*
------------------------------------------------
EXERCISE 4: CONDITIONAL STATEMENTS
------------------------------------------------
*/
function exercise4() {
    function checkNumber(num) {
        if (num > 0) {
            return "positive";
        } else if (num < 0) {
            return "negative";
        } else {
            return "zero";
        }
    }

    const output = `checkNumber(5): ${checkNumber(5)} | checkNumber(-3): ${checkNumber(-3)} | checkNumber(0): ${checkNumber(0)}`;
    showOutput('output4', output);
}


/*
------------------------------------------------
EXERCISE 5: LOOPS
------------------------------------------------
*/
function exercise5() {
    // Sum 1 to 100
    let sum = 0;
    for (let i = 1; i <= 100; i++) {
        sum += i;
    }

    // Even numbers 2 to 20
    const evens = [];
    for (let i = 2; i <= 20; i += 2) {
        evens.push(i);
    }

    // Alternative using while loop
    // let j = 2;
    // while (j <= 20) {
    //     evens.push(j);
    //     j += 2;
    // }

    const output = `Sum of 1-100: ${sum} | Even numbers 2-20: ${evens.join(', ')}`;
    showOutput('output5', output);
}


/*
------------------------------------------------
EXERCISE 6: FUNCTIONS
------------------------------------------------
*/
function exercise6() {
    // Regular function
    function greet(name) {
        return `Hello, ${name}!`;
    }

    // Arrow function
    const square = (n) => n * n;

    // Closure function - returns a function
    function makeMultiplier(x) {
        return function (y) {
            return x * y;
        };
    }

    // Create specialized functions using closure
    const double = makeMultiplier(2);
    const triple = makeMultiplier(3);

    const output = `greet("Alice"): ${greet("Alice")} | square(5): ${square(5)} | double(10): ${double(10)} | triple(10): ${triple(10)}`;
    showOutput('output6', output);

    console.log("Exercise 6 - Functions:");
    console.log("Closure explanation:");
    console.log("makeMultiplier(2) creates a function that remembers x=2");
    console.log("When we call double(10), it multiplies 10 * 2 = 20");
}


/*
------------------------------------------------
EXERCISE 7: FIZZBUZZ
------------------------------------------------
*/
function exercise7() {
    let result = [];

    for (let i = 1; i <= 30; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            result.push("FizzBuzz");
        } else if (i % 3 === 0) {
            result.push("Fizz");
        } else if (i % 5 === 0) {
            result.push("Buzz");
        } else {
            result.push(i);
        }
    }

    showOutput('output7', result.join(', '));
}


console.log("=== Solution Loaded ===");

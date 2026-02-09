/*
================================================
PRACTICE 7: JAVASCRIPT BASICS
================================================

Complete each exercise by writing your code below.
Click the buttons in index.html to test your solutions.
Also check the browser console (F12) for console.log outputs.
*/

// Helper function to display output on page
function showOutput(id, text) {
    document.getElementById(id).textContent = text;
}

/*
------------------------------------------------
EXERCISE 1: VARIABLES & DATA TYPES
------------------------------------------------
Create variables for a person's profile:
- name (string)
- age (number)
- isStudent (boolean)
- hobbies (array of strings)

Then display them.
*/

function exercise1() {
    // TODO: Create your variables here
    // let name = ...
    // let age = ...
    // let isStudent = ...
    // let hobbies = ...

    // TODO: Uncomment and complete this:
    // const output = `Name: ${name}, Age: ${age}, Student: ${isStudent}, Hobbies: ${hobbies.join(', ')}`;
    // showOutput('output1', output);

    // Delete this line when you complete the exercise:
    showOutput('output1', 'Complete the TODO in script.js');
}


/*
------------------------------------------------
EXERCISE 2: BASIC OPERATORS
------------------------------------------------
Create a calculator with functions for:
- add(a, b)
- subtract(a, b)
- multiply(a, b)
- divide(a, b)

Test with numbers 10 and 5.
*/

function exercise2() {
    // TODO: Create calculator functions
    // function add(a, b) { ... }
    // function subtract(a, b) { ... }
    // function multiply(a, b) { ... }
    // function divide(a, b) { ... }

    // TODO: Test your functions
    // const a = 10, b = 5;
    // const output = `
    //   ${a} + ${b} = ${add(a, b)}
    //   ${a} - ${b} = ${subtract(a, b)}
    //   ${a} × ${b} = ${multiply(a, b)}
    //   ${a} ÷ ${b} = ${divide(a, b)}
    // `;
    // showOutput('output2', output);

    showOutput('output2', 'Complete the TODO in script.js');
}


/*
------------------------------------------------
EXERCISE 3: STRING METHODS
------------------------------------------------
Given the string "Hello, JavaScript World!"
- Convert to uppercase
- Convert to lowercase
- Split into array of words
- Check if it includes "JavaScript"
- Replace "World" with "Developer"
*/

function exercise3() {
    const str = "Hello, JavaScript World!";

    // TODO: Apply string methods
    // const upper = str...
    // const lower = str...
    // const words = str...
    // const hasJS = str...
    // const replaced = str...

    // TODO: Display results
    // const output = `
    //   Original: ${str}
    //   Uppercase: ${upper}
    //   Lowercase: ${lower}
    //   Words: ${JSON.stringify(words)}
    //   Has JavaScript: ${hasJS}
    //   Replaced: ${replaced}
    // `;
    // showOutput('output3', output);

    showOutput('output3', 'Complete the TODO in script.js');
}


/*
------------------------------------------------
EXERCISE 4: CONDITIONAL STATEMENTS
------------------------------------------------
Create a function checkNumber(num) that returns:
- "positive" if num > 0
- "negative" if num < 0
- "zero" if num === 0

Test with: 5, -3, 0
*/

function exercise4() {
    // TODO: Create the checkNumber function
    // function checkNumber(num) {
    //     if (...) {
    //         return "positive";
    //     } else if (...) {
    //         return "negative";
    //     } else {
    //         return "zero";
    //     }
    // }

    // TODO: Test your function
    // const output = `
    //   checkNumber(5): ${checkNumber(5)}
    //   checkNumber(-3): ${checkNumber(-3)}
    //   checkNumber(0): ${checkNumber(0)}
    // `;
    // showOutput('output4', output);

    showOutput('output4', 'Complete the TODO in script.js');
}


/*
------------------------------------------------
EXERCISE 5: LOOPS
------------------------------------------------
Use a loop to:
1. Sum all numbers from 1 to 100
2. Create an array of even numbers from 2 to 20
*/

function exercise5() {
    // TODO: Sum 1 to 100
    // let sum = 0;
    // for (let i = 1; i <= 100; i++) {
    //     sum += i;
    // }

    // TODO: Even numbers 2 to 20
    // const evens = [];
    // for (...) {
    //     evens.push(...);
    // }

    // const output = `
    //   Sum of 1-100: ${sum}
    //   Even numbers 2-20: ${evens.join(', ')}
    // `;
    // showOutput('output5', output);

    showOutput('output5', 'Complete the TODO in script.js');
}


/*
------------------------------------------------
EXERCISE 6: FUNCTIONS
------------------------------------------------
Create:
1. A regular function greet(name) that returns "Hello, name!"
2. An arrow function square = (n) => n * n
3. A function makeMultiplier(x) that returns a function
   that multiplies by x (closure example)
*/

function exercise6() {
    // TODO: Regular function
    // function greet(name) { ... }

    // TODO: Arrow function
    // const square = (n) => ...

    // TODO: Closure function
    // function makeMultiplier(x) {
    //     return function(y) { ... }
    // }

    // TODO: Test
    // const double = makeMultiplier(2);
    // const triple = makeMultiplier(3);
    // const output = `
    //   greet("Alice"): ${greet("Alice")}
    //   square(5): ${square(5)}
    //   double(10): ${double(10)}
    //   triple(10): ${triple(10)}
    // `;
    // showOutput('output6', output);

    showOutput('output6', 'Complete the TODO in script.js');
}


/*
------------------------------------------------
EXERCISE 7: FIZZBUZZ
------------------------------------------------
Classic programming challenge!
Print numbers 1-30 but:
- If divisible by 3: print "Fizz"
- If divisible by 5: print "Buzz"
- If divisible by both: print "FizzBuzz"
*/

function exercise7() {
    // TODO: Complete FizzBuzz
    // let result = [];
    // for (let i = 1; i <= 30; i++) {
    //     if (i % 3 === 0 && i % 5 === 0) {
    //         result.push("FizzBuzz");
    //     } else if (...) {
    //         ...
    //     } else if (...) {
    //         ...
    //     } else {
    //         ...
    //     }
    // }
    // showOutput('output7', result.join(', '));

    showOutput('output7', 'Complete the TODO in script.js');
}


/*
================================================
BONUS: Run these in the console to experiment!
================================================
*/

console.log("=== JS Basics Practice Loaded ===");
console.log("Complete the exercises in script.js!");
console.log("Tip: Use console.log() to debug your code");

/*
================================================
PRACTICE 8: DOM MANIPULATION
================================================

The DOM (Document Object Model) is how JavaScript
interacts with HTML elements on a webpage.

Complete each exercise to master DOM manipulation!
*/

/*
------------------------------------------------
EXERCISE 1: SELECTING ELEMENTS
------------------------------------------------
Ways to select elements:
- document.getElementById('id')
- document.querySelector('.class') or ('#id') or ('tag')
- document.querySelectorAll('.class') - returns NodeList
- document.getElementsByClassName('class') - returns HTMLCollection
- document.getElementsByTagName('tag') - returns HTMLCollection

TODO:
1. Select the paragraph with id "target-paragraph"
2. Change its text content to "I have been changed by JavaScript!"
3. Change its color to green
*/

document.getElementById('btn1').addEventListener('click', function () {
    // TODO: Select the paragraph
    // const paragraph = document.getElementById('target-paragraph');

    // TODO: Change the text
    // paragraph.textContent = "I have been changed by JavaScript!";

    // TODO: Change the color
    // paragraph.style.color = "green";

    console.log('Exercise 1: Complete the TODO in script.js');
});


/*
------------------------------------------------
EXERCISE 2: CHANGING STYLES
------------------------------------------------
You can change CSS properties using:
element.style.propertyName = 'value';

Note: CSS properties with dashes become camelCase:
- background-color → backgroundColor
- font-size → fontSize

TODO:
1. Select the box with id "style-box"
2. Change its background color to #667eea
3. Change text color to white
4. Add padding of 2rem
5. Add border-radius of 12px
*/

document.getElementById('btn2').addEventListener('click', function () {
    // TODO: Select the box
    // const box = document.getElementById('style-box');

    // TODO: Change styles
    // box.style.backgroundColor = '#667eea';
    // box.style.color = 'white';
    // box.style.padding = '2rem';
    // box.style.borderRadius = '12px';

    console.log('Exercise 2: Complete the TODO in script.js');
});


/*
------------------------------------------------
EXERCISE 3: WORKING WITH CLASSES
------------------------------------------------
Better than changing individual styles is using classes:
- element.classList.add('class')
- element.classList.remove('class')
- element.classList.toggle('class')
- element.classList.contains('class')

TODO: Make each button work correctly
*/

const classBox = document.getElementById('class-box');

document.getElementById('btn3-add').addEventListener('click', function () {
    // TODO: Add the 'active' class
    // classBox.classList.add('active');

    console.log('Add class: Complete the TODO');
});

document.getElementById('btn3-remove').addEventListener('click', function () {
    // TODO: Remove the 'active' class
    // classBox.classList.remove('active');

    console.log('Remove class: Complete the TODO');
});

document.getElementById('btn3-toggle').addEventListener('click', function () {
    // TODO: Toggle the 'active' class
    // classBox.classList.toggle('active');

    console.log('Toggle class: Complete the TODO');
});


/*
------------------------------------------------
EXERCISE 4: CREATING ELEMENTS
------------------------------------------------
To create and add new elements:
1. document.createElement('tagName')
2. element.textContent = 'text'
3. parent.appendChild(child) or parent.append(child)

TODO:
1. Get the input value
2. Create a new <li> element
3. Set its text to the input value
4. Add class 'new-item' to it
5. Append it to the list
6. Clear the input
*/

document.getElementById('btn4').addEventListener('click', function () {
    const input = document.getElementById('new-item-input');
    const list = document.getElementById('dynamic-list');

    // TODO: Get the input value
    // const value = input.value;

    // TODO: Check if input is not empty
    // if (value.trim() === '') return;

    // TODO: Create new li element
    // const li = document.createElement('li');

    // TODO: Set the text content
    // li.textContent = value;

    // TODO: Add the 'new-item' class
    // li.classList.add('new-item');

    // TODO: Append to list
    // list.appendChild(li);

    // TODO: Clear input
    // input.value = '';

    console.log('Exercise 4: Complete the TODO');
});


/*
------------------------------------------------
EXERCISE 5: REMOVING ELEMENTS
------------------------------------------------
To remove elements:
- element.remove()
- parent.removeChild(child)

TODO:
Add click event to each card that removes it when clicked.
Use event delegation on the container for efficiency.
*/

const cardContainer = document.getElementById('card-container');

// TODO: Add click event listener to container
// cardContainer.addEventListener('click', function(e) {
//     // Check if clicked element is a card
//     if (e.target.classList.contains('card')) {
//         // Remove the card
//         e.target.remove();
//     }
// });

console.log('Exercise 5: Complete the TODO - Cards should be clickable to remove');


/*
------------------------------------------------
EXERCISE 6: WORKING WITH ATTRIBUTES
------------------------------------------------
Get/set attributes:
- element.getAttribute('attr')
- element.setAttribute('attr', 'value')
- element.removeAttribute('attr')
- element.hasAttribute('attr')

For specific attributes:
- element.id, element.className, element.src, element.href, etc.
- element.dataset.* for data-* attributes

TODO:
1. Change the image src to a different placeholder URL
2. Add alt text describing the image
3. Change the link href to 'https://google.com'
4. Add a target="_blank" attribute to the link
*/

document.getElementById('btn6').addEventListener('click', function () {
    const image = document.getElementById('target-image');
    const link = document.getElementById('target-link');

    // TODO: Change image src
    // image.setAttribute('src', 'https://via.placeholder.com/150/667eea/ffffff?text=Changed!');
    // OR: image.src = 'https://...';

    // TODO: Change image alt
    // image.alt = 'Changed placeholder image';

    // TODO: Change link href
    // link.href = 'https://google.com';

    // TODO: Add target attribute
    // link.setAttribute('target', '_blank');

    // TODO: Update link text
    // link.textContent = 'Go to Google (new tab)';

    console.log('Exercise 6: Complete the TODO');
});


/*
------------------------------------------------
EXERCISE 7: innerHTML vs textContent
------------------------------------------------
- textContent: Gets/sets text only (safer, no HTML parsing)
- innerHTML: Gets/sets HTML (can include tags, but security risk)
- innerText: Similar to textContent but respects CSS visibility

TODO: Show the difference between innerHTML and textContent
*/

const contentBox = document.getElementById('content-box');

document.getElementById('btn7-html').addEventListener('click', function () {
    // TODO: Use innerHTML to add HTML content
    // contentBox.innerHTML = '<strong>Bold</strong> and <em>Italic</em> text!';

    console.log('innerHTML: Complete the TODO');
});

document.getElementById('btn7-text').addEventListener('click', function () {
    // TODO: Use textContent (HTML tags will show as plain text)
    // contentBox.textContent = '<strong>Bold</strong> and <em>Italic</em> text!';

    console.log('textContent: Complete the TODO');
});


/*
------------------------------------------------
EXERCISE 8: DOM NAVIGATION
------------------------------------------------
Navigate the DOM tree:
- element.parentElement - get parent
- element.children - get child elements
- element.firstElementChild / lastElementChild
- element.previousElementSibling / nextElementSibling

TODO: Complete each navigation button
*/

const startElement = document.getElementById('item-b');
const navOutput = document.getElementById('nav-output');

// Helper to highlight element
function highlightElement(el) {
    // Remove highlight from all
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('highlight');
    });
    // Add highlight to selected
    if (el) {
        el.classList.add('highlight');
    }
}

document.getElementById('btn8-parent').addEventListener('click', function () {
    // TODO: Get and display parent element
    // const parent = startElement.parentElement;
    // navOutput.textContent = `Parent: ${parent.id} (${parent.tagName})`;

    console.log('Parent: Complete the TODO');
});

document.getElementById('btn8-prev').addEventListener('click', function () {
    // TODO: Get previous sibling
    // const prev = startElement.previousElementSibling;
    // if (prev) {
    //     navOutput.textContent = `Previous Sibling: ${prev.id}`;
    //     highlightElement(prev);
    // } else {
    //     navOutput.textContent = 'No previous sibling!';
    // }

    console.log('Previous: Complete the TODO');
});

document.getElementById('btn8-next').addEventListener('click', function () {
    // TODO: Get next sibling
    // const next = startElement.nextElementSibling;
    // if (next) {
    //     navOutput.textContent = `Next Sibling: ${next.id}`;
    //     highlightElement(next);
    // } else {
    //     navOutput.textContent = 'No next sibling!';
    // }

    console.log('Next: Complete the TODO');
});

document.getElementById('btn8-children').addEventListener('click', function () {
    // TODO: Get all children of container
    // const container = document.getElementById('nav-container');
    // const children = container.children;
    // const ids = Array.from(children).map(child => child.id).join(', ');
    // navOutput.textContent = `Children: ${ids} (${children.length} total)`;

    console.log('Children: Complete the TODO');
});


console.log('=== DOM Manipulation Practice Loaded ===');
console.log('Complete the TODOs in script.js');

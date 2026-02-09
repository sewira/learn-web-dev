/*
================================================
PRACTICE 9: JAVASCRIPT EVENTS
================================================

Events are actions that happen in the browser:
- User clicks a button
- User types on keyboard
- Mouse moves over an element
- Form is submitted
- Page finishes loading
- etc.

We use event listeners to respond to these events.
*/

/*
------------------------------------------------
EXERCISE 1: CLICK EVENTS
------------------------------------------------
The most common event! Respond when user clicks.

Ways to add event listeners:
1. element.addEventListener('click', function)  ← Best way!
2. element.onclick = function                   ← Older way
3. <button onclick="function()">                ← Avoid this

TODO:
1. Add click listener to increment button (+1)
2. Add click listener to decrement button (-1)
3. Add click listener to reset button (set to 0)
*/

let count = 0;
const counterDisplay = document.getElementById('counter');

// TODO: Add event listener to increment button
// document.getElementById('increment-btn').addEventListener('click', function() {
//     count++;
//     counterDisplay.textContent = count;
// });

// TODO: Add event listener to decrement button
// document.getElementById('decrement-btn').addEventListener('click', function() {
//     count--;
//     counterDisplay.textContent = count;
// });

// TODO: Add event listener to reset button
// document.getElementById('reset-btn').addEventListener('click', function() {
//     count = 0;
//     counterDisplay.textContent = count;
// });

console.log('Exercise 1: Complete the click event listeners');


/*
------------------------------------------------
EXERCISE 2: MOUSE EVENTS
------------------------------------------------
Mouse events:
- mouseenter: Mouse enters element
- mouseleave: Mouse leaves element
- mousemove: Mouse moves inside element
- mousedown/mouseup: Mouse button pressed/released
- dblclick: Double click

TODO:
1. Change background on mouseenter
2. Reset background on mouseleave
3. Display mouse coordinates on mousemove
*/

const mouseArea = document.getElementById('mouse-area');
const mousePosition = document.getElementById('mouse-position');
const mouseStatus = document.getElementById('mouse-status');

// TODO: mouseenter event
// mouseArea.addEventListener('mouseenter', function() {
//     mouseArea.classList.add('active');
//     mouseStatus.textContent = 'Mouse is INSIDE the box';
// });

// TODO: mouseleave event
// mouseArea.addEventListener('mouseleave', function() {
//     mouseArea.classList.remove('active');
//     mouseStatus.textContent = 'Mouse is OUTSIDE the box';
// });

// TODO: mousemove event - display coordinates
// mouseArea.addEventListener('mousemove', function(e) {
//     // e.offsetX and e.offsetY give position relative to element
//     mousePosition.textContent = `x: ${e.offsetX}, y: ${e.offsetY}`;
// });

console.log('Exercise 2: Complete the mouse event listeners');


/*
------------------------------------------------
EXERCISE 3: KEYBOARD EVENTS
------------------------------------------------
Keyboard events:
- keydown: Key is pressed
- keyup: Key is released
- keypress: Key is pressed (deprecated, use keydown)

The event object contains:
- e.key: The key value ("a", "Enter", "Escape")
- e.code: Physical key code ("KeyA", "Enter", "Escape")
- e.altKey, e.ctrlKey, e.shiftKey: Modifier keys

TODO:
1. Listen for keydown on input
2. Display the key pressed
3. Update live preview with input value
*/

const keyboardInput = document.getElementById('keyboard-input');
const keyPressed = document.getElementById('key-pressed');
const keyCode = document.getElementById('key-code');
const eventType = document.getElementById('event-type');
const livePreview = document.getElementById('live-preview');

// TODO: keydown event
// keyboardInput.addEventListener('keydown', function(e) {
//     keyPressed.textContent = e.key;
//     keyCode.textContent = e.code;
//     eventType.textContent = 'keydown';
// });

// TODO: input event for live preview (fires on every input change)
// keyboardInput.addEventListener('input', function(e) {
//     livePreview.textContent = e.target.value;
// });

console.log('Exercise 3: Complete the keyboard event listeners');


/*
------------------------------------------------
EXERCISE 4: FORM EVENTS
------------------------------------------------
Form events:
- submit: Form is submitted
- change: Input value changed (after losing focus)
- input: Input value is changing (real-time)
- focus: Element gains focus
- blur: Element loses focus

TODO:
1. Validate username (min 3 characters)
2. Validate email (must contain @)
3. Validate password (min 6 characters)
4. Handle form submit (prevent default, show result)
*/

const signupForm = document.getElementById('signup-form');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const formResult = document.getElementById('form-result');

// TODO: Username validation on blur
// usernameInput.addEventListener('blur', function(e) {
//     const msg = document.getElementById('username-msg');
//     if (e.target.value.length < 3) {
//         e.target.classList.add('invalid');
//         e.target.classList.remove('valid');
//         msg.textContent = 'Username must be at least 3 characters';
//         msg.className = 'validation-msg error';
//     } else {
//         e.target.classList.add('valid');
//         e.target.classList.remove('invalid');
//         msg.textContent = 'Username looks good!';
//         msg.className = 'validation-msg success';
//     }
// });

// TODO: Email validation on blur
// emailInput.addEventListener('blur', function(e) {
//     const msg = document.getElementById('email-msg');
//     if (!e.target.value.includes('@')) {
//         e.target.classList.add('invalid');
//         e.target.classList.remove('valid');
//         msg.textContent = 'Please enter a valid email';
//         msg.className = 'validation-msg error';
//     } else {
//         e.target.classList.add('valid');
//         e.target.classList.remove('invalid');
//         msg.textContent = 'Email looks good!';
//         msg.className = 'validation-msg success';
//     }
// });

// TODO: Password validation on blur
// passwordInput.addEventListener('blur', function(e) {
//     const msg = document.getElementById('password-msg');
//     if (e.target.value.length < 6) {
//         e.target.classList.add('invalid');
//         e.target.classList.remove('valid');
//         msg.textContent = 'Password must be at least 6 characters';
//         msg.className = 'validation-msg error';
//     } else {
//         e.target.classList.add('valid');
//         e.target.classList.remove('invalid');
//         msg.textContent = 'Password is strong!';
//         msg.className = 'validation-msg success';
//     }
// });

// TODO: Form submit
// signupForm.addEventListener('submit', function(e) {
//     e.preventDefault(); // Stop form from actually submitting
//
//     // Get values
//     const username = usernameInput.value;
//     const email = emailInput.value;
//     const password = passwordInput.value;
//
//     // Show result
//     formResult.style.display = 'block';
//     formResult.innerHTML = `
//         <p>Form submitted successfully!</p>
//         <p>Username: ${username}</p>
//         <p>Email: ${email}</p>
//         <p>Password: ${'*'.repeat(password.length)}</p>
//     `;
// });

console.log('Exercise 4: Complete the form event listeners');


/*
------------------------------------------------
EXERCISE 5: THE EVENT OBJECT
------------------------------------------------
Every event handler receives an event object with useful info:
- e.target: The element that triggered the event
- e.type: The type of event
- e.timeStamp: When the event occurred
- e.clientX/clientY: Mouse position relative to viewport
- e.pageX/pageY: Mouse position relative to document

TODO: Display various event object properties
*/

const eventInfoBtn = document.getElementById('event-info-btn');
const eventInfo = document.getElementById('event-info');

// TODO: Show event object properties
// eventInfoBtn.addEventListener('click', function(e) {
//     eventInfo.innerHTML = `
//         <p><strong>Event Type:</strong> ${e.type}</p>
//         <p><strong>Target Element:</strong> ${e.target.tagName}#${e.target.id}</p>
//         <p><strong>Timestamp:</strong> ${e.timeStamp.toFixed(0)}ms</p>
//         <p><strong>Click Position (client):</strong> x: ${e.clientX}, y: ${e.clientY}</p>
//         <p><strong>Click Position (page):</strong> x: ${e.pageX}, y: ${e.pageY}</p>
//         <p><strong>Button pressed:</strong> ${e.button} (0=left, 1=middle, 2=right)</p>
//     `;
// });

console.log('Exercise 5: Complete the event object exercise');


/*
------------------------------------------------
EXERCISE 6: EVENT DELEGATION
------------------------------------------------
Instead of adding event listeners to every child element,
add ONE listener to the parent and check which child was clicked.

Benefits:
- Less memory usage
- Works with dynamically added elements
- Cleaner code

TODO: Add ONE event listener to color-palette container
*/

const colorPalette = document.getElementById('color-palette');
const colorDisplay = document.getElementById('color-display');

// TODO: Use event delegation
// colorPalette.addEventListener('click', function(e) {
//     // Check if clicked element is a color button
//     if (e.target.classList.contains('color-btn')) {
//         // Get color from data attribute
//         const color = e.target.dataset.color;
//
//         // Update display
//         colorDisplay.style.backgroundColor = color;
//         colorDisplay.textContent = `Color: ${color}`;
//     }
// });

console.log('Exercise 6: Complete the event delegation exercise');


/*
------------------------------------------------
EXERCISE 7: EVENT PROPAGATION
------------------------------------------------
Events propagate in phases:
1. Capturing: Event travels DOWN from window to target
2. Target: Event reaches the target element
3. Bubbling: Event travels UP from target to window

By default, listeners fire during BUBBLING phase.
Use e.stopPropagation() to stop the event from bubbling.

TODO:
1. Add click listeners to outer, middle, inner boxes
2. Log which element was clicked
3. Implement toggle for stopPropagation
*/

const outer = document.getElementById('outer');
const middle = document.getElementById('middle');
const inner = document.getElementById('inner');
const propagationLog = document.getElementById('propagation-log');
const propagationStatus = document.getElementById('propagation-status');
const togglePropagation = document.getElementById('toggle-propagation');

let stopProp = false;

// TODO: Toggle stopPropagation
// togglePropagation.addEventListener('click', function() {
//     stopProp = !stopProp;
//     propagationStatus.textContent = stopProp
//         ? 'Propagation: STOPPED (only target fires)'
//         : 'Propagation: Normal (bubbling)';
// });

// TODO: Add listeners that log the event path
// function handleClick(e) {
//     propagationLog.innerHTML += `<p>Clicked: ${this.id}</p>`;
//
//     if (stopProp) {
//         e.stopPropagation();
//     }
// }

// outer.addEventListener('click', handleClick);
// middle.addEventListener('click', handleClick);
// inner.addEventListener('click', function(e) {
//     propagationLog.innerHTML = ''; // Clear log
//     handleClick.call(this, e);
// });

console.log('Exercise 7: Complete the event propagation exercise');


/*
------------------------------------------------
EXERCISE 8: PREVENT DEFAULT
------------------------------------------------
e.preventDefault() stops the browser's default action:
- Links don't navigate
- Forms don't submit
- Checkboxes don't toggle

TODO:
1. Prevent the link from navigating
2. Prevent the form from submitting
*/

const blockedLink = document.getElementById('blocked-link');
const noSubmitForm = document.getElementById('no-submit-form');

// TODO: Prevent link navigation
// blockedLink.addEventListener('click', function(e) {
//     e.preventDefault();
//     alert('Link click prevented! You stayed on the page.');
// });

// TODO: Prevent form submission
// noSubmitForm.addEventListener('submit', function(e) {
//     e.preventDefault();
//     alert('Form submission prevented!');
// });

console.log('Exercise 8: Complete the prevent default exercise');


console.log('=== Events Practice Loaded ===');
console.log('Complete the TODOs in script.js');

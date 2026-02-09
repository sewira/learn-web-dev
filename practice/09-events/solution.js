/*
================================================
SOLUTION: JAVASCRIPT EVENTS
================================================
*/

/*
EXERCISE 1: CLICK EVENTS
*/
let count = 0;
const counterDisplay = document.getElementById('counter');

document.getElementById('increment-btn').addEventListener('click', function () {
    count++;
    counterDisplay.textContent = count;
    counterDisplay.style.color = count > 0 ? '#22c55e' : count < 0 ? '#ef4444' : '#f97316';
});

document.getElementById('decrement-btn').addEventListener('click', function () {
    count--;
    counterDisplay.textContent = count;
    counterDisplay.style.color = count > 0 ? '#22c55e' : count < 0 ? '#ef4444' : '#f97316';
});

document.getElementById('reset-btn').addEventListener('click', function () {
    count = 0;
    counterDisplay.textContent = count;
    counterDisplay.style.color = '#f97316';
});


/*
EXERCISE 2: MOUSE EVENTS
*/
const mouseArea = document.getElementById('mouse-area');
const mousePosition = document.getElementById('mouse-position');
const mouseStatus = document.getElementById('mouse-status');

mouseArea.addEventListener('mouseenter', function () {
    mouseArea.classList.add('active');
    mouseStatus.textContent = 'Mouse is INSIDE the box';
    mouseStatus.style.color = '#22c55e';
});

mouseArea.addEventListener('mouseleave', function () {
    mouseArea.classList.remove('active');
    mouseStatus.textContent = 'Mouse is OUTSIDE the box';
    mouseStatus.style.color = '#e2e8f0';
});

mouseArea.addEventListener('mousemove', function (e) {
    mousePosition.textContent = `x: ${e.offsetX}, y: ${e.offsetY}`;
});


/*
EXERCISE 3: KEYBOARD EVENTS
*/
const keyboardInput = document.getElementById('keyboard-input');
const keyPressed = document.getElementById('key-pressed');
const keyCode = document.getElementById('key-code');
const eventType = document.getElementById('event-type');
const livePreview = document.getElementById('live-preview');

keyboardInput.addEventListener('keydown', function (e) {
    keyPressed.textContent = e.key;
    keyCode.textContent = e.code;
    eventType.textContent = 'keydown';
});

keyboardInput.addEventListener('keyup', function (e) {
    eventType.textContent = 'keyup';
});

keyboardInput.addEventListener('input', function (e) {
    livePreview.textContent = e.target.value || '(empty)';
});


/*
EXERCISE 4: FORM EVENTS
*/
const signupForm = document.getElementById('signup-form');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const formResult = document.getElementById('form-result');

function validateField(input, condition, successMsg, errorMsg) {
    const msgElement = document.getElementById(`${input.id}-msg`);

    if (condition) {
        input.classList.add('valid');
        input.classList.remove('invalid');
        msgElement.textContent = successMsg;
        msgElement.className = 'validation-msg success';
        return true;
    } else {
        input.classList.add('invalid');
        input.classList.remove('valid');
        msgElement.textContent = errorMsg;
        msgElement.className = 'validation-msg error';
        return false;
    }
}

usernameInput.addEventListener('blur', function (e) {
    validateField(
        e.target,
        e.target.value.length >= 3,
        'Username looks good!',
        'Username must be at least 3 characters'
    );
});

emailInput.addEventListener('blur', function (e) {
    validateField(
        e.target,
        e.target.value.includes('@') && e.target.value.includes('.'),
        'Email looks good!',
        'Please enter a valid email'
    );
});

passwordInput.addEventListener('blur', function (e) {
    validateField(
        e.target,
        e.target.value.length >= 6,
        'Password is strong!',
        'Password must be at least 6 characters'
    );
});

signupForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const isValidUsername = validateField(
        usernameInput,
        usernameInput.value.length >= 3,
        'Username looks good!',
        'Username must be at least 3 characters'
    );

    const isValidEmail = validateField(
        emailInput,
        emailInput.value.includes('@'),
        'Email looks good!',
        'Please enter a valid email'
    );

    const isValidPassword = validateField(
        passwordInput,
        passwordInput.value.length >= 6,
        'Password is strong!',
        'Password must be at least 6 characters'
    );

    if (isValidUsername && isValidEmail && isValidPassword) {
        formResult.style.display = 'block';
        formResult.style.borderColor = '#22c55e';
        formResult.innerHTML = `
            <p style="color: #22c55e; font-weight: bold;">Form submitted successfully!</p>
            <p>Username: ${usernameInput.value}</p>
            <p>Email: ${emailInput.value}</p>
            <p>Password: ${'*'.repeat(passwordInput.value.length)}</p>
        `;
    } else {
        formResult.style.display = 'block';
        formResult.style.borderColor = '#ef4444';
        formResult.innerHTML = '<p style="color: #ef4444;">Please fix the errors above.</p>';
    }
});


/*
EXERCISE 5: THE EVENT OBJECT
*/
const eventInfoBtn = document.getElementById('event-info-btn');
const eventInfo = document.getElementById('event-info');

eventInfoBtn.addEventListener('click', function (e) {
    eventInfo.innerHTML = `
        <p><strong>Event Type:</strong> ${e.type}</p>
        <p><strong>Target Element:</strong> ${e.target.tagName}#${e.target.id}</p>
        <p><strong>Timestamp:</strong> ${e.timeStamp.toFixed(0)}ms</p>
        <p><strong>Click Position (client):</strong> x: ${e.clientX}, y: ${e.clientY}</p>
        <p><strong>Click Position (page):</strong> x: ${e.pageX}, y: ${e.pageY}</p>
        <p><strong>Button pressed:</strong> ${e.button} (0=left, 1=middle, 2=right)</p>
        <p><strong>Ctrl key:</strong> ${e.ctrlKey}</p>
        <p><strong>Shift key:</strong> ${e.shiftKey}</p>
    `;
});


/*
EXERCISE 6: EVENT DELEGATION
*/
const colorPalette = document.getElementById('color-palette');
const colorDisplay = document.getElementById('color-display');

colorPalette.addEventListener('click', function (e) {
    if (e.target.classList.contains('color-btn')) {
        const color = e.target.dataset.color;
        colorDisplay.style.backgroundColor = color;
        colorDisplay.style.color = 'white';
        colorDisplay.textContent = `Color: ${color}`;

        // Visual feedback
        document.querySelectorAll('.color-btn').forEach(btn => {
            btn.style.transform = 'scale(1)';
        });
        e.target.style.transform = 'scale(1.1)';
    }
});


/*
EXERCISE 7: EVENT PROPAGATION
*/
const outer = document.getElementById('outer');
const middle = document.getElementById('middle');
const inner = document.getElementById('inner');
const propagationLog = document.getElementById('propagation-log');
const propagationStatus = document.getElementById('propagation-status');
const togglePropagation = document.getElementById('toggle-propagation');

let stopProp = false;

togglePropagation.addEventListener('click', function () {
    stopProp = !stopProp;
    propagationStatus.textContent = stopProp
        ? 'Propagation: STOPPED (only target fires)'
        : 'Propagation: Normal (bubbling up)';
    propagationStatus.style.color = stopProp ? '#ef4444' : '#e2e8f0';
});

function handleClick(e) {
    propagationLog.innerHTML += `<p>→ Event on: ${this.id.toUpperCase()}</p>`;

    if (stopProp) {
        e.stopPropagation();
    }
}

outer.addEventListener('click', handleClick);
middle.addEventListener('click', handleClick);
inner.addEventListener('click', function (e) {
    propagationLog.innerHTML = '<p style="color: #f97316;">Event started bubbling from:</p>';
    handleClick.call(this, e);
});


/*
EXERCISE 8: PREVENT DEFAULT
*/
const blockedLink = document.getElementById('blocked-link');
const noSubmitForm = document.getElementById('no-submit-form');

blockedLink.addEventListener('click', function (e) {
    e.preventDefault();
    blockedLink.style.backgroundColor = '#22c55e';
    blockedLink.textContent = 'Click blocked! You stayed on the page.';

    setTimeout(() => {
        blockedLink.style.backgroundColor = '#334155';
        blockedLink.textContent = 'Blocked Link (won\'t navigate)';
    }, 2000);
});

noSubmitForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const input = noSubmitForm.querySelector('input');
    input.value = 'Form submission blocked!';
    input.style.borderColor = '#22c55e';

    setTimeout(() => {
        input.value = '';
        input.style.borderColor = '#334155';
    }, 2000);
});


console.log('=== Solution Loaded ===');

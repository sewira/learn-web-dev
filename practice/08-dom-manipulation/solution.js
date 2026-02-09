/*
================================================
SOLUTION: DOM MANIPULATION
================================================
*/

/*
EXERCISE 1: SELECTING ELEMENTS
*/
document.getElementById('btn1').addEventListener('click', function () {
    const paragraph = document.getElementById('target-paragraph');
    paragraph.textContent = "I have been changed by JavaScript!";
    paragraph.style.color = "green";
    paragraph.style.fontWeight = "bold";
});


/*
EXERCISE 2: CHANGING STYLES
*/
document.getElementById('btn2').addEventListener('click', function () {
    const box = document.getElementById('style-box');
    box.style.backgroundColor = '#667eea';
    box.style.color = 'white';
    box.style.padding = '2rem';
    box.style.borderRadius = '12px';
    box.style.fontWeight = 'bold';
    box.style.transform = 'scale(1.1)';
});


/*
EXERCISE 3: WORKING WITH CLASSES
*/
const classBox = document.getElementById('class-box');

document.getElementById('btn3-add').addEventListener('click', function () {
    classBox.classList.add('active');
    console.log('Class added:', classBox.className);
});

document.getElementById('btn3-remove').addEventListener('click', function () {
    classBox.classList.remove('active');
    console.log('Class removed:', classBox.className);
});

document.getElementById('btn3-toggle').addEventListener('click', function () {
    classBox.classList.toggle('active');
    console.log('Class toggled:', classBox.className);
    console.log('Has active class:', classBox.classList.contains('active'));
});


/*
EXERCISE 4: CREATING ELEMENTS
*/
document.getElementById('btn4').addEventListener('click', function () {
    const input = document.getElementById('new-item-input');
    const list = document.getElementById('dynamic-list');
    const value = input.value;

    if (value.trim() === '') {
        alert('Please enter an item!');
        return;
    }

    // Create new element
    const li = document.createElement('li');
    li.textContent = value;
    li.classList.add('new-item');

    // Add to list
    list.appendChild(li);

    // Clear input
    input.value = '';
    input.focus();
});

// Bonus: Allow pressing Enter to add item
document.getElementById('new-item-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        document.getElementById('btn4').click();
    }
});


/*
EXERCISE 5: REMOVING ELEMENTS (Event Delegation)
*/
const cardContainer = document.getElementById('card-container');

cardContainer.addEventListener('click', function (e) {
    if (e.target.classList.contains('card')) {
        // Add animation before removing
        e.target.style.transform = 'scale(0)';
        e.target.style.opacity = '0';

        // Remove after animation
        setTimeout(() => {
            e.target.remove();

            // Check if container is empty
            if (cardContainer.children.length === 0) {
                cardContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #64748b;">All cards removed! Refresh to reset.</p>';
            }
        }, 300);
    }
});


/*
EXERCISE 6: WORKING WITH ATTRIBUTES
*/
document.getElementById('btn6').addEventListener('click', function () {
    const image = document.getElementById('target-image');
    const link = document.getElementById('target-link');

    // Change image attributes
    image.src = 'https://via.placeholder.com/150/667eea/ffffff?text=Changed!';
    image.alt = 'Changed placeholder image with purple background';
    image.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)';

    // Change link attributes
    link.href = 'https://google.com';
    link.setAttribute('target', '_blank');
    link.textContent = 'Go to Google (opens in new tab)';

    // Show what changed
    console.log('Image src:', image.getAttribute('src'));
    console.log('Image alt:', image.alt);
    console.log('Link href:', link.href);
    console.log('Link target:', link.getAttribute('target'));
});


/*
EXERCISE 7: innerHTML vs textContent
*/
const contentBox = document.getElementById('content-box');

document.getElementById('btn7-html').addEventListener('click', function () {
    // innerHTML parses and renders HTML tags
    contentBox.innerHTML = '<strong>Bold</strong> and <em>Italic</em> text! <span style="color: #667eea;">Styled span!</span>';
});

document.getElementById('btn7-text').addEventListener('click', function () {
    // textContent treats everything as plain text
    contentBox.textContent = '<strong>Bold</strong> and <em>Italic</em> text! <span style="color: #667eea;">Styled span!</span>';
});


/*
EXERCISE 8: DOM NAVIGATION
*/
const startElement = document.getElementById('item-b');
const navOutput = document.getElementById('nav-output');

function highlightElement(el) {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('highlight');
    });
    if (el) {
        el.classList.add('highlight');
    }
}

document.getElementById('btn8-parent').addEventListener('click', function () {
    const parent = startElement.parentElement;
    navOutput.textContent = `Parent: ${parent.id} (${parent.tagName})`;
    highlightElement(null); // No highlight for parent
});

document.getElementById('btn8-prev').addEventListener('click', function () {
    const prev = startElement.previousElementSibling;
    if (prev) {
        navOutput.textContent = `Previous Sibling: ${prev.id} - "${prev.textContent}"`;
        highlightElement(prev);
    } else {
        navOutput.textContent = 'No previous sibling!';
    }
});

document.getElementById('btn8-next').addEventListener('click', function () {
    const next = startElement.nextElementSibling;
    if (next) {
        navOutput.textContent = `Next Sibling: ${next.id} - "${next.textContent}"`;
        highlightElement(next);
    } else {
        navOutput.textContent = 'No next sibling!';
    }
});

document.getElementById('btn8-children').addEventListener('click', function () {
    const container = document.getElementById('nav-container');
    const children = container.children;
    const ids = Array.from(children).map(child => child.id).join(', ');
    navOutput.textContent = `Children of ${container.id}: [${ids}] (${children.length} total)`;

    // Highlight all children briefly
    Array.from(children).forEach((child, index) => {
        setTimeout(() => {
            highlightElement(child);
        }, index * 300);
    });
});


console.log('=== Solution Loaded ===');

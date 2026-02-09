# Week 1: HTML & CSS Fundamentals

## Part 1: HTML - Building the Structure

HTML (HyperText Markup Language) is the **skeleton** of every webpage. It defines what content exists and how it's organized - like the frame of a house before paint and decoration.

---

### Document Structure

Every HTML document follows this basic structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Page description for SEO">
    <title>Page Title</title>
</head>
<body>
    <!-- Your content goes here -->
</body>
</html>
```

**What each part does:**
- `<!DOCTYPE html>` - Tells the browser "this is HTML5" (always put this first)
- `<html lang="en">` - The root container for everything, `lang` helps screen readers pronounce words correctly
- `<head>` - Contains metadata (information ABOUT the page) - not visible on the page itself
- `<body>` - Contains ALL visible content that users see and interact with

**Think of it like:**
- `<html>` = The entire property
- `<head>` = The blueprint/paperwork (not visible, but essential)
- `<body>` = The actual house people see

---

### Semantic Elements

Semantic elements describe their meaning to both browser and developer. Instead of using generic `<div>` for everything, semantic elements tell the browser WHAT the content is.

```html
<header>
    <nav>
        <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
        </ul>
    </nav>
</header>

<main>
    <section id="home">
        <article>
            <h1>Main Heading</h1>
            <p>Article content...</p>
        </article>
    </section>

    <aside>
        <p>Sidebar content</p>
    </aside>
</main>

<footer>
    <p>&copy; 2024 Your Name</p>
</footer>
```

**When to use each:**
- `<header>` - Introductory content, usually contains logo and navigation
- `<nav>` - Navigation links (menus)
- `<main>` - The main content of the page (only ONE per page)
- `<section>` - A thematic grouping of content (like chapters in a book)
- `<article>` - Self-contained content that could stand alone (blog post, news article)
- `<aside>` - Sidebar content, related but not essential
- `<footer>` - Footer information (copyright, links, contact info)

**Why semantic elements matter:**

```html
<!-- BAD - browser and screen readers can't understand this -->
<div class="navigation">...</div>

<!-- GOOD - browser KNOWS this is navigation -->
<nav>...</nav>
```

Benefits:
- Screen readers can navigate properly (accessibility)
- Search engines understand your content better (SEO)
- Code is easier to read and maintain

---

### Text Elements

```html
<!-- Headings (h1-h6) - like chapters and subchapters -->
<h1>Main Title (only ONE per page)</h1>
<h2>Section Title</h2>
<h3>Subsection Title</h3>
<h4>Sub-subsection</h4>
<h5>Smaller heading</h5>
<h6>Smallest heading</h6>

<!-- Paragraphs and inline text formatting -->
<p>This is a paragraph with <strong>bold text</strong> and <em>italic text</em>.</p>

<!-- Div = generic block container (starts new line) -->
<!-- Span = generic inline container (stays in line) -->
<div class="container">
    <span class="highlight">Highlighted text</span> stays inline with other text.
</div>
```

**Heading hierarchy matters:**
- Use `<h1>` for the main page title (only once)
- Use `<h2>` for major sections
- Use `<h3>` for subsections within `<h2>`
- Don't skip levels (don't go from `<h1>` to `<h4>`)

---

### Links and Navigation

Links (`<a>` tags) are how users **navigate** between pages or sections. They create clickable text or images.

```html
<!-- Basic link structure -->
<a href="destination">Clickable Text</a>
```

- `href` = "hypertext reference" - WHERE the link goes
- Text between tags = WHAT users click on

**Types of Links:**

```html
<!-- 1. External link - goes to another website -->
<a href="https://google.com">Go to Google</a>

<!-- 2. Internal link - goes to another page on YOUR site -->
<a href="/about.html">About Us</a>
<a href="/products/shoes.html">View Shoes</a>

<!-- 3. Anchor link - jumps to section on SAME page -->
<a href="#contact">Jump to Contact</a>
<!-- Somewhere below: -->
<section id="contact">Contact Us</section>
<!-- The #contact matches id="contact" -->

<!-- 4. Open in new tab -->
<a href="https://google.com" target="_blank" rel="noopener noreferrer">Opens New Tab</a>

<!-- 5. Email link - opens email app -->
<a href="mailto:hello@example.com">Email Us</a>

<!-- 6. Phone link - opens phone dialer on mobile -->
<a href="tel:+1234567890">Call Us</a>
```

**Real Example - Navigation Menu:**
```html
<nav>
    <a href="/">Home</a>
    <a href="/products">Products</a>
    <a href="/about">About</a>
    <a href="#footer">Contact</a>
</nav>
```

---

### Images

Images display pictures, photos, and icons on your page.

```html
<!-- Basic image -->
<img src="photo.jpg" alt="A cat sleeping on a couch">
```

- `src` = source - WHERE the image file is located
- `alt` = alternative text - DESCRIBES the image

```html
<!-- Image from your folder -->
<img src="images/logo.png" alt="Company Logo">

<!-- Image from internet -->
<img src="https://example.com/photo.jpg" alt="Description">

<!-- With specific dimensions -->
<img src="photo.jpg" alt="Cat" width="300" height="200">

<!-- Figure with caption -->
<figure>
    <img src="chart.png" alt="Sales chart showing Q4 growth">
    <figcaption>Q4 Sales Performance</figcaption>
</figure>
```

**Why `alt` is important:**
1. Screen readers read it aloud for blind users
2. Shows as text if image fails to load
3. Helps Google understand and index your images
4. **Always include it** - never leave `alt` empty

---

### Lists

**Unordered List (`<ul>`)** - Bullet points, order doesn't matter
```html
<ul>
    <li>Apples</li>
    <li>Bananas</li>
    <li>Oranges</li>
</ul>
```
Result:
- Apples
- Bananas
- Oranges

**Ordered List (`<ol>`)** - Numbered, order matters
```html
<ol>
    <li>Wake up</li>
    <li>Brush teeth</li>
    <li>Eat breakfast</li>
</ol>
```
Result:
1. Wake up
2. Brush teeth
3. Eat breakfast

**Nested Lists:**
```html
<ul>
    <li>Frontend
        <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
        </ul>
    </li>
    <li>Backend
        <ul>
            <li>Node.js</li>
            <li>Python</li>
        </ul>
    </li>
</ul>
```

---

### Tables

Tables display data in rows and columns - use for actual tabular data, NOT for page layout.

```html
<table>
    <thead>
        <tr>
            <th>Name</th>
            <th>Age</th>
            <th>City</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>John</td>
            <td>25</td>
            <td>Jakarta</td>
        </tr>
        <tr>
            <td>Sarah</td>
            <td>30</td>
            <td>Bandung</td>
        </tr>
    </tbody>
</table>
```

**Result:**
| Name  | Age | City    |
|-------|-----|---------|
| John  | 25  | Jakarta |
| Sarah | 30  | Bandung |

**Table elements:**
- `<table>` - The table container
- `<thead>` - Table header section (column titles)
- `<tbody>` - Table body section (data rows)
- `<tr>` - Table row
- `<th>` - Table header cell (bold, centered by default)
- `<td>` - Table data cell

---

### Forms

Forms collect user input - login forms, registration, contact forms, search boxes, etc.

```html
<form action="/submit" method="POST">

    <!-- Text input -->
    <label for="name">Name:</label>
    <input type="text" id="name" name="name" placeholder="Enter your name" required>

    <!-- Email input (validates email format) -->
    <label for="email">Email:</label>
    <input type="email" id="email" name="email" required>

    <!-- Password (hides characters) -->
    <label for="password">Password:</label>
    <input type="password" id="password" name="password" minlength="8">

    <!-- Number input -->
    <label for="age">Age:</label>
    <input type="number" id="age" name="age" min="0" max="120">

    <!-- Dropdown select -->
    <label for="country">Country:</label>
    <select id="country" name="country">
        <option value="">Select a country</option>
        <option value="id">Indonesia</option>
        <option value="my">Malaysia</option>
        <option value="sg">Singapore</option>
    </select>

    <!-- Multi-line text -->
    <label for="message">Message:</label>
    <textarea id="message" name="message" rows="4" cols="50"></textarea>

    <!-- Radio buttons (pick ONE) -->
    <fieldset>
        <legend>Gender:</legend>
        <input type="radio" id="male" name="gender" value="male">
        <label for="male">Male</label>
        <input type="radio" id="female" name="gender" value="female">
        <label for="female">Female</label>
    </fieldset>

    <!-- Checkbox (pick multiple or toggle) -->
    <input type="checkbox" id="subscribe" name="subscribe" value="yes">
    <label for="subscribe">Subscribe to newsletter</label>

    <!-- Submit button -->
    <button type="submit">Submit</button>

</form>
```

**Important form attributes:**
- `action` - Where to send the data (URL)
- `method` - How to send (GET or POST)
- `name` - Identifies the data when sent to server (REQUIRED for submission)
- `id` - Connects with `<label>` - clicking label focuses the input
- `required` - Must fill before submitting
- `placeholder` - Hint text shown inside empty input

**Common input types:**
- `text` - Regular text
- `email` - Email (validates format)
- `password` - Hidden characters
- `number` - Numbers only
- `tel` - Phone number
- `date` - Date picker
- `checkbox` - Check/uncheck
- `radio` - Pick one from group
- `file` - Upload files
- `submit` - Submit button

---

## Part 2: CSS - Styling the Page

CSS (Cascading Style Sheets) is the **skin and decoration** of your webpage. It controls how HTML elements look - colors, sizes, spacing, layout. HTML = structure, CSS = appearance.

---

### Linking CSS to HTML

```html
<!-- Method 1: External stylesheet (RECOMMENDED) -->
<head>
    <link rel="stylesheet" href="styles.css">
</head>

<!-- Method 2: Internal styles (in head) -->
<head>
    <style>
        body { margin: 0; }
    </style>
</head>

<!-- Method 3: Inline styles (avoid when possible) -->
<p style="color: red;">Red text</p>
```

**Always prefer external stylesheets** - keeps HTML clean and CSS reusable.

---

### Selectors

Selectors tell CSS **WHICH elements to style**. They're how you "point" to HTML elements.

```css
/* Basic structure */
selector {
    property: value;
}

/* Think of it as: */
"WHO to style" {
    "WHAT to change": "HOW to change it";
}
```

**1. Element Selector** - Selects ALL elements of that type
```css
p {
    color: blue;
}
/* ALL <p> tags become blue */
```

**2. Class Selector (.)** - Selects elements with that class
```html
<p class="warning">This is a warning</p>
<p>This is normal</p>
```
```css
.warning {
    color: red;
}
/* Only elements with class="warning" become red */
```

**3. ID Selector (#)** - Selects ONE specific element
```html
<h1 id="main-title">Welcome</h1>
```
```css
#main-title {
    font-size: 48px;
}
/* Only this specific element is affected */
```

**Class vs ID:**
| Class (`.`) | ID (`#`) |
|-------------|----------|
| Reusable - many elements can share | Unique - only ONE element should have it |
| `.button`, `.card`, `.warning` | `#header`, `#main-content`, `#footer` |
| Use for styling | Use for unique sections or JavaScript |

```html
<!-- Classes - reusable -->
<button class="btn">Save</button>
<button class="btn">Cancel</button>
<button class="btn">Delete</button>

<!-- ID - unique -->
<div id="shopping-cart">...</div>
```

**Combining Selectors:**

```css
/* Descendant - element INSIDE another */
nav a {
    color: white;
}
/* Only <a> tags INSIDE <nav> */

/* Direct child - immediate children only */
ul > li {
    margin: 5px;
}

/* Multiple classes - element with BOTH classes */
.btn.danger {
    background: red;
}
/* Elements with class="btn danger" */

/* Group - same style for multiple selectors */
h1, h2, h3 {
    font-family: Arial;
}
```

**Attribute Selectors:**
```css
/* Input with type="text" */
input[type="text"] {
    border: 1px solid gray;
}

/* Links starting with https */
a[href^="https"] {
    color: green;
}
```

**Pseudo-classes** - Select elements in a specific STATE:
```css
/* When mouse hovers over */
a:hover {
    color: red;
    text-decoration: underline;
}

/* When input is focused (clicked into) */
input:focus {
    border: 2px solid blue;
    outline: none;
}

/* When button is being clicked */
button:active {
    transform: scale(0.98);
}

/* First child in parent */
li:first-child {
    font-weight: bold;
}

/* Every odd row */
tr:nth-child(odd) {
    background: #f5f5f5;
}
```

**Pseudo-elements** - Style PART of an element:
```css
/* First line of paragraph */
p::first-line {
    font-weight: bold;
}

/* Add content before/after */
.quote::before {
    content: '"';
}
.quote::after {
    content: '"';
}
```

---

### Box Model

**Every HTML element is a box** with 4 layers:

```
┌─────────────────────────────────────┐
│              MARGIN                 │  ← Outside space (between elements)
│   ┌─────────────────────────────┐   │
│   │          BORDER             │   │  ← Visible border line
│   │   ┌─────────────────────┐   │   │
│   │   │      PADDING        │   │   │  ← Inside space (border to content)
│   │   │   ┌─────────────┐   │   │   │
│   │   │   │   CONTENT   │   │   │   │  ← Your text, images, etc.
│   │   │   └─────────────┘   │   │   │
│   │   └─────────────────────┘   │   │
│   └─────────────────────────────┘   │
└─────────────────────────────────────┘
```

```css
.box {
    width: 200px;
    height: 100px;

    padding: 20px;              /* space INSIDE the border */
    border: 2px solid black;    /* the border itself */
    margin: 30px;               /* space OUTSIDE the border */
}
```

**Margin vs Padding:**
- `padding` = space between border and content (INSIDE)
- `margin` = space between this element and other elements (OUTSIDE)

```css
/* Shorthand - different ways to write */
padding: 10px;                    /* all 4 sides */
padding: 10px 20px;               /* top/bottom | left/right */
padding: 10px 20px 15px;          /* top | left/right | bottom */
padding: 10px 20px 15px 25px;     /* top | right | bottom | left (clockwise) */

/* Individual sides */
padding-top: 10px;
padding-right: 20px;
padding-bottom: 15px;
padding-left: 25px;
```

**IMPORTANT - box-sizing:**
```css
/* Without border-box: width = content only */
/* With border-box: width = content + padding + border */

/* Apply to all elements (RECOMMENDED) */
*, *::before, *::after {
    box-sizing: border-box;
}
```

---

### Units

```css
.element {
    /* ABSOLUTE UNITS */
    width: 300px;              /* Pixels - fixed size, doesn't change */

    /* RELATIVE UNITS */
    width: 50%;                /* 50% of parent element's width */

    font-size: 1rem;           /* Relative to root font-size (usually 16px) */
                               /* 1rem = 16px, 1.5rem = 24px, 2rem = 32px */

    padding: 2em;              /* Relative to THIS element's font-size */

    height: 100vh;             /* 100% of viewport (screen) height */
    width: 100vw;              /* 100% of viewport width */
}
```

**When to use each:**
| Unit | Use for |
|------|---------|
| `px` | Borders, shadows, small fixed sizes |
| `%` | Responsive widths, fluid layouts |
| `rem` | Font sizes, spacing (scales nicely) |
| `em` | Spacing relative to text size |
| `vh/vw` | Full-screen sections, viewport-based sizing |

---

### Typography

```css
body {
    /* Font family with fallbacks */
    font-family: 'Roboto', Arial, sans-serif;

    font-size: 16px;           /* Base font size */
    font-weight: 400;          /* 100-900, normal=400, bold=700 */

    line-height: 1.6;          /* Space between lines (1.5-1.7 is readable) */
    letter-spacing: 0.5px;     /* Space between letters */
}

h1 {
    font-size: 2.5rem;         /* 40px if base is 16px */
    font-weight: 700;
    text-transform: uppercase; /* MAKES TEXT UPPERCASE */
    text-align: center;
}

a {
    text-decoration: none;     /* Removes underline */
    color: inherit;            /* Uses parent's color */
}

p {
    text-align: justify;       /* left | center | right | justify */
}
```

**Using Google Fonts:**
```html
<!-- In <head> -->
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet">
```
```css
body {
    font-family: 'Roboto', sans-serif;
}
```

---

### Colors & Backgrounds

```css
.element {
    /* COLOR FORMATS */
    color: red;                          /* Named colors */
    color: #ff0000;                      /* Hex (most common) */
    color: #f00;                         /* Hex shorthand */
    color: rgb(255, 0, 0);               /* RGB */
    color: rgba(255, 0, 0, 0.5);         /* RGBA with transparency */
    color: hsl(0, 100%, 50%);            /* HSL */

    /* BACKGROUNDS */
    background-color: #f5f5f5;

    /* Background image */
    background-image: url('image.jpg');
    background-size: cover;              /* cover = fill entire area */
    background-size: contain;            /* contain = show entire image */
    background-position: center;
    background-repeat: no-repeat;

    /* Shorthand */
    background: url('image.jpg') center/cover no-repeat;

    /* GRADIENTS */
    background: linear-gradient(to right, #ff0000, #0000ff);
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    background: radial-gradient(circle, white, black);
}
```

**Opacity and Transparency:**
```css
.element {
    opacity: 0.5;                        /* 0 = invisible, 1 = fully visible */
    background: rgba(0, 0, 0, 0.5);      /* Semi-transparent black */
}
```

---

### Flexbox

Flexbox arranges items in a **row** or **column**. Use it for:
- Navigation bars
- Centering content
- Distributing space evenly
- Card layouts in a row

```css
.container {
    display: flex;
}
```

**Flex Direction:**
```css
.container {
    display: flex;
    flex-direction: row;            /* → left to right (default) */
    flex-direction: row-reverse;    /* ← right to left */
    flex-direction: column;         /* ↓ top to bottom */
    flex-direction: column-reverse; /* ↑ bottom to top */
}
```

**Main Axis Alignment (justify-content):**
```css
.container {
    display: flex;
    justify-content: flex-start;    /* [|||        ] items at start */
    justify-content: flex-end;      /* [        |||] items at end */
    justify-content: center;        /* [    |||    ] items centered */
    justify-content: space-between; /* [|    |    |] space between items */
    justify-content: space-around;  /* [ |   |   | ] space around items */
    justify-content: space-evenly;  /* [  |  |  |  ] equal space everywhere */
}
```

**Cross Axis Alignment (align-items):**
```css
.container {
    display: flex;
    height: 200px;                  /* Need height to see effect */
    align-items: flex-start;        /* Items at top */
    align-items: flex-end;          /* Items at bottom */
    align-items: center;            /* Items in middle */
    align-items: stretch;           /* Items fill height (default) */
}
```

**Flex Wrap:**
```css
.container {
    display: flex;
    flex-wrap: nowrap;              /* All items on one line (default) */
    flex-wrap: wrap;                /* Items wrap to next line */
}
```

**Gap (space between items):**
```css
.container {
    display: flex;
    gap: 20px;                      /* 20px between all items */
    gap: 10px 20px;                 /* 10px row gap, 20px column gap */
}
```

**Flex Item Properties:**
```css
.item {
    flex-grow: 1;                   /* Grow to fill available space */
    flex-shrink: 0;                 /* Don't shrink below basis */
    flex-basis: 200px;              /* Starting size */

    /* Shorthand: grow | shrink | basis */
    flex: 1;                        /* Grow equally, shrink, auto basis */
    flex: 0 0 200px;                /* Don't grow/shrink, fixed 200px */
}
```

**Common Flexbox Patterns:**

```css
/* Center everything (horizontally and vertically) */
.center-everything {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
}

/* Navbar (logo left, menu right) */
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
}

/* Equal width columns */
.row {
    display: flex;
    gap: 20px;
}
.column {
    flex: 1;    /* Each column takes equal space */
}

/* Footer at bottom of page */
body {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}
main {
    flex: 1;    /* Main grows to push footer down */
}
```

---

### CSS Grid

Grid creates **2D layouts** with rows AND columns at once. Use it for:
- Page layouts
- Card grids
- Complex two-dimensional layouts

```css
.container {
    display: grid;
    grid-template-columns: 200px 1fr 200px;  /* 3 columns */
    grid-template-rows: auto 1fr auto;       /* 3 rows */
    gap: 20px;
}
```

**Defining Columns:**
```css
.grid {
    display: grid;

    /* Fixed sizes */
    grid-template-columns: 200px 300px 200px;

    /* Flexible with fr (fraction) */
    grid-template-columns: 1fr 2fr 1fr;      /* Middle is 2x wider */

    /* Repeat */
    grid-template-columns: repeat(3, 1fr);   /* 3 equal columns */
    grid-template-columns: repeat(4, 200px); /* 4 columns of 200px */

    /* Auto-fit - as many as will fit */
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    /* Creates responsive grid: minimum 250px per column,
       grows to fill space, wraps automatically */
}
```

**Grid Item Placement:**
```css
.item {
    grid-column: 1 / 3;         /* Start at line 1, end at line 3 (span 2) */
    grid-column: span 2;        /* Span 2 columns from current position */

    grid-row: 1 / 3;            /* Span 2 rows */
}
```

**Common Grid Patterns:**

```css
/* Responsive card grid */
.card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 20px;
}
/* Cards are minimum 300px, automatically wrap to fewer columns on small screens */

/* Holy Grail Layout (header, sidebar, main, sidebar, footer) */
.layout {
    display: grid;
    grid-template-columns: 200px 1fr 200px;
    grid-template-rows: auto 1fr auto;
    min-height: 100vh;
    gap: 20px;
}

.header { grid-column: 1 / -1; }  /* Full width (line 1 to last line) */
.footer { grid-column: 1 / -1; }

/* 12-column grid system */
.grid-12 {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    gap: 20px;
}
.col-6 { grid-column: span 6; }  /* Half width */
.col-4 { grid-column: span 4; }  /* One third */
.col-3 { grid-column: span 3; }  /* One quarter */
```

**Flexbox vs Grid - When to use:**
| Flexbox | Grid |
|---------|------|
| One dimension (row OR column) | Two dimensions (rows AND columns) |
| Content size determines layout | Layout determines content size |
| Navigation, centering, equal columns | Page layouts, card grids |
| When items should flex/grow | When you need precise control |

---

### Responsive Design

Make your site work on all screen sizes using **media queries**. Use **mobile-first** approach: start with mobile styles, then add complexity for larger screens.

```css
/* BASE STYLES (Mobile - smallest screens) */
.container {
    padding: 15px;
}

.card-grid {
    display: grid;
    grid-template-columns: 1fr;     /* 1 column on mobile */
    gap: 15px;
}

.nav-menu {
    display: none;                  /* Hidden on mobile */
}

.hamburger {
    display: block;                 /* Hamburger visible on mobile */
}

/* TABLET (768px and up) */
@media (min-width: 768px) {
    .container {
        padding: 30px;
    }

    .card-grid {
        grid-template-columns: repeat(2, 1fr);  /* 2 columns */
        gap: 20px;
    }
}

/* DESKTOP (1024px and up) */
@media (min-width: 1024px) {
    .container {
        max-width: 1200px;
        margin: 0 auto;             /* Center the container */
        padding: 40px;
    }

    .card-grid {
        grid-template-columns: repeat(4, 1fr);  /* 4 columns */
    }

    .nav-menu {
        display: flex;              /* Show menu on desktop */
    }

    .hamburger {
        display: none;              /* Hide hamburger on desktop */
    }
}

/* LARGE DESKTOP (1440px and up) */
@media (min-width: 1440px) {
    .container {
        max-width: 1400px;
    }
}
```

**Common Breakpoints:**
| Breakpoint | Device |
|------------|--------|
| 320px | Small phones |
| 480px | Large phones |
| 768px | Tablets |
| 1024px | Laptops / Small desktops |
| 1280px | Desktops |
| 1440px | Large desktops |

**Responsive Images:**
```css
img {
    max-width: 100%;    /* Never wider than container */
    height: auto;       /* Maintain aspect ratio */
    display: block;     /* Remove bottom gap */
}
```

---

### Positioning

```css
/* STATIC (default) - normal document flow */
.static {
    position: static;
}

/* RELATIVE - offset from its normal position */
/* Element still takes up original space */
.relative {
    position: relative;
    top: 10px;      /* Moves DOWN 10px from original spot */
    left: 20px;     /* Moves RIGHT 20px from original spot */
}

/* ABSOLUTE - removed from flow, positioned relative to nearest
   positioned (non-static) ancestor */
.parent {
    position: relative;     /* Makes this the reference point */
}
.absolute-child {
    position: absolute;
    top: 0;
    right: 0;               /* Top-right corner of parent */
}

/* FIXED - positioned relative to viewport, stays in place when scrolling */
.fixed-header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;           /* Above other content */
}

/* STICKY - switches between relative and fixed */
/* Stays relative until you scroll past it, then becomes fixed */
.sticky-nav {
    position: sticky;
    top: 0;                 /* Sticks when reaches top of viewport */
    z-index: 100;
}
```

**z-index** - Controls stacking order (higher number = on top)
```css
.modal-overlay {
    z-index: 100;
}
.modal-content {
    z-index: 101;   /* Above overlay */
}
```

**Common positioning patterns:**

```css
/* Centered modal */
.modal {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);   /* Center perfectly */
    z-index: 1000;
}

/* Badge on corner of card */
.card {
    position: relative;
}
.badge {
    position: absolute;
    top: -10px;
    right: -10px;
}

/* Fixed "back to top" button */
.back-to-top {
    position: fixed;
    bottom: 20px;
    right: 20px;
}
```

---

### Transitions & Transforms

**Transitions** animate changes smoothly over time.

```css
.button {
    background: blue;
    color: white;
    padding: 10px 20px;

    /* transition: property duration timing-function delay */
    transition: background 0.3s ease;

    /* Multiple properties */
    transition: background 0.3s ease, transform 0.2s ease;

    /* All properties */
    transition: all 0.3s ease;
}

.button:hover {
    background: darkblue;       /* Animates smoothly over 0.3s */
}
```

**Timing functions:**
- `ease` - Slow start and end (default, most natural)
- `ease-in` - Slow start
- `ease-out` - Slow end
- `ease-in-out` - Slow start and end
- `linear` - Constant speed

**Transforms** move, scale, rotate, or skew elements.

```css
.element {
    /* Move */
    transform: translateX(50px);           /* Move right 50px */
    transform: translateY(-20px);          /* Move up 20px */
    transform: translate(50px, -20px);     /* Move X and Y */

    /* Scale */
    transform: scale(1.2);                 /* 120% size */
    transform: scale(0.8);                 /* 80% size */
    transform: scaleX(1.5);                /* Stretch horizontally */

    /* Rotate */
    transform: rotate(45deg);              /* Rotate 45 degrees */
    transform: rotate(-10deg);             /* Rotate counter-clockwise */

    /* Combine multiple transforms */
    transform: translateY(-5px) scale(1.02);
}
```

**Common hover effects:**

```css
/* Lift up effect */
.card {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

/* Grow effect */
.button:hover {
    transform: scale(1.05);
}

/* Rotate icon */
.icon:hover {
    transform: rotate(90deg);
}

/* Image zoom in container */
.image-container {
    overflow: hidden;           /* Hide overflow */
}
.image-container img {
    transition: transform 0.3s ease;
}
.image-container:hover img {
    transform: scale(1.1);      /* Zoom in */
}
```

---

## Practice Tasks

### HTML Practice
1. **Personal Resume Page** - Header, sections for experience, education, skills, contact
2. **Recipe Website** - Multiple pages with navigation, ingredient lists, step-by-step instructions
3. **Contact Form** - Various input types with proper labels and validation
4. **Product Listing** - Table with product info, images, and prices

### CSS Practice
1. **Responsive Navbar** - Logo on left, menu on right, hamburger menu on mobile
2. **Card Grid Layout** - 4 columns on desktop → 2 on tablet → 1 on mobile
3. **Landing Page** - Hero section, features with flexbox, testimonials grid, footer
4. **Photo Gallery** - Grid layout with hover effects (scale, overlay)
5. **Website Clone** - Pick a simple website and recreate its layout

---

## Quick Reference

### CSS Reset (Start every project with this)
```css
*, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

html {
    font-size: 16px;
    scroll-behavior: smooth;
}

body {
    font-family: system-ui, -apple-system, sans-serif;
    line-height: 1.6;
    min-height: 100vh;
}

img, video {
    max-width: 100%;
    display: block;
}

a {
    text-decoration: none;
    color: inherit;
}

ul, ol {
    list-style: none;
}

button {
    cursor: pointer;
    border: none;
    background: none;
    font: inherit;
}

input, textarea, select {
    font: inherit;
}
```

### Useful Utility Classes
```css
/* Visually hide but keep accessible for screen readers */
.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    border: 0;
}

/* Truncate text with ellipsis */
.truncate {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

/* Container with max-width and centered */
.container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

/* Flex center */
.flex-center {
    display: flex;
    justify-content: center;
    align-items: center;
}
```

const easy = [
  {
    id: "WD-E01",
    question: "What does HTML stand for?",
    options: ["HyperText Markup Language", "HighText Machine Language", "Hyper Transfer Main Language", "Home Tool Markup Language"],
    answer: 0,
    explanation: "HTML stands for HyperText Markup Language and structures web pages."
  },
  {
    id: "WD-E02",
    question: "Which language is primarily used to style web pages?",
    options: ["HTML", "CSS", "SQL", "Python"],
    answer: 1,
    explanation: "CSS controls the visual presentation and layout of web pages."
  },
  {
    id: "WD-E03",
    question: "Which language adds interactivity to web pages?",
    options: ["JavaScript", "HTML", "XML", "SQL"],
    answer: 0,
    explanation: "JavaScript enables interactive behavior and dynamic content in web pages."
  },
  {
    id: "WD-E04",
    question: "Which HTML tag defines the largest heading by default?",
    options: ["<heading>", "<h6>", "<h1>", "<head>"],
    answer: 2,
    explanation: "The h1 element represents the highest-level heading."
  },
  {
    id: "WD-E05",
    question: "Which HTML tag creates a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    answer: 1,
    explanation: "The a element creates hyperlinks using its href attribute."
  },
  {
    id: "WD-E06",
    question: "Which HTML attribute specifies an image's source?",
    options: ["href", "src", "alt", "link"],
    answer: 1,
    explanation: "The src attribute specifies the image resource URL."
  },
  {
    id: "WD-E07",
    question: "Which HTML element creates an unordered list?",
    options: ["<ol>", "<li>", "<ul>", "<list>"],
    answer: 2,
    explanation: "The ul element creates a bulleted unordered list."
  },
  {
    id: "WD-E08",
    question: "Which HTML element defines a table row?",
    options: ["<td>", "<tr>", "<th>", "<table-row>"],
    answer: 1,
    explanation: "The tr element defines a row in an HTML table."
  },
  {
    id: "WD-E09",
    question: "Which HTML element is used to create a form?",
    options: ["<input>", "<form>", "<fieldset>", "<label>"],
    answer: 1,
    explanation: "The form element groups controls used to submit user data."
  },
  {
    id: "WD-E10",
    question: "Which input type hides the characters entered by a user?",
    options: ["text", "hidden", "password", "secure"],
    answer: 2,
    explanation: "The password input type masks the displayed characters."
  },
  {
    id: "WD-E11",
    question: "Which CSS property changes the text color?",
    options: ["font-style", "color", "background-color", "text-align"],
    answer: 1,
    explanation: "The color property sets the foreground color of text."
  },
  {
    id: "WD-E12",
    question: "Which CSS property changes the background color of an element?",
    options: ["background-color", "font-color", "color-fill", "bg-style"],
    answer: 0,
    explanation: "background-color sets the background color of an element."
  },
  {
    id: "WD-E13",
    question: "Which CSS selector targets an element by its ID?",
    options: [".header", "#header", "*header", "header()"],
    answer: 1,
    explanation: "The # symbol selects an element using its ID."
  },
  {
    id: "WD-E14",
    question: "Which CSS selector targets elements by class?",
    options: ["#box", ".box", "@box", "box#"],
    answer: 1,
    explanation: "The dot selector targets elements with a specified class."
  },
  {
    id: "WD-E15",
    question: "Which CSS property controls the size of text?",
    options: ["font-size", "text-weight", "font-family", "text-style"],
    answer: 0,
    explanation: "font-size determines the size of displayed text."
  },
  {
    id: "WD-E16",
    question: "Which CSS property makes text bold?",
    options: ["font-style", "font-weight", "text-decoration", "text-transform"],
    answer: 1,
    explanation: "font-weight controls the thickness or boldness of text."
  },
  {
    id: "WD-E17",
    question: "Which CSS property adds space inside an element's border?",
    options: ["margin", "padding", "outline", "gap"],
    answer: 1,
    explanation: "Padding creates space between an element's content and border."
  },
  {
    id: "WD-E18",
    question: "Which CSS property adds space outside an element's border?",
    options: ["padding", "margin", "border-spacing", "line-height"],
    answer: 1,
    explanation: "Margin creates space outside an element's border."
  },
  {
    id: "WD-E19",
    question: "Which CSS declaration makes an element a flex container?",
    options: ["display: block", "display: flex", "position: flex", "flex: display"],
    answer: 1,
    explanation: "display: flex enables the Flexbox layout model."
  },
  {
    id: "WD-E20",
    question: "Which CSS property rounds the corners of an element?",
    options: ["border-radius", "corner-style", "border-round", "outline-radius"],
    answer: 0,
    explanation: "border-radius controls the rounding of element corners."
  },
  {
    id: "WD-E21",
    question: "Which JavaScript keyword declares a block-scoped variable that can be reassigned?",
    options: ["const", "let", "static", "define"],
    answer: 1,
    explanation: "let declares a block-scoped variable that can be reassigned."
  },
  {
    id: "WD-E22",
    question: "Which JavaScript keyword declares a variable that cannot be reassigned?",
    options: ["var", "let", "const", "static"],
    answer: 2,
    explanation: "const prevents reassignment of the variable binding."
  },
  {
    id: "WD-E23",
    question: "Which JavaScript function displays a message in the browser console?",
    options: ["print()", "console.log()", "display()", "echo()"],
    answer: 1,
    explanation: "console.log() writes messages to the browser's developer console."
  },
  {
    id: "WD-E24",
    question: "Which operator checks both value and type equality in JavaScript?",
    options: ["=", "==", "===", "!="],
    answer: 2,
    explanation: "The strict equality operator compares values without type coercion."
  },
  {
    id: "WD-E25",
    question: "Which JavaScript method selects an element using its ID?",
    options: ["getElementById()", "queryClass()", "getByTag()", "selectId()"],
    answer: 0,
    explanation: "document.getElementById() retrieves an element by its ID."
  },
  {
    id: "WD-E26",
    question: "Which JavaScript method adds an event listener to an element?",
    options: ["attach()", "addEventListener()", "eventAdd()", "listenEvent()"],
    answer: 1,
    explanation: "addEventListener() registers a function to respond to a specified event."
  },
  {
    id: "WD-E27",
    question: "Which event occurs when a user clicks an HTML element?",
    options: ["change", "submit", "click", "load"],
    answer: 2,
    explanation: "The click event occurs when an element is clicked."
  },
  {
    id: "WD-E28",
    question: "Which JavaScript method converts a JSON string into a JavaScript object?",
    options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"],
    answer: 1,
    explanation: "JSON.parse() parses JSON text into a JavaScript value."
  },
  {
    id: "WD-E29",
    question: "Which JavaScript method converts an object into a JSON string?",
    options: ["JSON.parse()", "JSON.stringify()", "JSON.object()", "JSON.encodeObject()"],
    answer: 1,
    explanation: "JSON.stringify() serializes a JavaScript value into JSON text."
  },
  {
    id: "WD-E30",
    question: "What does DOM stand for?",
    options: ["Document Object Model", "Data Output Method", "Digital Object Management", "Document Oriented Module"],
    answer: 0,
    explanation: "DOM stands for Document Object Model, which represents a web document as objects."
  },
  {
    id: "WD-E31",
    question: "Which HTTP method is commonly used to retrieve data from a server?",
    options: ["POST", "GET", "DELETE", "PATCH"],
    answer: 1,
    explanation: "GET requests are used to retrieve resources from a server."
  },
  {
    id: "WD-E32",
    question: "Which HTTP method is commonly used to submit data to create a resource?",
    options: ["GET", "TRACE", "POST", "HEAD"],
    answer: 2,
    explanation: "POST commonly submits data to create or process a resource."
  },
  {
    id: "WD-E33",
    question: "What does HTTP stand for?",
    options: ["HyperText Transfer Protocol", "High Transfer Text Program", "Hyperlink Technical Transfer Process", "Host Text Transmission Protocol"],
    answer: 0,
    explanation: "HTTP stands for HyperText Transfer Protocol."
  },
  {
    id: "WD-E34",
    question: "Which HTTP status code indicates a successful request?",
    options: ["404", "500", "200", "301"],
    answer: 2,
    explanation: "HTTP 200 means the request succeeded."
  },
  {
    id: "WD-E35",
    question: "Which HTTP status code indicates that a resource was not found?",
    options: ["200", "301", "403", "404"],
    answer: 3,
    explanation: "HTTP 404 indicates that the requested resource could not be found."
  },
  {
    id: "WD-E36",
    question: "What does URL stand for?",
    options: ["Uniform Resource Locator", "Universal Routing Link", "Unified Reference Language", "User Resource Location"],
    answer: 0,
    explanation: "URL stands for Uniform Resource Locator."
  },
  {
    id: "WD-E37",
    question: "Which protocol provides encrypted communication for websites?",
    options: ["HTTP", "FTP", "HTTPS", "SMTP"],
    answer: 2,
    explanation: "HTTPS uses TLS to protect communication between a browser and server."
  },
  {
    id: "WD-E38",
    question: "Which HTML element is used to include JavaScript in a page?",
    options: ["<javascript>", "<script>", "<code>", "<js>"],
    answer: 1,
    explanation: "The script element embeds or references JavaScript code."
  },
  {
    id: "WD-E39",
    question: "Which HTML element contains metadata and the page title?",
    options: ["<body>", "<footer>", "<head>", "<main>"],
    answer: 2,
    explanation: "The head element contains document metadata, links to resources, and the title."
  },
  {
    id: "WD-E40",
    question: "Which HTML element contains the visible page content?",
    options: ["<head>", "<body>", "<meta>", "<title>"],
    answer: 1,
    explanation: "The body element contains the document's visible content."
  },
  {
    id: "WD-E41",
    question: "Which HTML attribute provides alternative text for an image?",
    options: ["title", "alt", "description", "caption"],
    answer: 1,
    explanation: "The alt attribute provides alternative text for an image."
  },
  {
    id: "WD-E42",
    question: "Which HTML element represents a paragraph?",
    options: ["<para>", "<p>", "<text>", "<paragraph>"],
    answer: 1,
    explanation: "The p element represents a paragraph."
  },
  {
    id: "WD-E43",
    question: "Which CSS property controls the positioning method of an element?",
    options: ["display", "position", "float", "visibility"],
    answer: 1,
    explanation: "The position property specifies how an element is positioned in a document."
  },
  {
    id: "WD-E44",
    question: "Which CSS value hides an element while keeping its layout space?",
    options: ["display: none", "visibility: hidden", "opacity: 1", "position: hidden"],
    answer: 1,
    explanation: "visibility: hidden hides the element but preserves its layout space."
  },
  {
    id: "WD-E45",
    question: "Which CSS property controls stacking order of positioned elements?",
    options: ["z-index", "order", "layer", "stack"],
    answer: 0,
    explanation: "z-index controls the stacking order of positioned elements and relevant stacking contexts."
  },
  {
    id: "WD-E46",
    question: "Which JavaScript array method adds an element to the end of an array?",
    options: ["pop()", "shift()", "push()", "unshift()"],
    answer: 2,
    explanation: "push() adds one or more elements to the end of an array."
  },
  {
    id: "WD-E47",
    question: "Which JavaScript array method removes the last element?",
    options: ["push()", "pop()", "shift()", "slice()"],
    answer: 1,
    explanation: "pop() removes and returns the last element of an array."
  },
  {
    id: "WD-E48",
    question: "Which JavaScript structure stores key-value pairs and is commonly used for structured data?",
    options: ["Array", "Object", "String", "Boolean"],
    answer: 1,
    explanation: "JavaScript objects store properties as key-value pairs."
  },
  {
    id: "WD-E49",
    question: "What is responsive web design?",
    options: ["Design that adapts to different screen sizes", "Design that uses only images", "Design that works without HTML", "Design that prevents user interaction"],
    answer: 0,
    explanation: "Responsive design adapts layouts to different devices and viewport sizes."
  },
  {
    id: "WD-E50",
    question: "Which HTML attribute helps make a page responsive on mobile devices?",
    options: ["charset", "viewport meta setting", "target", "download"],
    answer: 1,
    explanation: "The viewport meta setting controls the layout viewport on mobile browsers."
  }
];

const medium = [
  {
    id: "WD-M01",
    question: "What is the difference between localStorage and sessionStorage?",
    options: ["localStorage persists until cleared; sessionStorage lasts for the page session", "sessionStorage is permanent", "Both are cleared after every request", "localStorage stores only numbers"],
    answer: 0,
    explanation: "localStorage persists across browser sessions, while sessionStorage is scoped to a browsing session."
  },
  {
    id: "WD-M02",
    question: "Which CSS layout system is designed primarily for two-dimensional layouts?",
    options: ["Float", "Flexbox", "Grid", "Inline-block"],
    answer: 2,
    explanation: "CSS Grid handles both rows and columns, making it suitable for two-dimensional layouts."
  },
  {
    id: "WD-M03",
    question: "Which Flexbox property aligns items along the main axis?",
    options: ["align-items", "justify-content", "align-content", "flex-wrap"],
    answer: 1,
    explanation: "justify-content distributes items along the main axis."
  },
  {
    id: "WD-M04",
    question: "Which Flexbox property aligns items along the cross axis?",
    options: ["justify-content", "flex-direction", "align-items", "order"],
    answer: 2,
    explanation: "align-items controls alignment along the cross axis."
  },
  {
    id: "WD-M05",
    question: "What does the CSS box-sizing property control?",
    options: ["How element width and height are calculated", "Font rendering", "Text alignment", "Element stacking"],
    answer: 0,
    explanation: "box-sizing determines whether padding and borders are included in an element's declared dimensions."
  },
  {
    id: "WD-M06",
    question: "What does box-sizing: border-box do?",
    options: ["Excludes padding from width", "Includes padding and border in declared width and height", "Removes the border", "Makes the element circular"],
    answer: 1,
    explanation: "border-box includes content, padding, and border within the specified dimensions."
  },
  {
    id: "WD-M07",
    question: "Which CSS unit is relative to the root element's font size?",
    options: ["em", "rem", "px", "vh"],
    answer: 1,
    explanation: "rem is based on the font size of the root HTML element."
  },
  {
    id: "WD-M08",
    question: "What does the CSS media query feature enable?",
    options: ["Database access", "Conditional styling based on device or viewport characteristics", "JavaScript compilation", "HTML validation"],
    answer: 1,
    explanation: "Media queries apply styles based on conditions such as viewport width or device preferences."
  },
  {
    id: "WD-M09",
    question: "Which CSS pseudo-class targets an element when the pointer is over it?",
    options: [":focus", ":active", ":hover", ":visited"],
    answer: 2,
    explanation: ":hover applies styles while the pointing device is over an element."
  },
  {
    id: "WD-M10",
    question: "Which CSS pseudo-element inserts generated content before an element's content?",
    options: ["::after", "::before", ":first-child", "::placeholder"],
    answer: 1,
    explanation: "::before creates a generated pseudo-element before the selected element's content."
  },
  {
    id: "WD-M11",
    question: "What is the difference between display: none and visibility: hidden?",
    options: ["Both remove layout space", "display: none removes layout space; visibility: hidden preserves it", "visibility: hidden removes layout space", "Neither hides an element"],
    answer: 1,
    explanation: "display: none removes the element from layout, while visibility: hidden keeps its space."
  },
  {
    id: "WD-M12",
    question: "Which CSS position value places an element relative to the nearest positioned ancestor?",
    options: ["static", "relative", "absolute", "fixed"],
    answer: 2,
    explanation: "An absolutely positioned element is positioned relative to its nearest positioned ancestor."
  },
  {
    id: "WD-M13",
    question: "Which CSS position value keeps an element fixed relative to the viewport?",
    options: ["relative", "absolute", "static", "fixed"],
    answer: 3,
    explanation: "A fixed element remains positioned relative to the viewport during scrolling."
  },
  {
    id: "WD-M14",
    question: "Which HTML attribute makes a form field mandatory?",
    options: ["validate", "required", "mandatory", "needed"],
    answer: 1,
    explanation: "The required attribute enables browser-level constraint validation for the field."
  },
  {
    id: "WD-M15",
    question: "Which input type provides built-in email format validation?",
    options: ["text", "mail", "email", "validate"],
    answer: 2,
    explanation: "The email input type provides browser validation for email-like input."
  },
  {
    id: "WD-M16",
    question: "What is the purpose of the HTML label element's for attribute?",
    options: ["To connect a label to a form control ID", "To submit a form", "To set a field's value", "To create a hyperlink"],
    answer: 0,
    explanation: "The for attribute associates a label with the form control whose ID matches its value."
  },
  {
    id: "WD-M17",
    question: "Which HTML attribute opens a hyperlink in a new browsing context?",
    options: ["target=\"_blank\"", "open=\"new\"", "window=\"new\"", "href=\"blank\""],
    answer: 0,
    explanation: "target=\"_blank\" requests that the link open in a new tab or window."
  },
  {
    id: "WD-M18",
    question: "Which HTML element is intended for a page's main content?",
    options: ["<section>", "<main>", "<aside>", "<header>"],
    answer: 1,
    explanation: "The main element represents the dominant content of the document."
  },
  {
    id: "WD-M19",
    question: "Which HTML element is appropriate for self-contained content such as a blog post?",
    options: ["<article>", "<span>", "<label>", "<br>"],
    answer: 0,
    explanation: "The article element represents independently reusable or distributable content."
  },
  {
    id: "WD-M20",
    question: "What is the purpose of the HTML data-* attributes?",
    options: ["To store custom data on elements", "To connect to SQL databases", "To encrypt form data", "To define CSS variables"],
    answer: 0,
    explanation: "Custom data attributes store application-specific information on HTML elements."
  },
  {
    id: "WD-M21",
    question: "What does event.preventDefault() do?",
    options: ["Stops event propagation", "Prevents the browser's default action for an event", "Removes an event listener", "Reloads the page"],
    answer: 1,
    explanation: "preventDefault() cancels the default browser action associated with a cancelable event."
  },
  {
    id: "WD-M22",
    question: "What does event.stopPropagation() do?",
    options: ["Prevents further propagation through the event path", "Cancels every browser action", "Deletes the target element", "Stops JavaScript execution permanently"],
    answer: 0,
    explanation: "stopPropagation() prevents the event from continuing through the capture and bubbling phases."
  },
  {
    id: "WD-M23",
    question: "What is event bubbling?",
    options: ["An event travels from the document down to the target", "An event travels from the target toward ancestor elements", "An event executes twice automatically", "An event is removed after execution"],
    answer: 1,
    explanation: "During bubbling, an event propagates from its target toward ancestor elements."
  },
  {
    id: "WD-M24",
    question: "Which JavaScript method selects the first element matching a CSS selector?",
    options: ["getElementsByClassName()", "querySelector()", "querySelectorAll()", "selectFirst()"],
    answer: 1,
    explanation: "querySelector() returns the first matching element."
  },
  {
    id: "WD-M25",
    question: "What does querySelectorAll() return?",
    options: ["A single element", "A live HTMLCollection", "A static NodeList", "A string"],
    answer: 2,
    explanation: "querySelectorAll() returns a static NodeList of matching elements."
  },
  {
    id: "WD-M26",
    question: "Which property changes the text content of an element without interpreting HTML?",
    options: ["innerHTML", "textContent", "outerHTML", "style"],
    answer: 1,
    explanation: "textContent sets or retrieves text without parsing it as HTML."
  },
  {
    id: "WD-M27",
    question: "Why can assigning untrusted input to innerHTML be dangerous?",
    options: ["It always crashes the browser", "It can introduce cross-site scripting vulnerabilities", "It disables CSS", "It prevents form submission"],
    answer: 1,
    explanation: "Untrusted HTML inserted through innerHTML may execute malicious scripts or event handlers."
  },
  {
    id: "WD-M28",
    question: "Which JavaScript array method creates a new array by transforming each element?",
    options: ["filter()", "map()", "forEach()", "find()"],
    answer: 1,
    explanation: "map() applies a callback to each element and returns a new array."
  },
  {
    id: "WD-M29",
    question: "Which JavaScript array method returns elements that satisfy a condition?",
    options: ["filter()", "join()", "reduce()", "reverse()"],
    answer: 0,
    explanation: "filter() creates a new array containing elements that pass the callback test."
  },
  {
    id: "WD-M30",
    question: "What does reduce() do when used on an array?",
    options: ["Removes all duplicate values", "Combines elements into a single accumulated result", "Sorts elements alphabetically", "Changes the original array's length"],
    answer: 1,
    explanation: "reduce() processes array elements to produce one accumulated value."
  },
  {
    id: "WD-M31",
    question: "What is a JavaScript Promise?",
    options: ["A browser event", "An object representing eventual completion or failure of an asynchronous operation", "A CSS layout feature", "A synchronous loop"],
    answer: 1,
    explanation: "A Promise represents the eventual result of an asynchronous operation."
  },
  {
    id: "WD-M32",
    question: "Which method handles a rejected Promise?",
    options: ["then()", "catch()", "finally()", "resolve()"],
    answer: 1,
    explanation: "catch() registers a handler for Promise rejection."
  },
  {
    id: "WD-M33",
    question: "What does async declare in JavaScript?",
    options: ["A function that always returns a Promise", "A CSS animation", "A synchronous callback", "A global variable"],
    answer: 0,
    explanation: "An async function always returns a Promise, wrapping its returned value if necessary."
  },
  {
    id: "WD-M34",
    question: "What does await do inside an async function?",
    options: ["Terminates the function", "Pauses the async function until a Promise settles", "Creates a new browser tab", "Converts a Promise into a callback"],
    answer: 1,
    explanation: "await suspends the async function until the awaited Promise settles, then evaluates to its fulfillment value or throws its rejection."
  },
  {
    id: "WD-M35",
    question: "Which browser API is commonly used to make HTTP requests from JavaScript?",
    options: ["fetch()", "document.write()", "localStorage()", "setInterval()"],
    answer: 0,
    explanation: "The Fetch API provides a Promise-based interface for making network requests."
  },
  {
    id: "WD-M36",
    question: "What does CORS stand for?",
    options: ["Cross-Origin Resource Sharing", "Common Object Request System", "Central Origin Routing Service", "Cross Output Response Syntax"],
    answer: 0,
    explanation: "CORS is a browser security mechanism that controls cross-origin resource sharing."
  },
  {
    id: "WD-M37",
    question: "Which HTTP status code indicates that the server encountered an unexpected error?",
    options: ["201", "301", "403", "500"],
    answer: 3,
    explanation: "HTTP 500 indicates an internal server error."
  },
  {
    id: "WD-M38",
    question: "Which HTTP status code indicates that authentication is required or has failed?",
    options: ["200", "401", "404", "503"],
    answer: 1,
    explanation: "HTTP 401 indicates that valid authentication credentials are missing or invalid."
  },
  {
    id: "WD-M39",
    question: "Which HTTP status code indicates that the server understood the request but refuses authorization?",
    options: ["400", "401", "403", "502"],
    answer: 2,
    explanation: "HTTP 403 indicates that the server refuses to authorize the request."
  },
  {
    id: "WD-M40",
    question: "Which HTTP method is generally used to partially update a resource?",
    options: ["GET", "PATCH", "HEAD", "OPTIONS"],
    answer: 1,
    explanation: "PATCH is commonly used to apply partial modifications to a resource."
  },
  {
    id: "WD-M41",
    question: "What is the main purpose of REST APIs?",
    options: ["To define a style for communication between networked applications", "To style HTML pages", "To compile JavaScript", "To replace databases"],
    answer: 0,
    explanation: "REST is an architectural style for designing networked services around resources."
  },
  {
    id: "WD-M42",
    question: "Which data format is commonly used for exchanging structured data in REST APIs?",
    options: ["JPEG", "JSON", "MP3", "CSS"],
    answer: 1,
    explanation: "JSON is widely used because it represents structured data in a lightweight text format."
  },
  {
    id: "WD-M43",
    question: "What is the purpose of a cookie in web development?",
    options: ["Store small pieces of data associated with a website", "Render images", "Execute SQL queries", "Replace HTTP"],
    answer: 0,
    explanation: "Cookies store small pieces of data that browsers send with matching requests."
  },
  {
    id: "WD-M44",
    question: "Which cookie attribute helps prevent JavaScript access to a cookie?",
    options: ["Secure", "HttpOnly", "SameSite", "Path"],
    answer: 1,
    explanation: "HttpOnly prevents client-side JavaScript from accessing the cookie through document.cookie."
  },
  {
    id: "WD-M45",
    question: "What is the purpose of the Secure cookie attribute?",
    options: ["Send the cookie only over secure connections", "Encrypt the entire webpage", "Prevent all cross-site requests", "Hide the cookie from the server"],
    answer: 0,
    explanation: "The Secure attribute restricts cookie transmission to secure connections such as HTTPS."
  },
  {
    id: "WD-M46",
    question: "Which browser storage mechanism is suitable for larger structured client-side data with indexed access?",
    options: ["sessionStorage", "IndexedDB", "URL fragment", "CSS variables"],
    answer: 1,
    explanation: "IndexedDB is a browser database designed for storing significant amounts of structured client-side data."
  },
  {
    id: "WD-M47",
    question: "What is the purpose of a Content Security Policy (CSP)?",
    options: ["Control which resources a browser is allowed to load", "Increase image resolution", "Manage SQL tables", "Automatically compress HTML"],
    answer: 0,
    explanation: "CSP helps reduce risks such as cross-site scripting by restricting permitted resource sources."
  },
  {
    id: "WD-M48",
    question: "Which technique improves initial page loading by delaying off-screen image loading?",
    options: ["Eager loading", "Lazy loading", "Preloading every image", "Image duplication"],
    answer: 1,
    explanation: "Lazy loading delays loading non-critical images until they are near the viewport."
  },
  {
    id: "WD-M49",
    question: "What is minification in web development?",
    options: ["Reducing file size by removing unnecessary characters from code", "Increasing image dimensions", "Adding comments to source code", "Converting HTML into SQL"],
    answer: 0,
    explanation: "Minification removes unnecessary characters without changing the intended behavior of code."
  },
  {
    id: "WD-M50",
    question: "What is the primary purpose of a CDN?",
    options: ["Distribute content through geographically distributed servers", "Create database schemas", "Compile backend code", "Replace domain names"],
    answer: 0,
    explanation: "A Content Delivery Network serves content from distributed locations to reduce latency and improve delivery."
  }
];


const difficult = [
  {
    id: "WD-D01",
    question: "What is the CSS specificity of the selector #app .card p?",
    options: ["0-1-1", "1-1-1", "0-2-1", "1-0-2"],
    answer: 1,
    explanation: "It contains one ID, one class, and one element selector."
  },
  {
    id: "WD-D02",
    question: "Which CSS declaration has the highest specificity?",
    options: [".menu", "#menu", "nav.menu", "div"],
    answer: 1,
    explanation: "An ID selector has higher specificity than class and element selectors."
  },
  {
    id: "WD-D03",
    question: "What does the CSS !important declaration do?",
    options: ["Increases selector specificity permanently", "Gives a declaration priority over normal declarations", "Makes a property inherited", "Prevents CSS parsing"],
    answer: 1,
    explanation: "!important changes the cascade priority of a declaration, though origin, importance, and cascade layers still matter."
  },
  {
    id: "WD-D04",
    question: "Which CSS property can create a new stacking context?",
    options: ["opacity with a value less than 1", "margin", "font-size", "line-height"],
    answer: 0,
    explanation: "An opacity value below 1 creates a stacking context."
  },
  {
    id: "WD-D05",
    question: "What is the main purpose of CSS containment?",
    options: ["To isolate parts of the page for rendering and layout optimization", "To encrypt CSS files", "To prevent HTML parsing", "To replace media queries"],
    answer: 0,
    explanation: "The contain property can limit the effects of layout, style, paint, or size changes within an element."
  },
  {
    id: "WD-D06",
    question: "Which CSS function creates a value that adapts between a minimum and maximum?",
    options: ["calc()", "clamp()", "translate()", "repeat()"],
    answer: 1,
    explanation: "clamp(minimum, preferred, maximum) constrains a value within a specified range."
  },
  {
    id: "WD-D07",
    question: "In CSS Grid, what does minmax(200px, 1fr) specify?",
    options: ["A track with a fixed width of 200px", "A track with a minimum of 200px and a flexible maximum", "Two separate columns", "A maximum width of 200px only"],
    answer: 1,
    explanation: "minmax() defines a minimum and maximum track size."
  },
  {
    id: "WD-D08",
    question: "Which CSS property controls how an image fits inside its container without changing its aspect ratio?",
    options: ["object-fit", "image-style", "background-repeat", "overflow-wrap"],
    answer: 0,
    explanation: "object-fit controls how replaced content such as images is fitted inside its box."
  },
  {
    id: "WD-D09",
    question: "What does position: sticky require in order to stick within its scrolling context?",
    options: ["A non-auto inset such as top", "A z-index of exactly 999", "A fixed width", "An absolute parent"],
    answer: 0,
    explanation: "A sticky element needs a threshold inset such as top: 0 to define when it sticks."
  },
  {
    id: "WD-D10",
    question: "Which CSS property can animate changes between two style states over time?",
    options: ["transition", "outline", "float", "clear"],
    answer: 0,
    explanation: "transition defines how property changes are animated over a specified duration."
  },
  {
    id: "WD-D11",
    question: "What is the purpose of the will-change CSS property?",
    options: ["Hint that an element is likely to change", "Force every property to animate", "Disable GPU rendering", "Prevent layout changes"],
    answer: 0,
    explanation: "will-change gives the browser a hint about properties likely to change, but should be used sparingly."
  },
  {
    id: "WD-D12",
    question: "Which JavaScript concept describes a function retaining access to its lexical scope after the outer function has returned?",
    options: ["Hoisting", "Closure", "Destructuring", "Iteration"],
    answer: 1,
    explanation: "A closure retains access to variables from its surrounding lexical environment."
  },
  {
    id: "WD-D13",
    question: "What is the output?\nconsole.log(typeof null);",
    options: ["null", "undefined", "object", "boolean"],
    answer: 2,
    explanation: "typeof null returns object due to a historical JavaScript behavior."
  },
  {
    id: "WD-D14",
    question: "What is the output?\nconsole.log(0.1 + 0.2 === 0.3);",
    options: ["true", "false", "undefined", "TypeError"],
    answer: 1,
    explanation: "Binary floating-point representation makes the computed sum slightly different from 0.3."
  },
  {
    id: "WD-D15",
    question: "Which statement about JavaScript's event loop is correct?",
    options: ["It manages execution of synchronous code and queued asynchronous callbacks", "It creates a separate thread for every function", "It executes all timers before synchronous code", "It prevents Promise callbacks"],
    answer: 0,
    explanation: "The event loop coordinates the call stack and task queues."
  },
  {
    id: "WD-D16",
    question: "Which queue is generally processed before the next task when the current JavaScript task completes?",
    options: ["The microtask queue", "The rendering task queue only", "The network queue", "The storage queue"],
    answer: 0,
    explanation: "The microtask queue is generally drained after the current task and before the browser proceeds to the next task."
  },
  {
    id: "WD-D17",
    question: "What is the output?\nconsole.log('A');\nsetTimeout(() => console.log('B'), 0);\nPromise.resolve().then(() => console.log('C'));\nconsole.log('D');",
    options: ["A B C D", "A D C B", "A C D B", "D A C B"],
    answer: 1,
    explanation: "Synchronous logs A and D run first, then the Promise microtask C, followed by the timer callback B."
  },
  {
    id: "WD-D18",
    question: "What does Promise.all() do when one of its input promises rejects?",
    options: ["Waits for every promise and always resolves", "Rejects when an input promise rejects", "Converts rejection into null", "Retries the rejected promise"],
    answer: 1,
    explanation: "Promise.all() rejects as soon as one input rejects, although other operations may continue."
  },
  {
    id: "WD-D19",
    question: "Which Promise method waits for all input promises to settle, regardless of fulfillment or rejection?",
    options: ["Promise.all()", "Promise.race()", "Promise.allSettled()", "Promise.any()"],
    answer: 2,
    explanation: "Promise.allSettled() returns results describing the outcome of every input promise."
  },
  {
    id: "WD-D20",
    question: "What is the purpose of AbortController in web development?",
    options: ["Cancel supported asynchronous operations such as fetch requests", "Restart the browser", "Clear the DOM", "Stop CSS animations only"],
    answer: 0,
    explanation: "AbortController provides an AbortSignal that can cancel supported operations."
  },
  {
    id: "WD-D21",
    question: "Which JavaScript feature allows properties to be extracted from objects into variables?",
    options: ["Destructuring", "Prototyping", "Hoisting", "Currying"],
    answer: 0,
    explanation: "Object destructuring extracts properties into local variables."
  },
  {
    id: "WD-D22",
    question: "What is the purpose of the JavaScript spread syntax?",
    options: ["Expand iterable or object properties into another context", "Encrypt objects", "Create private variables", "Stop event bubbling"],
    answer: 0,
    explanation: "Spread syntax expands iterable elements or enumerable object properties."
  },
  {
    id: "WD-D23",
    question: "What does Object.freeze() do?",
    options: ["Prevents extensions and makes existing own data properties non-writable and non-configurable", "Deletes all properties", "Deeply freezes every nested object", "Converts an object into JSON"],
    answer: 0,
    explanation: "Object.freeze() is shallow; nested objects can still be modified unless frozen separately."
  },
  {
    id: "WD-D24",
    question: "What is the prototype chain used for?",
    options: ["Resolving inherited properties and methods", "Encrypting object properties", "Managing HTTP requests", "Sorting arrays"],
    answer: 0,
    explanation: "JavaScript searches an object's prototype chain when a property is not found directly on the object."
  },
  {
    id: "WD-D25",
    question: "What is the result of using call() on a JavaScript function?",
    options: ["Invokes the function with a specified this value and arguments", "Creates a new class", "Converts a function into a Promise", "Delays execution automatically"],
    answer: 0,
    explanation: "call() invokes a function with a specified this value and arguments supplied individually."
  },
  {
    id: "WD-D26",
    question: "How does apply() differ from call()?",
    options: ["apply() accepts arguments as an array-like object", "apply() cannot set this", "call() accepts only arrays", "There is no difference in invocation syntax"],
    answer: 0,
    explanation: "apply() takes arguments as an array or array-like object, whereas call() takes them individually."
  },
  {
    id: "WD-D27",
    question: "What does bind() return?",
    options: ["A new function with a bound this value", "The function's return value immediately", "An HTML element", "A Promise that always resolves"],
    answer: 0,
    explanation: "bind() creates a new function with a specified this value and optionally prefilled arguments."
  },
  {
    id: "WD-D28",
    question: "Which storage mechanism is generally accessible to JavaScript running on the same origin and persists beyond a browser session?",
    options: ["localStorage", "sessionStorage", "Call stack", "Event queue"],
    answer: 0,
    explanation: "localStorage stores origin-scoped data that persists until it is cleared."
  },
  {
    id: "WD-D29",
    question: "What is a major security risk of storing sensitive authentication tokens in localStorage?",
    options: ["They are automatically deleted every minute", "JavaScript running in the origin can access them, including injected scripts", "They cannot store strings", "They are always sent only over HTTPS"],
    answer: 1,
    explanation: "An XSS vulnerability can allow malicious JavaScript to read tokens stored in localStorage."
  },
  {
    id: "WD-D30",
    question: "What is the Same-Origin Policy primarily designed to restrict?",
    options: ["How scripts from one origin interact with resources from another origin", "How CSS selectors are evaluated", "How images are compressed", "How local variables are declared"],
    answer: 0,
    explanation: "The Same-Origin Policy limits interactions between resources from different origins."
  },
  {
    id: "WD-D31",
    question: "Which three components define a web origin?",
    options: ["Path, query, and fragment", "Scheme, hostname, and port", "Username, password, and path", "Method, header, and body"],
    answer: 1,
    explanation: "An origin is defined by the scheme, host, and port."
  },
  {
    id: "WD-D32",
    question: "What is a preflight request in CORS?",
    options: ["An OPTIONS request checking whether a cross-origin request is permitted", "A request sent after a successful upload", "A request that deletes cookies", "A request that bypasses browser security"],
    answer: 0,
    explanation: "Browsers use an OPTIONS preflight request for certain cross-origin requests to check server permissions."
  },
  {
    id: "WD-D33",
    question: "Which security vulnerability occurs when untrusted data is interpreted as executable script in a user's browser?",
    options: ["SQL injection", "Cross-Site Scripting", "DNS spoofing", "Buffer overflow"],
    answer: 1,
    explanation: "Cross-Site Scripting, or XSS, occurs when malicious script executes in a web page."
  },
  {
    id: "WD-D34",
    question: "Which attack tricks a logged-in user's browser into sending an unwanted authenticated request?",
    options: ["CSRF", "DDoS", "Brute force", "Directory traversal"],
    answer: 0,
    explanation: "Cross-Site Request Forgery abuses a user's authenticated browser session to trigger unwanted actions."
  },
  {
    id: "WD-D35",
    question: "Which HTTP response header can help prevent a page from being embedded in an unauthorized frame?",
    options: ["X-Frame-Options", "Content-Length", "Accept-Language", "Cache-Control"],
    answer: 0,
    explanation: "X-Frame-Options can restrict framing and help defend against clickjacking."
  },
  {
    id: "WD-D36",
    question: "What is the purpose of the Strict-Transport-Security response header?",
    options: ["Instruct browsers to use HTTPS for future requests to the site", "Disable JavaScript", "Prevent all cookies", "Enable HTTP compression"],
    answer: 0,
    explanation: "HSTS instructs browsers to access a site using HTTPS for a specified period."
  },
  {
    id: "WD-D37",
    question: "Which HTTP caching header can specify how long a response may be considered fresh?",
    options: ["Cache-Control", "Content-Type", "Origin", "Referer"],
    answer: 0,
    explanation: "Cache-Control directives such as max-age control response freshness."
  },
  {
    id: "WD-D38",
    question: "What is the purpose of an ETag HTTP header?",
    options: ["Identify a specific version of a resource for cache validation", "Encrypt request bodies", "Set the page language", "Create a session automatically"],
    answer: 0,
    explanation: "ETag provides a resource validator that can be used with conditional requests."
  },
  {
    id: "WD-D39",
    question: "Which HTTP request header can be used with an ETag to check whether a resource has changed?",
    options: ["If-None-Match", "Content-Type", "Authorization", "Accept-Encoding"],
    answer: 0,
    explanation: "If-None-Match allows conditional requests based on an entity tag."
  },
  {
    id: "WD-D40",
    question: "What is the purpose of server-side rendering?",
    options: ["Generate HTML on the server before sending it to the browser", "Render CSS only on mobile", "Prevent all JavaScript execution", "Store data only in cookies"],
    answer: 0,
    explanation: "Server-side rendering produces HTML on the server, which can improve initial content availability and SEO."
  },
  {
    id: "WD-D41",
    question: "What is hydration in a server-rendered JavaScript application?",
    options: ["Attaching client-side behavior and event handlers to server-rendered HTML", "Compressing images", "Deleting server-generated HTML", "Encrypting API responses"],
    answer: 0,
    explanation: "Hydration makes server-rendered markup interactive by attaching client-side application behavior."
  },
  {
    id: "WD-D42",
    question: "What is the main purpose of code splitting in frontend applications?",
    options: ["Load code in smaller chunks when needed", "Combine all files into one huge bundle", "Remove all dependencies", "Convert JavaScript into HTML"],
    answer: 0,
    explanation: "Code splitting reduces initial bundle size by loading application code in separate chunks."
  },
  {
    id: "WD-D43",
    question: "Which performance metric measures the time until the largest visible content element is rendered?",
    options: ["CLS", "LCP", "INP", "TTFB"],
    answer: 1,
    explanation: "Largest Contentful Paint measures when the largest content element in the viewport is rendered."
  },
  {
    id: "WD-D44",
    question: "What does Cumulative Layout Shift measure?",
    options: ["Unexpected visual layout movement", "Server response size", "JavaScript execution time only", "Number of HTTP requests"],
    answer: 0,
    explanation: "CLS measures unexpected layout shifts that occur during a page's lifetime."
  },
  {
    id: "WD-D45",
    question: "What does Interaction to Next Paint measure?",
    options: ["Responsiveness to user interactions", "Image download size", "HTML document length", "Database query count"],
    answer: 0,
    explanation: "INP measures interaction responsiveness by assessing the latency of user interactions."
  },
  {
    id: "WD-D46",
    question: "Which technique can reduce repeated expensive calculations during rendering?",
    options: ["Memoization", "Repeated DOM replacement", "Unnecessary polling", "Disabling caching"],
    answer: 0,
    explanation: "Memoization stores previous results so repeated inputs can reuse computed values."
  },
  {
    id: "WD-D47",
    question: "What is the purpose of a Web Worker?",
    options: ["Run JavaScript in a background thread separate from the main UI thread", "Modify the DOM directly from any thread", "Replace the browser engine", "Create CSS animations"],
    answer: 0,
    explanation: "Web Workers run scripts in background threads and communicate with the main thread through messages."
  },
  {
    id: "WD-D48",
    question: "Which browser API observes changes to an element's size?",
    options: ["MutationObserver", "ResizeObserver", "IntersectionObserver", "PerformanceObserver"],
    answer: 1,
    explanation: "ResizeObserver reports changes to an element's content or border box dimensions."
  },
  {
    id: "WD-D49",
    question: "Which browser API detects when an element enters or leaves a viewport or ancestor's visibility region?",
    options: ["ResizeObserver", "MutationObserver", "IntersectionObserver", "StorageObserver"],
    answer: 2,
    explanation: "IntersectionObserver asynchronously observes intersection changes between a target element and a root."
  },
  {
    id: "WD-D50",
    question: "What is the purpose of a service worker in a web application?",
    options: ["Enable capabilities such as offline caching and background processing", "Replace the HTML parser", "Run directly inside the DOM", "Automatically generate CSS"],
    answer: 0,
    explanation: "Service workers run separately from the page and can intercept requests, support caching, and enable offline experiences."
  }
];

const webDevelopmentQuestions = {
  Easy: easy,
  Medium: medium,
  Difficult: difficult
};

export default webDevelopmentQuestions;
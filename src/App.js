
import { useState } from "react";

const curriculum = [
  {
    subject: "Python",
    emoji: "🐍",
    color: "#3572A5",
    description: "Your strongest language — lead with this",
    days: [
      {
        day: "Basics",
        topics: [
          {
            title: "Variables",
            explanation: "Variables store data. Just give it a name and a value. Python figures out the type automatically.",
            code: `name = "Unika"\nage = 21\ngpa = 3.8\nis_student = True\n\nprint(name)  # Unika\nprint(age)   # 21`,
            tip: "No need to declare type like in Java. Python figures it out. This is called dynamic typing."
          },
          {
            title: "Data Types",
            explanation: "The 4 main types you need to know.",
            code: `name = "Unika"      # String (text)\nage = 21            # Integer (whole number)\ngpa = 3.8           # Float (decimal)\nis_student = True   # Boolean (True/False)\n\n# Check type\nprint(type(name))   # <class 'str'>\nprint(type(age))    # <class 'int'>`,
            tip: "Strings always go in quotes. Numbers never do. Booleans are True/False with capital letters in Python."
          },
          {
            title: "If / Else",
            explanation: "Make decisions in your code.",
            code: `age = 20\n\nif age >= 18:\n    print("Adult")\nelse:\n    print("Minor")\n\n# Multiple conditions\nscore = 85\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("C")`,
            tip: "Indentation matters in Python — always use 4 spaces inside if/else. No curly braces like JavaScript."
          },
          {
            title: "For Loops",
            explanation: "Repeat code for each item in a list.",
            code: `fruits = ["apple", "banana", "mango"]\n\nfor fruit in fruits:\n    print(fruit)\n\n# Range loop\nfor i in range(5):\n    print(i)  # 0, 1, 2, 3, 4\n\nfor i in range(1, 6):\n    print(i)  # 1, 2, 3, 4, 5`,
            tip: "range(5) gives 0 to 4. range(1,6) gives 1 to 5. The end number is NOT included."
          },
          {
            title: "Functions",
            explanation: "Reusable blocks of code. Define once, use many times.",
            code: `# Basic function\ndef greet(name):\n    print("Hello " + name)\n\ngreet("Unika")   # Hello Unika\n\n# Function with return\ndef add(a, b):\n    return a + b\n\nresult = add(3, 5)\nprint(result)  # 8`,
            tip: "def means define. Always put a colon after the function signature. return sends a value back."
          },
          {
            title: "Lists",
            explanation: "Store multiple items in one variable.",
            code: `names = ["Unika", "Justin", "Courtney"]\n\nprint(names[0])    # Unika (first item)\nprint(names[-1])   # Courtney (last item)\nprint(len(names))  # 3\n\n# Methods\nnames.append("G2")     # add to end\nnames.remove("Justin") # remove item\nnames.sort()           # alphabetical\nprint(names)`,
            tip: "Lists start at index 0. append() and remove() are the two most used methods."
          },
          {
            title: "Dictionaries",
            explanation: "Key-value pairs. Like a real dictionary — word and its definition.",
            code: `person = {\n    "name": "Unika",\n    "age": 21,\n    "school": "ULM"\n}\n\nprint(person["name"])    # Unika\nprint(person["school"])  # ULM\n\n# Add / update\nperson["major"] = "CS"\n\n# Delete\ndel person["age"]\n\n# Loop\nfor key, value in person.items():\n    print(key, value)`,
            tip: "Dictionaries are everywhere in APIs — JSON responses come back as dictionaries."
          },
          {
            title: "While Loop",
            explanation: "Keep looping while a condition is true.",
            code: `count = 0\n\nwhile count < 5:\n    print(count)\n    count += 1\n\n# prints 0, 1, 2, 3, 4`,
            tip: "Always make sure the condition eventually becomes False or you will loop forever."
          }
        ]
      },
      {
        day: "Intermediate",
        topics: [
          {
            title: "String Methods",
            explanation: "Common operations on strings.",
            code: `s = "Hello Unika"\n\nprint(s.lower())          # hello unika\nprint(s.upper())          # HELLO UNIKA\nprint(s.split())          # ['Hello', 'Unika']\nprint(s.replace("Hello", "Hi"))  # Hi Unika\nprint(len(s))             # 11\nprint(s.strip())          # removes whitespace\nprint("unika" in s)       # True`,
            tip: "These 5 come up in almost every string problem: lower(), upper(), split(), replace(), len()."
          },
          {
            title: "List Comprehension",
            explanation: "A shorter way to create lists. Very Pythonic.",
            code: `# Normal way\nnumbers = []\nfor i in range(5):\n    numbers.append(i * 2)\n\n# List comprehension (same result)\nnumbers = [i * 2 for i in range(5)]\nprint(numbers)  # [0, 2, 4, 6, 8]\n\n# With condition\nevens = [i for i in range(10) if i % 2 == 0]\nprint(evens)  # [0, 2, 4, 6, 8]`,
            tip: "List comprehensions look impressive in interviews. Pattern: [expression for item in list if condition]"
          },
          {
            title: "Try / Except",
            explanation: "Handle errors gracefully so your app doesn't crash.",
            code: `# Without try/except - app crashes\nresult = 10 / 0  # ZeroDivisionError!\n\n# With try/except - handled\ntry:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")\n\n# Catch any error\ntry:\n    data = get_api_data()\nexcept Exception as e:\n    print("Error:", e)`,
            tip: "Always use try/except when calling APIs. Network calls can fail — you need to handle that gracefully."
          },
          {
            title: "File Reading",
            explanation: "Read and write files in Python.",
            code: `# Read a file\nwith open("data.txt", "r") as f:\n    content = f.read()\n    print(content)\n\n# Read line by line\nwith open("data.txt", "r") as f:\n    for line in f:\n        print(line)\n\n# Write to file\nwith open("output.txt", "w") as f:\n    f.write("Hello Unika")`,
            tip: "Always use 'with open' — it automatically closes the file when done."
          },
          {
            title: "APIs with requests",
            explanation: "How Python talks to external APIs — used in Dristi.",
            code: `import requests\n\n# GET request\nresponse = requests.get("https://api.example.com/data")\ndata = response.json()  # parse JSON response\nprint(data)\n\n# POST request (send data)\nresponse = requests.post(\n    "https://api.example.com/analyze",\n    json={"image": "base64_data_here"}\n)\nresult = response.json()\nprint(result)`,
            tip: "This is exactly how Dristi works — Python sends image to OpenAI API using requests and gets description back."
          }
        ]
      },
      {
        day: "Interview Qs",
        topics: [
          {
            title: "FizzBuzz",
            explanation: "Print 1-100. Multiples of 3 → Fizz. Multiples of 5 → Buzz. Both → FizzBuzz.",
            code: `for i in range(1, 101):\n    if i % 3 == 0 and i % 5 == 0:\n        print("FizzBuzz")\n    elif i % 3 == 0:\n        print("Fizz")\n    elif i % 5 == 0:\n        print("Buzz")\n    else:\n        print(i)`,
            tip: "Always check FizzBuzz FIRST before Fizz or Buzz alone. % is the modulo operator — gives the remainder."
          },
          {
            title: "Reverse a String",
            explanation: "Take a string and reverse it.",
            code: `def reverse_string(s):\n    return s[::-1]\n\nprint(reverse_string("Unika"))  # akinu\n\n# What [::-1] means:\n# [start:end:step]\n# step of -1 = go backwards`,
            tip: "[::-1] is Python's shortcut for reversing. Memorize this — it comes up constantly."
          },
          {
            title: "Count Vowels",
            explanation: "Count how many vowels are in a string.",
            code: `def count_vowels(s):\n    count = 0\n    for letter in s.lower():\n        if letter in "aeiou":\n            count += 1\n    return count\n\nprint(count_vowels("Unika"))  # 3\n\n# Shorter version\ndef count_vowels(s):\n    return sum(1 for c in s.lower() if c in "aeiou")`,
            tip: "Always call .lower() first so you catch both U and u as vowels."
          },
          {
            title: "Find Duplicates",
            explanation: "Find items that appear more than once in a list.",
            code: `def find_duplicates(lst):\n    seen = []\n    duplicates = []\n    for item in lst:\n        if item in seen:\n            duplicates.append(item)\n        else:\n            seen.append(item)\n    return duplicates\n\nprint(find_duplicates([1,2,3,2,4,3]))  # [2, 3]`,
            tip: "Keep two lists — one for seen items, one for duplicates. Simple and easy to explain."
          },
          {
            title: "Check Palindrome",
            explanation: "A palindrome reads the same forwards and backwards.",
            code: `def is_palindrome(s):\n    s = s.lower()\n    return s == s[::-1]\n\nprint(is_palindrome("racecar"))  # True\nprint(is_palindrome("Unika"))    # False`,
            tip: "Compare the string to its reverse. If they match it is a palindrome. Simple and clean."
          },
          {
            title: "Find Largest Number",
            explanation: "Find the biggest number in a list.",
            code: `def find_largest(numbers):\n    largest = numbers[0]\n    for num in numbers:\n        if num > largest:\n            largest = num\n    return largest\n\nprint(find_largest([3, 7, 1, 9, 4]))  # 9\n\n# Python shortcut\nprint(max([3, 7, 1, 9, 4]))  # 9`,
            tip: "Show both ways — the manual loop AND the built-in max(). It shows you understand the concept AND Python."
          },
          {
            title: "OOP Basics",
            explanation: "Object Oriented Programming — organizing code into classes and objects.",
            code: `class Dog:\n    def __init__(self, name, breed):\n        self.name = name\n        self.breed = breed\n    \n    def bark(self):\n        return self.name + " says Woof!"\n\n# Create objects\ndog1 = Dog("Rex", "Labrador")\ndog2 = Dog("Buddy", "Poodle")\n\nprint(dog1.bark())  # Rex says Woof!\nprint(dog2.name)    # Buddy`,
            tip: "__init__ is the constructor — runs when you create an object. self refers to the object itself."
          }
        ]
      }
    ]
  },
  {
    subject: "HTML",
    emoji: "🏗️",
    color: "#E44D26",
    description: "Structure of every webpage",
    days: [
      {
        day: "Basics",
        topics: [
          {
            title: "What is HTML?",
            explanation: "HTML is the skeleton of a webpage. It tells the browser what content exists — headings, paragraphs, buttons, images.",
            code: `<!DOCTYPE html>\n<html>\n  <head>\n    <title>My Page</title>\n  </head>\n  <body>\n    <h1>Hello Unika</h1>\n    <p>This is a paragraph</p>\n  </body>\n</html>`,
            tip: "DOCTYPE tells the browser this is HTML5. head = info about page. body = visible content."
          },
          {
            title: "Headings & Paragraphs",
            explanation: "h1 is the biggest heading. h6 is the smallest. p is a paragraph.",
            code: `<h1>Biggest Heading</h1>\n<h2>Second Heading</h2>\n<h3>Third Heading</h3>\n\n<p>This is a paragraph.</p>\n<p>This is another one.</p>\n\n<!-- This is a comment -->\n<br>  <!-- line break -->\n<hr>  <!-- horizontal line -->`,
            tip: "Only use ONE h1 per page. It is the main title. Use h2 and h3 for sections."
          },
          {
            title: "Links & Images",
            explanation: "a tag makes links. img tag shows images.",
            code: `<!-- Link -->\n<a href="https://g2.com">Visit G2</a>\n\n<!-- Open in new tab -->\n<a href="https://g2.com" target="_blank">G2</a>\n\n<!-- Image -->\n<img src="photo.jpg" alt="My photo">\n\n<!-- Image from web -->\n<img src="https://example.com/img.jpg" alt="Description">`,
            tip: "Always add alt text to images. It helps blind users — directly relevant to your Dristi project!"
          },
          {
            title: "Lists",
            explanation: "ul is unordered (bullets). ol is ordered (numbers). li is each item.",
            code: `<!-- Bullet list -->\n<ul>\n  <li>Python</li>\n  <li>JavaScript</li>\n  <li>Flask</li>\n</ul>\n\n<!-- Numbered list -->\n<ol>\n  <li>First step</li>\n  <li>Second step</li>\n  <li>Third step</li>\n</ol>`,
            tip: "ul = unordered (bullets). ol = ordered (numbers). Always put items inside li tags."
          },
          {
            title: "Divs & Spans",
            explanation: "div is a container for grouping elements. span is for inline styling of text.",
            code: `<!-- div groups elements -->\n<div class="card">\n  <h2>Dristi App</h2>\n  <p>AI for blind users</p>\n</div>\n\n<!-- span styles part of text -->\n<p>I won <span style="color:gold">3rd place</span> at Tech Cup</p>`,
            tip: "div is block level — takes full width. span is inline — only as wide as its content."
          },
          {
            title: "Inputs & Buttons",
            explanation: "Input elements collect user data.",
            code: `<!-- Text -->\n<input type="text" placeholder="Your name">\n\n<!-- Email -->\n<input type="email" placeholder="Email">\n\n<!-- Password -->\n<input type="password" placeholder="Password">\n\n<!-- Button -->\n<button type="button">Click Me</button>\n\n<!-- Dropdown -->\n<select>\n  <option>Python</option>\n  <option>JavaScript</option>\n</select>`,
            tip: "In React you handle inputs with state and onChange — not HTML form tags."
          },
          {
            title: "Semantic HTML",
            explanation: "Semantic tags describe what the content IS. Better for accessibility and SEO.",
            code: `<!-- Old way -->\n<div id="header">...</div>\n<div id="nav">...</div>\n<div id="content">...</div>\n\n<!-- Semantic way -->\n<header>Logo and nav</header>\n<nav>Navigation links</nav>\n<main>Main content</main>\n<section>A section</section>\n<article>A blog post</article>\n<footer>Footer info</footer>`,
            tip: "Say: 'Semantic HTML improves accessibility and helps screen readers — which I care about from building Dristi.'"
          }
        ]
      },
      {
        day: "Interview Qs",
        topics: [
          {
            title: "What is the DOM?",
            explanation: "DOM = Document Object Model. The browser turns HTML into a tree of objects that JavaScript can change.",
            code: `<!-- HTML -->\n<p id="message">Hello</p>\n<button id="btn">Click me</button>\n\n<!-- JS changes the DOM -->\n<script>\nconst btn = document.getElementById("btn");\nbtn.addEventListener("click", function() {\n  document.getElementById("message").innerHTML = "Changed!";\n});\n</script>`,
            tip: "Say: 'The DOM is the browser's live representation of the HTML as objects that JavaScript can read and update without reloading the page.'"
          },
          {
            title: "Block vs Inline",
            explanation: "Block elements take full width and start on a new line. Inline elements only take as much space as needed.",
            code: `<!-- Block: full width, new line -->\n<div>Full width</div>\n<p>Full width</p>\n<h1>Full width</h1>\n\n<!-- Inline: only their own size -->\n<span>Inline</span>\n<a href="#">Inline</a>\n<strong>Inline</strong>\n\n<!-- Change with CSS -->\n<style>\n  span { display: block; }\n  div  { display: inline; }\n</style>`,
            tip: "Classic question: 'Difference between div and span?' div is block, span is inline."
          },
          {
            title: "Meta Tags",
            explanation: "Meta tags go in the head and give info about the page to browsers and search engines.",
            code: `<head>\n  <meta charset="UTF-8">\n  <meta name="viewport"\n    content="width=device-width, initial-scale=1.0">\n  <meta name="description"\n    content="G2 software reviews">\n  <title>G2 - Software Reviews</title>\n</head>`,
            tip: "The viewport meta tag makes websites mobile friendly. Always include it."
          },
          {
            title: "data- Attributes",
            explanation: "Custom attributes to store extra data on HTML elements.",
            code: `<button data-user-id="123" data-role="admin">\n  Click Me\n</button>\n\n<script>\nconst btn = document.querySelector("button");\nconsole.log(btn.dataset.userId); // 123\nconsole.log(btn.dataset.role);   // admin\n</script>`,
            tip: "data- attributes let you attach data to elements without extra JavaScript variables."
          }
        ]
      }
    ]
  },
  {
    subject: "CSS",
    emoji: "🎨",
    color: "#264DE4",
    description: "Styling and layout of webpages",
    days: [
      {
        day: "Basics",
        topics: [
          {
            title: "What is CSS?",
            explanation: "CSS makes websites look good. Colors, fonts, spacing, layout — all CSS. Without it a webpage is just plain black text.",
            code: `/* 1. Inline (on element) */\n<p style="color: red;">Red text</p>\n\n/* 2. Internal (in head) */\n<style>\n  p { color: blue; }\n</style>\n\n/* 3. External file - best way */\n<link rel="stylesheet" href="style.css">`,
            tip: "Always use external CSS in real projects. Inline CSS is messy and hard to maintain."
          },
          {
            title: "Selectors",
            explanation: "Selectors target which HTML elements you want to style.",
            code: `/* Element */\np { color: blue; }\n\n/* Class (dot) - reusable */\n.card { background: white; }\n\n/* ID (hash) - unique */\n#header { font-size: 24px; }\n\n/* Multiple */\nh1, h2, h3 { font-family: Arial; }\n\n/* Descendant */\n.card p { font-size: 14px; }`,
            tip: "Classes (.) are reusable on many elements. IDs (#) should be unique — one per page."
          },
          {
            title: "Colors & Text",
            explanation: "Ways to set colors and style text.",
            code: `p {\n  color: red;\n  background-color: #f5f5f5;\n  \n  /* Color formats */\n  color: #FF0000;         /* hex */\n  color: rgb(255, 0, 0);  /* rgb */\n  \n  /* Text */\n  font-size: 16px;\n  font-weight: bold;\n  font-family: Arial;\n  text-align: center;\n  text-decoration: underline;\n  line-height: 1.6;\n}`,
            tip: "px = fixed size. em and rem = relative (better for responsive design)."
          },
          {
            title: "Box Model",
            explanation: "Every element is a box: content, padding, border, margin from inside out.",
            code: `.box {\n  width: 200px;\n  height: 100px;\n  \n  /* Inside the border */\n  padding: 20px;\n  \n  /* The border itself */\n  border: 2px solid black;\n  \n  /* Outside the border */\n  margin: 10px;\n  \n  /* Shorthand: top right bottom left */\n  padding: 10px 20px 10px 20px;\n  margin: 5px 10px;\n}`,
            tip: "Most asked CSS question: 'Explain the box model.' Say: content → padding → border → margin."
          },
          {
            title: "Flexbox",
            explanation: "The easiest way to lay out elements in a row or column. Used in almost every modern website.",
            code: `.container {\n  display: flex;\n  \n  /* Direction */\n  flex-direction: row;    /* left to right */\n  flex-direction: column; /* top to bottom */\n  \n  /* Horizontal spacing */\n  justify-content: center;\n  justify-content: space-between;\n  \n  /* Vertical alignment */\n  align-items: center;\n  \n  flex-wrap: wrap;\n  gap: 16px;\n}`,
            tip: "justify-content = horizontal. align-items = vertical. Memorize these two."
          },
          {
            title: "Positioning",
            explanation: "Controls where elements sit on the page.",
            code: `.box {\n  position: static;    /* default */\n  \n  position: relative;  /* offset from normal */\n  top: 10px;\n  \n  position: absolute;  /* relative to parent */\n  top: 0;\n  right: 0;\n  \n  position: fixed;     /* stays on screen */\n  bottom: 20px;\n  \n  position: sticky;    /* sticks when scrolling */\n  top: 0;\n}`,
            tip: "absolute = relative to parent. fixed = relative to screen. sticky stays visible on scroll."
          },
          {
            title: "Display",
            explanation: "Controls how an element is shown on the page.",
            code: `.box {\n  display: block;        /* full width, new line */\n  display: inline;       /* same line, no sizing */\n  display: inline-block; /* same line with sizing */\n  display: none;         /* completely hidden */\n  display: flex;         /* flexbox */\n  display: grid;         /* grid */\n}\n\n.ghost {\n  visibility: hidden; /* hidden but keeps space */\n}`,
            tip: "display:none removes element. visibility:hidden hides it but keeps the space."
          }
        ]
      },
      {
        day: "Interview Qs",
        topics: [
          {
            title: "Specificity",
            explanation: "When multiple rules target the same element, the more specific one wins.",
            code: `/* Order: lowest to highest */\n\n/* 1. Element */\np { color: blue; }\n\n/* 2. Class */\n.text { color: green; }\n\n/* 3. ID */\n#main { color: red; }\n\n/* 4. Inline style wins */\n<p style="color: purple;">\n\n/* 5. !important = nuclear */\np { color: orange !important; }`,
            tip: "Say: 'Inline > ID > Class > Element. !important overrides everything but should be avoided in production.'"
          },
          {
            title: "Responsive Design",
            explanation: "Making websites look good on all screen sizes.",
            code: `/* Mobile first */\n.container {\n  width: 100%;\n  font-size: 14px;\n}\n\n/* Tablet */\n@media (min-width: 768px) {\n  .container {\n    width: 750px;\n    font-size: 16px;\n  }\n}\n\n/* Desktop */\n@media (min-width: 1024px) {\n  .container {\n    width: 960px;\n  }\n}`,
            tip: "Always code mobile-first then scale up. @media queries change styles based on screen width."
          },
          {
            title: "CSS Variables",
            explanation: "Store values in variables — change once, updates everywhere.",
            code: `/* Define in :root */\n:root {\n  --primary: #6C63FF;\n  --font-size: 16px;\n  --spacing: 8px;\n}\n\n/* Use anywhere */\n.button {\n  background: var(--primary);\n  font-size: var(--font-size);\n  padding: var(--spacing);\n}\n\n.card {\n  border: 1px solid var(--primary);\n}`,
            tip: "CSS variables make theming easy. One change in :root updates every element using that variable."
          },
          {
            title: "Pseudo-classes",
            explanation: "Style elements based on their state.",
            code: `button:hover {\n  background: darkblue;\n}\n\nbutton:active {\n  transform: scale(0.95);\n}\n\nli:first-child {\n  font-weight: bold;\n}\n\nli:last-child {\n  border: none;\n}\n\ntr:nth-child(even) {\n  background: #f5f5f5;\n}`,
            tip: ":hover is most common. Know :hover, :active, :first-child, :last-child for interviews."
          }
        ]
      }
    ]
  },
  {
    subject: "JavaScript",
    emoji: "⚡",
    color: "#c49a00",
    description: "Makes websites interactive",
    days: [
      {
        day: "Basics",
        topics: [
          {
            title: "Variables",
            explanation: "Three ways to declare variables. const and let are modern. var is old — avoid it.",
            code: `// const - cannot reassign\nconst name = "Unika";\n\n// let - can reassign\nlet age = 21;\nage = 22; // ok\n\n// var - old, avoid\nvar school = "ULM";\n\n// Types\nconst text = "hello";   // String\nconst num = 42;         // Number\nconst flag = true;      // Boolean\nconst empty = null;     // Null\nlet notSet;             // Undefined`,
            tip: "Use const by default. Use let when you need to reassign. Never use var."
          },
          {
            title: "Functions",
            explanation: "Three ways to write functions. Arrow functions are used everywhere in React.",
            code: `// Regular\nfunction greet(name) {\n  return "Hello " + name;\n}\n\n// Arrow function\nconst greet = (name) => {\n  return "Hello " + name;\n};\n\n// Arrow shortcut (one line)\nconst greet = name => "Hello " + name;\n\nconsole.log(greet("Unika")); // Hello Unika`,
            tip: "Arrow functions are used constantly in React. Get very comfortable with the shorthand."
          },
          {
            title: "Arrays",
            explanation: "Store multiple values. Same concept as Python lists.",
            code: `const fruits = ["apple", "banana", "mango"];\n\nconsole.log(fruits[0]);     // apple\nconsole.log(fruits.length); // 3\n\n// Add / remove\nfruits.push("grape");   // add to end\nfruits.pop();           // remove from end\n\n// Loop\nfruits.forEach(fruit => {\n  console.log(fruit);\n});`,
            tip: "push() adds to end. pop() removes from end. forEach() loops — used constantly in React."
          },
          {
            title: "Objects",
            explanation: "Key-value pairs. Same concept as Python dictionaries.",
            code: `const person = {\n  name: "Unika",\n  age: 21,\n  school: "ULM"\n};\n\nconsole.log(person.name);      // Unika\nconsole.log(person["school"]); // ULM\n\nperson.major = "CS"; // add\ndelete person.age;   // delete\n\nObject.keys(person).forEach(key => {\n  console.log(key, person[key]);\n});`,
            tip: "Objects are everywhere. API responses come back as JSON which is basically objects."
          },
          {
            title: "map / filter / reduce",
            explanation: "The 3 most important array methods. Know these cold.",
            code: `const nums = [1, 2, 3, 4, 5];\n\n// MAP - transform each item\nconst doubled = nums.map(n => n * 2);\nconsole.log(doubled); // [2, 4, 6, 8, 10]\n\n// FILTER - keep items that pass test\nconst evens = nums.filter(n => n % 2 === 0);\nconsole.log(evens); // [2, 4]\n\n// REDUCE - boil down to one value\nconst total = nums.reduce((sum, n) => sum + n, 0);\nconsole.log(total); // 15`,
            tip: "map, filter, reduce are THE most asked JavaScript interview questions. Know all three."
          },
          {
            title: "DOM Manipulation",
            explanation: "JavaScript changing the HTML on the page in real time.",
            code: `const el = document.getElementById("title");\nconst els = document.querySelectorAll(".card");\n\n// Change content\nel.innerHTML = "New Title";\nel.textContent = "New Title";\n\n// Style\nel.style.color = "red";\n\n// Classes\nel.classList.add("active");\nel.classList.remove("active");\nel.classList.toggle("active");\n\n// Create element\nconst div = document.createElement("div");\ndiv.textContent = "New";\ndocument.body.appendChild(div);`,
            tip: "querySelector is more flexible than getElementById. Use it for everything."
          },
          {
            title: "Events",
            explanation: "Reacting to user actions — clicks, typing, hovering.",
            code: `const btn = document.getElementById("btn");\n\n// Click\nbtn.addEventListener("click", () => {\n  console.log("Clicked!");\n});\n\n// Prevent default\nbtn.addEventListener("click", (e) => {\n  e.preventDefault();\n});\n\n// Common events:\n// click, dblclick, mouseover\n// keydown, keyup\n// change, input, focus, blur`,
            tip: "addEventListener is the modern way. Know click, keydown, and change for interviews."
          }
        ]
      },
      {
        day: "Intermediate",
        topics: [
          {
            title: "Async / Await",
            explanation: "Handle slow operations like API calls without freezing the page.",
            code: `// Old way - Promises\nfetch("https://api.g2.com/data")\n  .then(res => res.json())\n  .then(data => console.log(data))\n  .catch(err => console.log(err));\n\n// Modern - async/await\nasync function getData() {\n  try {\n    const res = await fetch("https://api.g2.com/data");\n    const data = await res.json();\n    console.log(data);\n  } catch (err) {\n    console.log("Error:", err);\n  }\n}`,
            tip: "async/await is just cleaner Promises. Always wrap in try/catch to handle errors."
          },
          {
            title: "Destructuring",
            explanation: "Pull values out of objects and arrays cleanly. Everywhere in React.",
            code: `// Object\nconst person = { name: "Unika", age: 21 };\nconst { name, age } = person;\nconsole.log(name); // Unika\n\n// Array\nconst colors = ["red", "green", "blue"];\nconst [first, second] = colors;\nconsole.log(first); // red\n\n// In function params\nfunction greet({ name, age }) {\n  console.log(name + " is " + age);\n}\ngreet(person);`,
            tip: "Destructuring is in almost every React component. Get very comfortable with it."
          },
          {
            title: "Spread & Rest",
            explanation: "Spread (...) expands. Rest (...) collects.",
            code: `// SPREAD\nconst a = [1, 2, 3];\nconst b = [4, 5, 6];\nconst all = [...a, ...b]; // [1,2,3,4,5,6]\n\n// Copy and add to object\nconst user = { name: "Unika" };\nconst updated = { ...user, age: 21 };\n\n// REST\nfunction sum(...nums) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nconsole.log(sum(1, 2, 3, 4)); // 10`,
            tip: "Spread is used constantly in React to copy state without mutating the original object."
          }
        ]
      },
      {
        day: "Interview Qs",
        topics: [
          {
            title: "var vs let vs const",
            explanation: "Classic interview question. Know the differences cold.",
            code: `// var - function scoped, can redeclare\nvar x = 1;\nvar x = 2; // allowed but bad\n\n// let - block scoped, can reassign\nlet y = 1;\ny = 2; // ok\n\n// const - block scoped, no reassign\nconst z = 1;\n// z = 2; // ERROR\n\n// Scope\nif (true) {\n  var a = "var";   // leaks outside!\n  let b = "let";   // stays inside\n}\nconsole.log(a); // "var"\n// console.log(b); // ERROR`,
            tip: "Say: 'Use const by default, let when reassigning, never var — it leaks out of blocks.'"
          },
          {
            title: "== vs ===",
            explanation: "== checks value only. === checks value AND type. Always use ===.",
            code: `// == loose\nconsole.log(1 == "1");   // true\nconsole.log(0 == false); // true\n\n// === strict\nconsole.log(1 === "1");   // false\nconsole.log(0 === false); // false\nconsole.log(1 === 1);     // true\n\n// Always use ===\nif (age === 21) { // correct\nif (age == 21)  { // avoid`,
            tip: "Always use ===. This is a classic gotcha — interviewers love asking it."
          },
          {
            title: "Closures",
            explanation: "A function that remembers variables from its outer scope.",
            code: `function makeCounter() {\n  let count = 0;\n  \n  return function() {\n    count++;\n    return count;\n  };\n}\n\nconst counter = makeCounter();\nconsole.log(counter()); // 1\nconsole.log(counter()); // 2\nconsole.log(counter()); // 3`,
            tip: "Top interview question. Say: 'A closure is a function that remembers variables from its outer scope even after that scope has finished running.'"
          },
          {
            title: "null vs undefined",
            explanation: "Both mean no value but in different ways.",
            code: `// undefined - declared, no value\nlet name;\nconsole.log(name); // undefined\n\n// null - intentionally empty\nlet user = null;\nconsole.log(user); // null\n\n// Type check\nconsole.log(typeof undefined); // "undefined"\nconsole.log(typeof null);      // "object" JS bug!\n\n// Catch both\nif (value == null) {\n  // catches null AND undefined\n}`,
            tip: "undefined = forgot to assign. null = intentionally empty. typeof null = 'object' is a famous JS bug."
          },
          {
            title: "Coding Problems",
            explanation: "Common problems you might be asked to solve live.",
            code: `// 1. Reverse a string\nconst reverse = s => s.split("").reverse().join("");\nconsole.log(reverse("Unika")); // akinu\n\n// 2. Check palindrome\nconst isPalin = s => s === s.split("").reverse().join("");\nconsole.log(isPalin("racecar")); // true\n\n// 3. Find duplicates\nconst dups = arr => arr.filter(\n  (item, i) => arr.indexOf(item) !== i\n);\nconsole.log(dups([1,2,2,3,3])); // [2,3]\n\n// 4. Sum array\nconst sum = arr => arr.reduce((a, b) => a + b, 0);\nconsole.log(sum([1,2,3,4,5])); // 15`,
            tip: "String problems: split('') → array methods → join('') back. This pattern solves most string problems in JS."
          }
        ]
      }
    ]
  }
];

export default function FullStudyGuide() {
  const [activeSubject, setActiveSubject] = useState(0);
  const [activeDay, setActiveDay] = useState(0);
  const [activeTopic, setActiveTopic] = useState(0);
  const [showTip, setShowTip] = useState(false);

  const subject = curriculum[activeSubject];
  const day = subject.days[activeDay];
  const topic = day.topics[activeTopic];

  const handleSubject = i => { setActiveSubject(i); setActiveDay(0); setActiveTopic(0); setShowTip(false); };
  const handleDay = i => { setActiveDay(i); setActiveTopic(0); setShowTip(false); };
  const handleTopic = i => { setActiveTopic(i); setShowTip(false); };

  const next = () => {
    if (activeTopic < day.topics.length - 1) { setActiveTopic(activeTopic + 1); setShowTip(false); }
    else if (activeDay < subject.days.length - 1) { setActiveDay(activeDay + 1); setActiveTopic(0); setShowTip(false); }
  };

  const prev = () => {
    if (activeTopic > 0) { setActiveTopic(activeTopic - 1); setShowTip(false); }
    else if (activeDay > 0) { setActiveDay(activeDay - 1); setActiveTopic(subject.days[activeDay - 1].topics.length - 1); setShowTip(false); }
  };

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 720, margin: "0 auto", padding: 16 }}>
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <h1 style={{ fontSize: 21, fontWeight: 800, margin: 0 }}>💻 Unika's Complete Interview Study Guide</h1>
        <p style={{ color: "#666", margin: "4px 0 0", fontSize: 13 }}>Python · HTML · CSS · JavaScript</p>
      </div>

      {/* Subject tabs */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, marginBottom: 20 }}>
        {curriculum.map((s, i) => (
          <button key={i} onClick={() => handleSubject(i)}
            style={{ padding: "10px 4px", borderRadius: 10, border: "none", cursor: "pointer",
              background: activeSubject === i ? s.color : "#f0f0f0",
              color: activeSubject === i ? "white" : "#555",
              fontWeight: 700, fontSize: 13 }}>
            {s.emoji} {s.subject}
          </button>
        ))}
      </div>

      {/* Header */}
      <div style={{ background: subject.color, borderRadius: 12, padding: "14px 18px", marginBottom: 16, color: "white" }}>
        <div style={{ fontSize: 12, opacity: 0.85 }}>{subject.description}</div>
        <div style={{ fontSize: 18, fontWeight: 800 }}>{subject.emoji} {subject.subject}</div>
        <div style={{ fontSize: 12, opacity: 0.8, marginTop: 2 }}>{subject.days.length} sections · {subject.days.reduce((a, d) => a + d.topics.length, 0)} topics</div>
      </div>

      {/* Section tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        {subject.days.map((d, i) => (
          <button key={i} onClick={() => handleDay(i)}
            style={{ padding: "7px 14px", borderRadius: 20, border: "none", cursor: "pointer",
              background: activeDay === i ? subject.color : "#f0f0f0",
              color: activeDay === i ? "white" : "#555",
              fontWeight: activeDay === i ? 700 : 400, fontSize: 13 }}>
            {d.day}
          </button>
        ))}
      </div>

      {/* Topic pills */}
      <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginBottom: 16 }}>
        {day.topics.map((t, i) => (
          <button key={i} onClick={() => handleTopic(i)}
            style={{ padding: "5px 11px", borderRadius: 16,
              border: `2px solid ${activeTopic === i ? subject.color : "#ddd"}`,
              background: activeTopic === i ? subject.color + "18" : "white",
              color: activeTopic === i ? subject.color : "#555",
              fontWeight: activeTopic === i ? 700 : 400, cursor: "pointer", fontSize: 12 }}>
            {t.title}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ background: "white", border: "1px solid #eee", borderRadius: 12, padding: 20, marginBottom: 16 }}>
        <h2 style={{ margin: "0 0 8px", fontSize: 17, color: subject.color }}>{topic.title}</h2>
        <p style={{ margin: "0 0 14px", color: "#555", lineHeight: 1.6, fontSize: 14 }}>{topic.explanation}</p>

        <div style={{ background: "#1e1e2e", borderRadius: 8, padding: 14, marginBottom: 14 }}>
          <pre style={{ margin: 0, color: "#cdd6f4", fontSize: 12, lineHeight: 1.7, overflowX: "auto", whiteSpace: "pre-wrap" }}>
            {topic.code}
          </pre>
        </div>

        <button onClick={() => setShowTip(!showTip)}
          style={{ background: showTip ? subject.color : "white",
            color: showTip ? "white" : subject.color,
            border: `2px solid ${subject.color}`, borderRadius: 8, padding: "8px 16px",
            cursor: "pointer", fontWeight: 600, fontSize: 13 }}>
          {showTip ? "Hide Tip" : "💡 Show Interview Tip"}
        </button>

        {showTip && (
          <div style={{ marginTop: 12, background: "#fffbea", border: "1px solid #f0d060",
            borderRadius: 8, padding: 12, color: "#333", fontSize: 13, lineHeight: 1.5 }}>
            💡 <strong>Interview Tip:</strong> {topic.tip}
          </div>
        )}
      </div>

      {/* Nav */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button onClick={prev}
          style={{ padding: "10px 20px", borderRadius: 8, border: "1px solid #ddd",
            background: "white", cursor: "pointer", fontWeight: 600, color: "#555", fontSize: 13 }}>
          ← Prev
        </button>
        <span style={{ color: "#999", fontSize: 13 }}>{activeTopic + 1} / {day.topics.length}</span>
        <button onClick={next}
          style={{ padding: "10px 20px", borderRadius: 8, border: "none",
            background: subject.color, color: "white", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>
          Next →
        </button>
      </div>
    </div>
  );
}
export const curriculum = [
  {
    id: 'day1',
    title: 'Day 1: Execution Context & Architecture',
    description: 'Understand how JavaScript runs under the hood.',
    subPages: [
      {
        id: 'd1-p1',
        title: 'The JS Engines (V8 & SpiderMonkey)',
        content: `
Full-Stack Learning Path! To master JavaScript, you must first understand where it lives and breathes: the **JavaScript Engine**.

### What is a JavaScript Engine?
JavaScript is a high-level, human-readable language. Computers don't understand it directly; they only speak binary (0s and 1s). A JavaScript Engine is a sophisticated program (often written in C++) that translates your JS code into machine code that the processor can execute.

- **V8**: Developed by Google, powers Chrome and Node.js.
- **SpiderMonkey**: Developed by Mozilla, powers Firefox.
- **JavaScriptCore**: Powers Safari.

### How it Works (The Pipeline)
1. **Parser**: Reads your script and creates an Abstract Syntax Tree (AST).
2. **Interpreter (Ignition in V8)**: Quickly translates AST into unoptimized bytecode to start execution immediately.
3. **Compiler (TurboFan in V8)**: Takes hot (frequently executed) bytecode and optimizes it into native machine code for maximum speed.

This dual-approach (Interpreter + Compiler) is called **Just-In-Time (JIT) Compilation**.
`,
        questions: [
          {
            question: "Which JS engine powers Google Chrome and Node.js?",
            options: ["SpiderMonkey", "V8", "JavaScriptCore", "Chakra"],
            answerIndex: 1,
            explanation: "V8 is the Google-developed open-source JavaScript engine used in Chrome and Node.js."
          },
          {
            question: "What is the primary role of a JavaScript Engine?",
            options: ["To style web pages", "To translate JS code into machine code", "To connect to databases", "To write C++ programs"],
            answerIndex: 1,
            explanation: "JS engines compile human-readable JavaScript into binary machine code that the CPU can execute."
          },
          {
            question: "What does JIT stand for in the context of JS execution?",
            options: ["Just-In-Time", "JavaScript-In-Testing", "Jump-Into-Text", "Join-Inner-Thread"],
            answerIndex: 0,
            explanation: "JIT stands for Just-In-Time compilation, combining the fast startup of an interpreter with the high performance of a compiler."
          },
          {
            question: "Which component in V8 generates the unoptimized bytecode?",
            options: ["TurboFan", "The Parser", "Ignition", "The Heap"],
            answerIndex: 2,
            explanation: "Ignition is V8's interpreter that generates and executes bytecode."
          },
          {
            question: "What is the very first step the engine takes when it receives JS text?",
            options: ["Compiles to machine code", "Runs the code", "Generates an AST (Abstract Syntax Tree)", "Allocates memory in the heap"],
            answerIndex: 2,
            explanation: "The Parser first reads the code and converts it into an Abstract Syntax Tree (AST)."
          }
        ]
      },
      {
        id: 'd1-p2',
        title: 'System vs. Sandbox',
        content: `
JavaScript runs in different environments. The two most common are the **Browser** and **Node.js**.

### The Browser Sandbox
When JS runs in a browser (like Chrome), it operates inside a **Sandbox**.
- **Security First**: The browser heavily restricts what JS can do.
- **No File Access**: A web page cannot secretly read your \`C:/Passwords.txt\` file.
- **APIs Provided**: It provides Web APIs like \`DOM\` (to manipulate HTML), \`fetch\` (to make network requests), and \`setTimeout\`.

### Node.js: Unrestricted System Access
Node.js took the V8 engine *out* of the browser and wrapped it in C++ bindings to the operating system.
- **System Level**: Node.js has full access to the underlying OS.
- **fs Module**: You can read, write, and delete files on the hard drive.
- **Network Layers**: You can create fully-fledged HTTP servers.
- **No DOM**: Node.js does not have a \`window\` or \`document\` object because there is no graphical browser.
`,
        questions: [
          {
            question: "Why can't JavaScript running in a browser delete a file on your hard drive?",
            options: ["Because JS is not powerful enough", "Because it operates in a restricted Sandbox", "Because it lacks the fs keyword", "Because the V8 engine prevents it"],
            answerIndex: 1,
            explanation: "Browsers enforce a Sandbox security model to prevent malicious websites from accessing your local system."
          },
          {
            question: "Which of the following is available in Node.js but NOT in the browser?",
            options: ["The 'fs' (file system) module", "The 'window' object", "The 'document' object", "The 'Math' object"],
            answerIndex: 0,
            explanation: "Node.js provides the 'fs' module to interact with the file system. 'window' and 'document' are browser-specific."
          },
          {
            question: "Which of the following is available in the Browser but NOT in Node.js?",
            options: ["setTimeout", "Math.random()", "The DOM (document object)", "Variables"],
            answerIndex: 2,
            explanation: "The Document Object Model (DOM) is a browser API used to manipulate HTML elements."
          },
          {
            question: "What allowed JavaScript to run outside the browser?",
            options: ["SpiderMonkey", "Node.js", "React", "HTML5"],
            answerIndex: 1,
            explanation: "Node.js wrapped the V8 engine with C++ bindings, allowing JS to run on servers and access OS APIs."
          },
          {
            question: "What does 'OS' stand for in this context?",
            options: ["Operating System", "Open Source", "Object System", "Overhead Storage"],
            answerIndex: 0,
            explanation: "OS stands for Operating System (like Windows, macOS, or Linux)."
          }
        ]
      }
    ]
  },
  {
    id: 'day2',
    title: 'Day 2: Data Types & Memory',
    description: 'Stack vs Heap, Primitives vs Objects, and Scope mechanics.',
    subPages: [
      {
        id: 'd2-p1',
        title: 'Primitives vs Non-Primitives',
        content: `
JavaScript categorizes data into two main types: **Primitives** and **Non-Primitives** (Objects). This distinction fundamentally changes how data is stored in memory.

### Primitive Types
Primitives are simple, immutable values.
- Types: \`String\`, \`Number\`, \`Boolean\`, \`Undefined\`, \`Null\`, \`Symbol\`, \`BigInt\`.
- **Storage**: They are stored directly in the **Call Stack**.
- **Immutability**: You cannot change a primitive value; you can only reassign the variable.
- **Value Assignment**: When you copy a primitive, you create a brand new independent copy.

\`\`\`javascript
let a = 10;
let b = a; // b gets a copy of the value 10
a = 20;
console.log(b); // Still outputs 10
\`\`\`

### Non-Primitive Types
Non-primitives are complex, mutable entities.
- Types: \`Object\`, \`Array\`, \`Function\`.
- **Storage**: The actual data is stored in the **Heap** (a large, unstructured memory pool). The variable in the Stack only holds a **Reference** (a memory address) pointing to the Heap.
- **Reference Assignment**: When you copy an object, you are only copying the *reference*. Both variables point to the same data.

\`\`\`javascript
let obj1 = { name: "Alice" };
let obj2 = obj1; // Copies the REFERENCE, not the object
obj2.name = "Bob";
console.log(obj1.name); // Outputs "Bob"! They share the same data.
\`\`\`
`,
        questions: [
          {
            question: "Where are Primitive values typically stored?",
            options: ["The Heap", "The Call Stack", "The Hard Drive", "The Web API"],
            answerIndex: 1,
            explanation: "Primitives are stored directly in the Call Stack because their size is fixed and known."
          },
          {
            question: "What happens when you assign one object to another variable (e.g., let a = b)?",
            options: ["A deep clone is created", "The object is moved to the Stack", "The memory reference is copied", "An error is thrown"],
            answerIndex: 2,
            explanation: "Objects are assigned by reference. Both variables point to the same location in the Heap."
          },
          {
            question: "Which of the following is a Primitive type?",
            options: ["Array", "Object", "Function", "Boolean"],
            answerIndex: 3,
            explanation: "Boolean is a primitive type, alongside String, Number, Null, Undefined, etc."
          },
          {
            question: "True or False: Primitive values are mutable (can be changed).",
            options: ["True", "False", "Only Strings", "Only Numbers"],
            answerIndex: 1,
            explanation: "False. Primitives are immutable. Reassigning a variable creates a new primitive value."
          },
          {
            question: "Where is the actual data of an Object stored?",
            options: ["The Call Stack", "The Event Loop", "The Heap", "The OS"],
            answerIndex: 2,
            explanation: "Objects are stored in the memory Heap because their size can dynamically grow or shrink."
          }
        ]
      },
      {
        id: 'd2-p2',
        title: 'Scope Mechanics',
        content: `
**Scope** defines the accessibility or visibility of variables. If a variable is out of scope, your code cannot access it.

### Global Scope
Variables declared outside any function or block live in the Global Scope.
- **Danger**: Global variables can be overwritten by any script on the page. This leads to bugs.

### Function Scope (var)
Before ES6 (2015), JavaScript only had \`var\`.
- \`var\` is **function-scoped**. It is contained within the function it was declared in.
- It ignores block-level structures like \`if\` statements or \`for\` loops!

\`\`\`javascript
if (true) {
  var leak = "I leaked out!";
}
console.log(leak); // Works! "I leaked out!"
\`\`\`

### Block Scope (let, const)
ES6 introduced \`let\` and \`const\`. They are **block-scoped**.
- A block is anything between curly braces \`{}\`.
- They do not leak outside of \`if\` statements or loops.

\`\`\`javascript
if (true) {
  let secure = "I am safe";
}
// console.log(secure); // ReferenceError: secure is not defined
\`\`\`
`,
        questions: [
          {
            question: "What type of scoping does 'var' use?",
            options: ["Block scope", "Function scope", "Global scope only", "Module scope"],
            answerIndex: 1,
            explanation: "'var' is function-scoped. It is only restricted by function boundaries, not blocks."
          },
          {
            question: "Which keywords provide block-scoping?",
            options: ["var and let", "let and const", "var and const", "only let"],
            answerIndex: 1,
            explanation: "ES6 introduced 'let' and 'const' which are restricted by block boundaries {}."
          },
          {
            question: "What is the problem with global variables?",
            options: ["They are too slow", "They cannot hold objects", "They can be accidentally overwritten by other parts of the code", "They delete themselves"],
            answerIndex: 2,
            explanation: "Global namespace pollution can cause unpredictable bugs when scripts overwrite each other's variables."
          },
          {
            question: "Will 'let x = 10;' inside a for-loop leak outside the loop?",
            options: ["Yes", "No", "Only if it is greater than 0", "Only in Node.js"],
            answerIndex: 1,
            explanation: "No. 'let' is block-scoped, so it only exists within the curly braces of the for-loop."
          },
          {
            question: "Which keyword should be your default choice for declaring variables that won't be reassigned?",
            options: ["var", "let", "const", "global"],
            answerIndex: 2,
            explanation: "Use 'const' by default to ensure the variable reference cannot be accidentally reassigned."
          }
        ]
      }
    ]
  },
  {
    id: 'day3',
    title: 'Day 3: Logic & Coercion',
    description: 'Strict mode, Type conversion, and Binary logic.',
    subPages: [
      {
        id: 'd3-p1',
        title: 'Strict Mode & Type Coercion',
        content: `
JavaScript was originally designed to be very forgiving. If you made a mistake, it would try to guess what you meant rather than crash. This is often bad for large applications.

### Strict Mode
Adding \`"use strict";\` at the top of a file or function enables Strict Mode.
- It catches silent errors and turns them into throw errors.
- It prevents you from accidentally creating global variables by omitting \`let\` or \`const\`.

\`\`\`javascript
"use strict";
mistake = 10; // ReferenceError: mistake is not defined
\`\`\`

### Type Coercion (== vs ===)
JavaScript sometimes automatically converts types (Type Coercion).
- **Loose Equality (\`==\`)**: Converts types before comparing.
  - \`"5" == 5\` is \`true\`.
  - \`false == 0\` is \`true\`.
  - \`null == undefined\` is \`true\`.
- **Strict Equality (\`===\`)**: Checks both **Value** and **Type**. No conversion happens.
  - \`"5" === 5\` is \`false\`.

**Best Practice**: Always use \`===\` to avoid unpredictable coercion bugs.
`,
        questions: [
          {
            question: "How do you enable strict mode?",
            options: ["enable strict;", "strict = true;", "\"use strict\";", "use(strict);"],
            answerIndex: 2,
            explanation: "The string directive \"use strict\"; placed at the top of a scope enables strict mode."
          },
          {
            question: "What does '10' == 10 evaluate to?",
            options: ["false", "true", "TypeError", "undefined"],
            answerIndex: 1,
            explanation: "Loose equality (==) coerces the string '10' into the number 10 before comparing, resulting in true."
          },
          {
            question: "What does '10' === 10 evaluate to?",
            options: ["false", "true", "TypeError", "undefined"],
            answerIndex: 0,
            explanation: "Strict equality (===) checks both type and value. String !== Number, so it is false."
          },
          {
            question: "Which comparison is true due to a historical JS quirk?",
            options: ["null === undefined", "null == undefined", "null == 0", "undefined == 0"],
            answerIndex: 1,
            explanation: "null and undefined are loosely equal to each other, but strictly not equal."
          },
          {
            question: "What happens in strict mode if you assign a value to an undeclared variable?",
            options: ["It becomes a global variable", "It is ignored", "It throws a ReferenceError", "It is set to null"],
            answerIndex: 2,
            explanation: "Strict mode prevents accidental global leaks by throwing an error if you forget 'let'/'const'."
          }
        ]
      },
      {
        id: 'd3-p2',
        title: 'Binary Pitfalls & Bitwise Operators',
        content: `
JavaScript represents all numbers as IEEE 754 double-precision floats. This leads to a famous anomaly.

### The IEEE 754 Anomaly
Computers operate in binary (base-2). Some fractions like \`0.1\` (in base-10) result in repeating, infinite fractions in binary (like 1/3 does in decimal).
Because memory is finite, the computer rounds the binary number, leading to tiny precision errors.

\`\`\`javascript
console.log(0.1 + 0.2); // Outputs: 0.30000000000000004
console.log((0.1 + 0.2) === 0.3); // false!
\`\`\`

### Logical Operators
- **AND (\`&&\`)**: Returns the first falsy value, or the last truthy value.
- **OR (\`||\`)**: Returns the first truthy value, or the last falsy value.

### Bitwise Operators
Bitwise operators treat numbers as 32-bit binary representations and operate on them bit-by-bit.
- **Bitwise AND (\`&\`)**: Returns 1 if both bits are 1.
- **Bitwise OR (\`|\`)**: Returns 1 if either bit is 1.

\`\`\`javascript
// 5 in binary: 0101
// 3 in binary: 0011
// 5 & 3      : 0001 (which is 1)
console.log(5 & 3); // Outputs 1
\`\`\`
`,
        questions: [
          {
            question: "Why does 0.1 + 0.2 NOT equal exactly 0.3 in JavaScript?",
            options: ["JS has a bug in its math engine", "Because of IEEE 754 floating-point binary conversion limits", "Because numbers are stored as strings", "Because 0.1 is truthy"],
            answerIndex: 1,
            explanation: "Base-10 decimals like 0.1 cannot be represented perfectly in base-2 binary, causing tiny rounding errors."
          },
          {
            question: "What does the logical OR (||) operator return?",
            options: ["Always true", "Always false", "The first truthy value", "The first falsy value"],
            answerIndex: 2,
            explanation: "The || operator short-circuits and returns the first truthy value it encounters."
          },
          {
            question: "What is the output of: console.log('apple' && 'banana')?",
            options: ["apple", "banana", "true", "false"],
            answerIndex: 1,
            explanation: "Both are truthy. The && operator returns the last truthy value if all are truthy."
          },
          {
            question: "Bitwise operators in JS treat operands as what type of numbers?",
            options: ["64-bit floats", "32-bit signed integers", "Strings", "Booleans"],
            answerIndex: 1,
            explanation: "Before applying bitwise operations, JS converts numbers into 32-bit signed integers."
          },
          {
            question: "If 4 is 0100 and 1 is 0001, what is 4 | 1 (Bitwise OR)?",
            options: ["0100 (4)", "0001 (1)", "0101 (5)", "0000 (0)"],
            answerIndex: 2,
            explanation: "Bitwise OR returns 1 if either bit is 1. So 0100 | 0001 = 0101, which is 5."
          }
        ]
      }
    ]
  },
  {
    id: 'day4',
    title: 'Day 4: Natives & Mutators',
    description: 'Autoboxing, Math engines, and parsing time.',
    subPages: [
      {
        id: 'd4-p1',
        title: 'Autoboxing & Wrapper Objects',
        content: `
We learned that primitives (like Strings) are immutable and simple. If they are just simple values, how can we call methods on them like \`"hello".toUpperCase()\`?

### Autoboxing
When you try to access a method or property on a primitive, JavaScript performs a trick called **Autoboxing**.
1. It temporarily wraps the primitive in a corresponding Object (e.g., \`new String("hello")\`).
2. It accesses the method on that object.
3. It immediately discards the temporary object.

\`\`\`javascript
let str = "apple";
// Behind the scenes for str.toUpperCase():
// let temp = new String(str);
// return temp.toUpperCase();
// temp is destroyed
console.log(str.toUpperCase()); // "APPLE"
\`\`\`
`,
        questions: [
          {
            question: "What is Autoboxing in JavaScript?",
            options: ["Converting objects to strings", "Temporarily wrapping primitives in objects to access methods", "Boxing items in CSS", "Storing data in closed variables"],
            answerIndex: 1,
            explanation: "Autoboxing is the process of temporarily treating a primitive as an object so you can use methods on it."
          },
          {
            question: "Which of the following primitives does NOT have an object wrapper for autoboxing?",
            options: ["String", "Number", "Boolean", "Undefined"],
            answerIndex: 3,
            explanation: "Null and Undefined do not have wrapper objects. Accessing properties on them throws a TypeError."
          },
          {
            question: "What happens to the temporary wrapper object after the method is called?",
            options: ["It is stored in the Stack", "It is stored in the Heap permanently", "It is immediately discarded/garbage collected", "It replaces the original primitive"],
            answerIndex: 2,
            explanation: "The wrapper object is temporary and immediately discarded after the property/method is accessed."
          },
          {
            question: "Can you add a custom property to a primitive string (e.g., str.myProp = 10)?",
            options: ["Yes, permanently", "No, it throws an error", "It works temporarily but is instantly discarded", "Yes, but only in strict mode"],
            answerIndex: 2,
            explanation: "You can assign it, but because the wrapper object is immediately destroyed, it won't persist."
          },
          {
            question: "What is the wrapper object for a primitive number?",
            options: ["String", "Number", "Math", "Object"],
            answerIndex: 1,
            explanation: "The wrapper object constructor is 'Number' (e.g., new Number(5))."
          }
        ]
      },
      {
        id: 'd4-p2',
        title: 'Math Engines & Timestamps',
        content: `
JavaScript provides built-in native objects to handle complex calculations and time.

### The Math Object
The \`Math\` object is a static collection of mathematical functions and constants.
- \`Math.random()\`: Returns a pseudo-random decimal between 0 (inclusive) and 1 (exclusive).

**Formula for Random Integer between Min and Max:**
\`\`\`javascript
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
// Generate a 4-digit OTP
let otp = getRandomInt(1000, 9999);
\`\`\`

### The Date Object and Unix Epoch
The \`Date\` object handles time.
Computer hardware tracks time as the number of milliseconds since the **Unix Epoch**: \`January 1, 1970, 00:00:00 UTC\`.

\`\`\`javascript
let now = Date.now(); // Milliseconds since Jan 1 1970
console.log(now);

let specificDate = new Date("2026-06-06");
console.log(specificDate.getFullYear()); // 2026
\`\`\`
`,
        questions: [
          {
            question: "What does Math.random() return?",
            options: ["An integer between 1 and 10", "A float between 0 (inclusive) and 1 (exclusive)", "A float between 0 and 100", "A negative number"],
            answerIndex: 1,
            explanation: "It returns a pseudo-random floating-point number from 0 up to, but not including, 1."
          },
          {
            question: "Which Math method rounds a number DOWN to the nearest integer?",
            options: ["Math.ceil()", "Math.round()", "Math.floor()", "Math.trunc()"],
            answerIndex: 2,
            explanation: "Math.floor() always rounds down to the nearest integer."
          },
          {
            question: "What is the Unix Epoch?",
            options: ["The date JavaScript was invented", "January 1, 1970, 00:00:00 UTC", "The time the computer turned on", "December 31, 1999"],
            answerIndex: 1,
            explanation: "The Unix Epoch is the standard baseline date from which computer time is calculated in milliseconds."
          },
          {
            question: "What does Date.now() return?",
            options: ["A formatted date string", "The current year", "The number of milliseconds since the Unix Epoch", "An array of date components"],
            answerIndex: 2,
            explanation: "It returns a numerical timestamp representing milliseconds since Jan 1, 1970."
          },
          {
            question: "How do you generate a random integer between 0 and 9 (inclusive)?",
            options: ["Math.floor(Math.random() * 9)", "Math.floor(Math.random() * 10)", "Math.ceil(Math.random() * 10)", "Math.round(Math.random() * 9)"],
            answerIndex: 1,
            explanation: "Multiplying by 10 gives a range of 0 to 9.999. Flooring it results in integers 0 through 9."
          }
        ]
      }
    ]
  }
];

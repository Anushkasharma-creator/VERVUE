const easy = [
  {
    id: "PF-E01",
    question: "What is a computer program?",
    options: ["A set of instructions", "A hardware device", "A storage unit", "An output device"],
    answer: 0,
    explanation: "A computer program is a set of instructions that tells a computer what to do."
  },
  {
    id: "PF-E02",
    question: "Which of the following is a programming language?",
    options: ["HTML", "Python", "HTTP", "URL"],
    answer: 1,
    explanation: "Python is a general-purpose programming language."
  },
  {
    id: "PF-E03",
    question: "What is an algorithm?",
    options: ["A programming error", "A storage device", "A step-by-step problem-solving procedure", "A computer network"],
    answer: 2,
    explanation: "An algorithm is a finite sequence of well-defined steps used to solve a problem."
  },
  {
    id: "PF-E04",
    question: "Which flowchart symbol represents a decision?",
    options: ["Rectangle", "Oval", "Parallelogram", "Diamond"],
    answer: 3,
    explanation: "A diamond represents a decision or condition in a flowchart."
  },
  {
    id: "PF-E05",
    question: "Which flowchart symbol represents the start or end?",
    options: ["Oval", "Rectangle", "Diamond", "Arrow"],
    answer: 0,
    explanation: "The oval symbol, also called a terminator, represents the beginning or end."
  },
  {
    id: "PF-E06",
    question: "What is a variable?",
    options: ["A fixed instruction", "A named memory location used to store data", "A type of printer", "A programming language"],
    answer: 1,
    explanation: "A variable is a named storage location whose value can change during program execution."
  },
  {
    id: "PF-E07",
    question: "Which data type is commonly used to store whole numbers?",
    options: ["String", "Boolean", "Integer", "Character"],
    answer: 2,
    explanation: "An integer data type stores whole numbers without fractional parts."
  },
  {
    id: "PF-E08",
    question: "Which data type stores true or false values?",
    options: ["Float", "String", "Integer", "Boolean"],
    answer: 3,
    explanation: "Boolean data represents one of two logical values: true or false."
  },
  {
    id: "PF-E09",
    question: "What is the result of 10 + 5?",
    options: ["15", "5", "50", "105"],
    answer: 0,
    explanation: "Addition combines the two operands: 10 + 5 equals 15."
  },
  {
    id: "PF-E10",
    question: "Which operator is used for multiplication in most programming languages?",
    options: ["+", "*", "/", "%"],
    answer: 1,
    explanation: "The asterisk (*) is commonly used as the multiplication operator."
  },
  {
    id: "PF-E11",
    question: "What is the purpose of a comment in a program?",
    options: ["To execute a loop", "To store a number", "To explain code to readers", "To compile the program"],
    answer: 2,
    explanation: "Comments provide explanations for programmers and are generally ignored during execution."
  },
  {
    id: "PF-E12",
    question: "Which of these is an example of input?",
    options: ["Printed report", "Speaker output", "Monitor display", "Keyboard entry"],
    answer: 3,
    explanation: "A keyboard is an input device used to enter data into a computer."
  },
  {
    id: "PF-E13",
    question: "Which of these is an example of output?",
    options: ["Displaying a result on a monitor", "Typing a password", "Scanning a document", "Clicking a mouse"],
    answer: 0,
    explanation: "Displaying information on a monitor is an output operation."
  },
  {
    id: "PF-E14",
    question: "What does debugging mean?",
    options: ["Writing comments", "Finding and fixing errors in a program", "Installing software", "Deleting variables"],
    answer: 1,
    explanation: "Debugging is the process of identifying, locating, and correcting program errors."
  },
  {
    id: "PF-E15",
    question: "What is a syntax error?",
    options: ["An incorrect result", "A hardware failure", "A violation of programming language rules", "A slow internet connection"],
    answer: 2,
    explanation: "A syntax error occurs when code does not follow the grammar rules of its programming language."
  },
  {
    id: "PF-E16",
    question: "What is the purpose of a compiler?",
    options: ["To design a website", "To manage files", "To connect computers", "To translate source code into another form, such as machine code"],
    answer: 3,
    explanation: "A compiler translates source code into a target form, often machine code or intermediate code."
  },
  {
    id: "PF-E17",
    question: "Which control structure executes instructions one after another?",
    options: ["Sequence", "Selection", "Iteration", "Recursion"],
    answer: 0,
    explanation: "Sequence executes statements in the order in which they are written."
  },
  {
    id: "PF-E18",
    question: "Which control structure is used to make decisions?",
    options: ["Sequence", "Selection", "Iteration", "Compilation"],
    answer: 1,
    explanation: "Selection chooses which statements to execute based on a condition."
  },
  {
    id: "PF-E19",
    question: "Which control structure repeats a block of instructions?",
    options: ["Selection", "Declaration", "Iteration", "Assignment"],
    answer: 2,
    explanation: "Iteration repeatedly executes a block of code while a condition or repetition rule applies."
  },
  {
    id: "PF-E20",
    question: "What is the purpose of an if statement?",
    options: ["To declare a file", "To create a variable", "To stop the computer", "To execute code based on a condition"],
    answer: 3,
    explanation: "An if statement executes its block when the specified condition is true."
  },
  {
    id: "PF-E21",
    question: "What is the result of 17 % 5?",
    options: ["2", "3", "5", "12"],
    answer: 0,
    explanation: "The modulus operator returns the remainder. Dividing 17 by 5 leaves a remainder of 2."
  },
  {
    id: "PF-E22",
    question: "Which operator checks whether two values are equal in many languages?",
    options: ["=", "==", "!=", ">"],
    answer: 1,
    explanation: "In many languages, == is the equality comparison operator, while = is assignment."
  },
  {
    id: "PF-E23",
    question: "What does the logical AND operator return?",
    options: ["True if either condition is true", "Always false", "True only when both conditions are true", "The opposite of a condition"],
    answer: 2,
    explanation: "Logical AND returns true only when both operands evaluate to true."
  },
  {
    id: "PF-E24",
    question: "Which operator represents logical OR in many programming languages?",
    options: ["&&", "!", "%", "||"],
    answer: 3,
    explanation: "The || operator represents logical OR in languages such as C, C++, Java, and JavaScript."
  },
  {
    id: "PF-E25",
    question: "What is the main purpose of a loop?",
    options: ["To repeat instructions", "To permanently delete data", "To translate code", "To create a database"],
    answer: 0,
    explanation: "A loop allows a program to execute a block of instructions repeatedly."
  },
  {
    id: "PF-E26",
    question: "Which loop is commonly known as an entry-controlled loop?",
    options: ["do-while", "while", "Both always execute once", "Neither"],
    answer: 1,
    explanation: "A while loop checks its condition before executing the loop body."
  },
  {
    id: "PF-E27",
    question: "Which loop guarantees at least one execution of its body in languages that support it?",
    options: ["for", "while", "do-while", "foreach"],
    answer: 2,
    explanation: "A do-while loop checks its condition after executing the body, so it runs at least once."
  },
  {
    id: "PF-E28",
    question: "What is an infinite loop?",
    options: ["A loop that runs exactly once", "A loop without instructions", "A loop that cannot compile", "A loop that never reaches its stopping condition"],
    answer: 3,
    explanation: "An infinite loop continues indefinitely because its termination condition is never reached."
  },
  {
    id: "PF-E29",
    question: "What is an array?",
    options: ["A collection of elements stored under one name", "A single arithmetic operator", "A type of compiler", "A flowchart symbol"],
    answer: 0,
    explanation: "An array stores multiple elements, usually of the same data type, under one variable name."
  },
  {
    id: "PF-E30",
    question: "In a zero-indexed array, what is the index of the first element?",
    options: ["1", "0", "-1", "2"],
    answer: 1,
    explanation: "Zero-indexed arrays begin counting positions from index 0."
  },
  {
    id: "PF-E31",
    question: "What is a function?",
    options: ["A computer component", "A type of error", "A reusable block of code that performs a task", "A storage cable"],
    answer: 2,
    explanation: "A function groups instructions into a reusable unit that can perform a particular task."
  },
  {
    id: "PF-E32",
    question: "What is a function parameter?",
    options: ["The final program output", "A syntax error", "A loop condition", "A variable listed in a function definition to receive input"],
    answer: 3,
    explanation: "A parameter is a named variable in a function definition that receives an argument."
  },
  {
    id: "PF-E33",
    question: "What is a return statement generally used for?",
    options: ["To send a value back from a function", "To start a computer", "To declare a loop", "To create a comment"],
    answer: 0,
    explanation: "A return statement ends a function and can send a result back to its caller."
  },
  {
    id: "PF-E34",
    question: "What is a string?",
    options: ["A whole number", "A sequence of characters", "A logical operator", "A loop structure"],
    answer: 1,
    explanation: "A string represents text as a sequence of characters."
  },
  {
    id: "PF-E35",
    question: "Which value is commonly used to represent the absence of a valid value?",
    options: ["True", "100", "Null", "Loop"],
    answer: 2,
    explanation: "Null-like values represent the absence of an assigned or meaningful value in many languages."
  },
  {
    id: "PF-E36",
    question: "What is type conversion?",
    options: ["Changing a variable name", "Deleting a data type", "Repeating a statement", "Converting a value from one data type to another"],
    answer: 3,
    explanation: "Type conversion changes a value from one data type to another, such as converting an integer to a string."
  },
  {
    id: "PF-E37",
    question: "What is pseudocode?",
    options: ["An informal, language-independent description of an algorithm", "A computer virus", "A machine code instruction", "A database table"],
    answer: 0,
    explanation: "Pseudocode describes an algorithm using simple structured language without requiring exact programming syntax."
  },
  {
    id: "PF-E38",
    question: "Which symbol is commonly used for assignment in C-like languages?",
    options: ["==", "=", "!=", "<="],
    answer: 1,
    explanation: "The single equals sign assigns the value on its right to the variable on its left."
  },
  {
    id: "PF-E39",
    question: "What is the value of 4 * 3 + 2?",
    options: ["20", "14", "24", "18"],
    answer: 1,
    explanation: "Multiplication is performed before addition: 4 multiplied by 3 is 12, then 2 is added."
  },
  {
    id: "PF-E40",
    question: "Which of these is a valid identifier rule in many programming languages?",
    options: ["It must always start with a number", "It must contain spaces", "It must be a reserved keyword", "It generally cannot start with a digit"],
    answer: 3,
    explanation: "Many languages do not allow identifiers to begin with a digit, although exact rules vary."
  },
  {
    id: "PF-E41",
    question: "What is a constant in programming?",
    options: ["A value that is not intended to change", "A value that changes every second", "A type of loop", "A programming error"],
    answer: 0,
    explanation: "A constant represents a value that should remain unchanged during program execution."
  },
  {
    id: "PF-E42",
    question: "What does the break statement do inside a loop?",
    options: ["Restarts the computer", "Immediately exits the nearest loop", "Skips the entire program", "Declares a new variable"],
    answer: 1,
    explanation: "The break statement terminates the nearest enclosing loop or switch statement."
  },
  {
    id: "PF-E43",
    question: "What does the continue statement do inside a loop?",
    options: ["Ends the entire program", "Deletes the loop", "Skips the remaining statements in the current iteration", "Returns a value"],
    answer: 2,
    explanation: "Continue skips the rest of the current iteration and proceeds to the next iteration."
  },
  {
    id: "PF-E44",
    question: "What is a runtime error?",
    options: ["An error in a flowchart", "A spelling mistake in a comment", "A hardware upgrade", "An error that occurs while a program is running"],
    answer: 3,
    explanation: "A runtime error occurs during program execution, such as division by zero in a language that raises an error for it."
  },
  {
    id: "PF-E45",
    question: "What is the purpose of an operating system when running programs?",
    options: ["To manage computer resources and provide services to applications", "To replace all programming languages", "To write every program automatically", "To act only as an input device"],
    answer: 0,
    explanation: "An operating system manages resources such as memory, processes, files, and devices."
  },
  {
    id: "PF-E46",
    question: "What is source code?",
    options: ["The final printed output", "Human-readable instructions written in a programming language", "A computer's power supply", "A network cable"],
    answer: 1,
    explanation: "Source code is the original program text written by a programmer in a programming language."
  },
  {
    id: "PF-E47",
    question: "Which of the following best describes a logical error?",
    options: ["A missing keyboard", "A broken monitor", "The program runs but produces an incorrect result", "The computer has no power"],
    answer: 2,
    explanation: "A logical error occurs when the program's instructions are valid but the logic produces an incorrect outcome."
  },
  {
    id: "PF-E48",
    question: "What is modular programming?",
    options: ["Writing the entire program as one huge block", "Avoiding functions completely", "Using only machine code", "Dividing a program into smaller independent parts"],
    answer: 3,
    explanation: "Modular programming divides a system into smaller manageable modules that can be developed and maintained separately."
  },
  {
    id: "PF-E49",
    question: "What is the main benefit of using meaningful variable names?",
    options: ["They make code easier to understand and maintain", "They automatically remove all errors", "They increase processor speed", "They replace the need for testing"],
    answer: 0,
    explanation: "Meaningful names make the purpose of stored data clearer to programmers."
  },
  {
    id: "PF-E50",
    question: "What is testing in software development?",
    options: ["Changing the computer hardware", "Checking software to identify defects and verify expected behavior", "Only writing comments", "Deleting the source code"],
    answer: 1,
    explanation: "Software testing evaluates a program to find defects and check whether it behaves as expected."
  }
];


const medium = [
  {
    id: "PF-M01",
    question: "What is the time complexity of accessing an element by index in an array?",
    options: ["O(n)", "O(1)", "O(log n)", "O(n²)"],
    answer: 1,
    explanation: "Array indexing provides direct access to an element in constant time."
  },
  {
    id: "PF-M02",
    question: "Which data structure follows the Last In, First Out principle?",
    options: ["Queue", "Tree", "Stack", "Graph"],
    answer: 2,
    explanation: "A stack removes the most recently inserted element first."
  },
  {
    id: "PF-M03",
    question: "Which data structure follows the First In, First Out principle?",
    options: ["Stack", "Tree", "Heap", "Queue"],
    answer: 3,
    explanation: "A queue removes elements in the order in which they were inserted."
  },
  {
    id: "PF-M04",
    question: "What is recursion?",
    options: ["A function calling itself", "A loop without a condition", "A variable changing type", "A program running twice"],
    answer: 0,
    explanation: "Recursion occurs when a function calls itself to solve smaller instances of a problem."
  },
  {
    id: "PF-M05",
    question: "What is the purpose of a base case in recursion?",
    options: ["To increase memory usage", "To stop recursive calls", "To repeat the first call", "To declare global variables"],
    answer: 1,
    explanation: "A base case provides a stopping condition that prevents infinite recursive calls."
  },
  {
    id: "PF-M06",
    question: "What is the worst-case time complexity of linear search?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: 2,
    explanation: "Linear search may examine every element before finding the target or determining it is absent."
  },
  {
    id: "PF-M07",
    question: "What is the time complexity of binary search on a sorted array?",
    options: ["O(n)", "O(n²)", "O(1)", "O(log n)"],
    answer: 3,
    explanation: "Binary search halves the search interval after each comparison."
  },
  {
    id: "PF-M08",
    question: "Which condition is essential for applying standard binary search?",
    options: ["The collection must be sorted", "The collection must contain duplicates", "The collection must have even length", "The collection must contain only negative numbers"],
    answer: 0,
    explanation: "Binary search relies on sorted order to eliminate half of the remaining search space."
  },
  {
    id: "PF-M09",
    question: "What is the worst-case time complexity of bubble sort?",
    options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
    answer: 1,
    explanation: "Bubble sort performs repeated passes with adjacent comparisons, resulting in quadratic worst-case time."
  },
  {
    id: "PF-M10",
    question: "Which sorting algorithm repeatedly selects the smallest remaining element?",
    options: ["Merge sort", "Quick sort", "Selection sort", "Insertion sort"],
    answer: 2,
    explanation: "Selection sort selects the minimum element from the unsorted portion and places it in the next position."
  },
  {
    id: "PF-M11",
    question: "Which sorting algorithm builds a sorted portion by inserting elements into their correct positions?",
    options: ["Bubble sort", "Heap sort", "Selection sort", "Insertion sort"],
    answer: 3,
    explanation: "Insertion sort takes each new element and inserts it into its correct position in the sorted portion."
  },
  {
    id: "PF-M12",
    question: "What is the average time complexity of merge sort?",
    options: ["O(n log n)", "O(n²)", "O(log n)", "O(n)"],
    answer: 0,
    explanation: "Merge sort divides the input into smaller parts and merges them in O(n log n) time."
  },
  {
    id: "PF-M13",
    question: "Which programming concept allows the same function name to have different implementations?",
    options: ["Encapsulation", "Polymorphism", "Abstraction", "Iteration"],
    answer: 1,
    explanation: "Polymorphism allows one interface or name to represent different forms of behavior."
  },
  {
    id: "PF-M14",
    question: "What is encapsulation in object-oriented programming?",
    options: ["Repeating code", "Converting code into machine language", "Bundling data and methods while controlling access", "Sorting objects alphabetically"],
    answer: 2,
    explanation: "Encapsulation combines data and related methods in a class and controls access to internal state."
  },
  {
    id: "PF-M15",
    question: "Which OOP concept allows a class to acquire properties and methods from another class?",
    options: ["Abstraction", "Polymorphism", "Encapsulation", "Inheritance"],
    answer: 3,
    explanation: "Inheritance enables a derived class to reuse or extend features of a base class."
  },
  {
    id: "PF-M16",
    question: "What is abstraction in object-oriented programming?",
    options: ["Hiding implementation details and exposing essential features", "Making every variable public", "Duplicating all methods", "Removing all classes"],
    answer: 0,
    explanation: "Abstraction focuses on essential behavior while hiding unnecessary implementation details."
  },
  {
    id: "PF-M17",
    question: "What is a constructor generally used for?",
    options: ["Destroying a program", "Initializing a newly created object", "Sorting an array", "Handling network requests"],
    answer: 1,
    explanation: "A constructor initializes an object's state when the object is created."
  },
  {
    id: "PF-M18",
    question: "What is method overloading?",
    options: ["Deleting a method", "Calling a method recursively", "Defining methods with the same name but different parameter lists", "Making a method private"],
    answer: 2,
    explanation: "Method overloading provides multiple method definitions distinguished by their parameters."
  },
  {
    id: "PF-M19",
    question: "What is method overriding?",
    options: ["Creating a variable", "Calling two methods together", "Changing a method's return value manually", "Redefining an inherited method in a subclass"],
    answer: 3,
    explanation: "Overriding allows a subclass to provide its own implementation of an inherited method."
  },
  {
    id: "PF-M20",
    question: "Which access modifier generally makes a class member accessible only within its own class?",
    options: ["Private", "Public", "Protected", "External"],
    answer: 0,
    explanation: "Private members are restricted to the class in which they are declared, subject to language-specific rules."
  },
  {
    id: "PF-M21",
    question: "What is a local variable?",
    options: ["A variable available everywhere", "A variable declared within a limited scope, such as a function", "A variable stored only on a server", "A variable that cannot hold numbers"],
    answer: 1,
    explanation: "A local variable is accessible only within its declared scope."
  },
  {
    id: "PF-M22",
    question: "What is a global variable?",
    options: ["A variable inside a loop only", "A variable that stores global coordinates", "A variable declared in a scope accessible to multiple parts of a program", "A variable that cannot change"],
    answer: 2,
    explanation: "A global variable is declared in a broader scope and can be accessed by multiple program sections."
  },
  {
    id: "PF-M23",
    question: "What is the purpose of exception handling?",
    options: ["To speed up every loop", "To remove all input", "To convert source code into HTML", "To manage runtime errors without abruptly terminating normal program flow"],
    answer: 3,
    explanation: "Exception handling allows programs to detect and respond to exceptional situations."
  },
  {
    id: "PF-M24",
    question: "In exception handling, what is the purpose of a finally block in languages that support it?",
    options: ["To execute cleanup code regardless of whether an exception occurs", "To declare a class", "To restart a loop automatically", "To create a new exception type"],
    answer: 0,
    explanation: "A finally block is commonly used for cleanup operations that should run after try/catch processing."
  },
  {
    id: "PF-M25",
    question: "What is the main purpose of a hash table?",
    options: ["To store data in sorted order only", "To support efficient key-based lookup", "To execute recursive functions", "To display graphical output"],
    answer: 1,
    explanation: "Hash tables use hash functions to map keys to storage locations for efficient average-case lookup."
  },
  {
    id: "PF-M26",
    question: "What is a hash collision?",
    options: ["When a program crashes", "When two arrays have equal length", "When different keys map to the same hash location", "When a variable becomes null"],
    answer: 2,
    explanation: "A collision occurs when distinct keys produce the same hash-table index."
  },
  {
    id: "PF-M27",
    question: "Which technique resolves hash collisions by storing multiple entries in a bucket?",
    options: ["Binary search", "Recursion", "Selection sort", "Separate chaining"],
    answer: 3,
    explanation: "Separate chaining stores colliding entries together, commonly using a linked list or another collection."
  },
  {
    id: "PF-M28",
    question: "What is a linked list node typically made up of?",
    options: ["Data and a link to another node", "Only an index", "Only a sorting algorithm", "A compiler and interpreter"],
    answer: 0,
    explanation: "A linked-list node stores data and one or more links to other nodes."
  },
  {
    id: "PF-M29",
    question: "What is the main advantage of a linked list over a fixed-size array?",
    options: ["Constant-time access to every element", "Flexible size and easier insertion or deletion at known positions", "Always uses less memory", "Elements are automatically sorted"],
    answer: 1,
    explanation: "Linked lists can grow dynamically and can insert or remove nodes without shifting an entire array."
  },
  {
    id: "PF-M30",
    question: "What is the purpose of a pointer in languages such as C?",
    options: ["To store only text", "To perform sorting", "To hold the memory address of another object or variable", "To compile a program"],
    answer: 2,
    explanation: "A pointer stores a memory address and can be used to access the object at that address."
  },
  {
    id: "PF-M31",
    question: "What is a dangling pointer?",
    options: ["A pointer to a valid local variable", "A pointer initialized to zero", "A pointer to a constant", "A pointer that refers to memory that is no longer valid"],
    answer: 3,
    explanation: "A dangling pointer refers to an object or memory location whose lifetime has ended."
  },
  {
    id: "PF-M32",
    question: "What is dynamic memory allocation?",
    options: ["Allocating memory during program execution", "Assigning every variable a fixed value", "Deleting the operating system", "Sorting memory addresses"],
    answer: 0,
    explanation: "Dynamic memory allocation obtains memory at runtime according to program requirements."
  },
  {
    id: "PF-M33",
    question: "What is a memory leak?",
    options: ["A damaged monitor", "Allocated memory that is no longer needed but is not released or made reusable", "A syntax error", "A network packet loss"],
    answer: 1,
    explanation: "A memory leak occurs when a program retains allocated memory that it can no longer use appropriately."
  },
  {
    id: "PF-M34",
    question: "Which principle is followed by depth-first search?",
    options: ["Visit all immediate neighbors first", "Always select the smallest value", "Explore one path as deeply as possible before backtracking", "Sort vertices before searching"],
    answer: 2,
    explanation: "Depth-first search explores a branch deeply before returning to explore other branches."
  },
  {
    id: "PF-M35",
    question: "Which data structure is commonly used by breadth-first search?",
    options: ["Stack", "Heap", "Hash table only", "Queue"],
    answer: 3,
    explanation: "BFS uses a queue to process vertices in the order they are discovered."
  },
  {
    id: "PF-M36",
    question: "What is the purpose of a software development life cycle?",
    options: ["To organize software development into defined stages", "To eliminate the need for requirements", "To replace programming languages", "To perform only final testing"],
    answer: 0,
    explanation: "The SDLC provides a structured process covering planning, analysis, design, development, testing, deployment, and maintenance."
  },
  {
    id: "PF-M37",
    question: "Which testing level focuses on individual functions or components?",
    options: ["System testing", "Unit testing", "Acceptance testing", "Deployment testing"],
    answer: 1,
    explanation: "Unit testing checks individual pieces of software in isolation."
  },
  {
    id: "PF-M38",
    question: "What is integration testing?",
    options: ["Testing only the user interface", "Testing one variable", "Testing whether combined modules work together correctly", "Testing the computer's power supply"],
    answer: 2,
    explanation: "Integration testing checks interactions and interfaces between combined software modules."
  },
  {
    id: "PF-M39",
    question: "What is regression testing?",
    options: ["Testing a program for the first time only", "Testing only hardware", "Removing old features", "Retesting software to ensure changes have not broken existing functionality"],
    answer: 3,
    explanation: "Regression testing checks that previously working features still work after modifications."
  },
  {
    id: "PF-M40",
    question: "What does Big O notation describe?",
    options: ["How an algorithm's resource requirements grow with input size", "The number of comments in source code", "The programming language version", "The size of a monitor"],
    answer: 0,
    explanation: "Big O notation describes an asymptotic upper bound on an algorithm's growth rate."
  },
  {
    id: "PF-M41",
    question: "Which complexity grows faster for large n?",
    options: ["O(log n)", "O(n²)", "O(n)", "O(1)"],
    answer: 1,
    explanation: "Quadratic growth increases faster than logarithmic, linear, or constant growth as n becomes large."
  },
  {
    id: "PF-M42",
    question: "What is the result of short-circuit evaluation in a logical AND expression when the first condition is false?",
    options: ["The second condition must always execute", "The expression becomes true", "The second condition may not be evaluated", "The program must terminate"],
    answer: 2,
    explanation: "In short-circuit AND evaluation, a false first condition determines the result, so the second condition need not be evaluated."
  },
  {
    id: "PF-M43",
    question: "What is an immutable object?",
    options: ["An object that changes after every operation", "An object without any data", "An object that can only be stored in an array", "An object whose state cannot be changed after creation"],
    answer: 3,
    explanation: "An immutable object does not allow its state to be modified after it has been created."
  },
  {
    id: "PF-M44",
    question: "What is the purpose of an interface in object-oriented design?",
    options: ["To define a contract of operations that implementing types must provide", "To store only image files", "To execute a database query automatically", "To replace all objects"],
    answer: 0,
    explanation: "An interface specifies a set of operations that implementing classes agree to provide."
  },
  {
    id: "PF-M45",
    question: "What is coupling in software design?",
    options: ["The number of comments in code", "The degree of dependency between software modules", "The number of variables in a function", "The speed of a processor"],
    answer: 1,
    explanation: "Coupling measures how strongly one module depends on another; lower coupling is generally preferred."
  },
  {
    id: "PF-M46",
    question: "What does high cohesion indicate in a software module?",
    options: ["The module performs unrelated tasks", "The module depends on every other module", "Its elements work together toward a focused responsibility", "The module has no functions"],
    answer: 2,
    explanation: "High cohesion means a module's elements are closely related and support a clear responsibility."
  },
  {
    id: "PF-M47",
    question: "What is a race condition?",
    options: ["A loop that runs too quickly", "A sorting algorithm failure", "A compiler warning", "A situation where the result depends on the timing of concurrent operations"],
    answer: 3,
    explanation: "A race condition occurs when concurrent operations access shared state and their timing affects the outcome."
  },
  {
    id: "PF-M48",
    question: "What is the purpose of a mutex in concurrent programming?",
    options: ["To protect shared resources through mutual exclusion", "To sort shared data", "To increase the number of variables", "To convert code into machine language"],
    answer: 0,
    explanation: "A mutex allows only one thread at a time to enter a protected critical section."
  },
  {
    id: "PF-M49",
    question: "What is the main purpose of version control?",
    options: ["To increase screen resolution", "To track and manage changes to source code over time", "To automatically remove bugs", "To replace software testing"],
    answer: 1,
    explanation: "Version control records changes, supports collaboration, and allows developers to review or restore earlier versions."
  },
  {
    id: "PF-M50",
    question: "What is an API in software development?",
    options: ["A type of processor", "A programming error", "A defined interface through which software components communicate", "A method of sorting arrays"],
    answer: 2,
    explanation: "An API defines how software components or systems can interact through specified operations and data."
  }
];


const difficult = [
  {
    id: "PF-D01",
    question: "What is the worst-case time complexity of quicksort when the pivot repeatedly produces highly unbalanced partitions?",
    options: ["O(n log n)", "O(n²)", "O(log n)", "O(n)"],
    answer: 1,
    explanation: "Highly unbalanced partitions can reduce quicksort to a recurrence with quadratic running time."
  },
  {
    id: "PF-D02",
    question: "What is the auxiliary space complexity of merge sort for an array-based implementation?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    answer: 2,
    explanation: "Array-based merge sort generally requires an additional temporary array proportional to the input size."
  },
  {
    id: "PF-D03",
    question: "Which data structure is commonly used to implement Dijkstra's algorithm efficiently?",
    options: ["Stack", "Simple linked list only", "Unsorted array only", "Min-priority queue"],
    answer: 3,
    explanation: "A min-priority queue efficiently selects the unvisited vertex with the smallest tentative distance."
  },
  {
    id: "PF-D04",
    question: "Why does Dijkstra's algorithm fail to guarantee correct shortest paths when negative-weight edges are present?",
    options: ["It finalizes distances assuming extending a path cannot reduce its cost", "It cannot process directed graphs", "It requires every vertex to have degree two", "It only works with integer weights"],
    answer: 0,
    explanation: "A later path containing a negative edge can reduce a distance that Dijkstra's algorithm has already finalized."
  },
  {
    id: "PF-D05",
    question: "Which algorithm can detect a negative-weight cycle reachable from a source vertex?",
    options: ["Binary search", "Bellman-Ford", "Selection sort", "Breadth-first search"],
    answer: 1,
    explanation: "Bellman-Ford performs an additional relaxation check after V-1 passes to detect reachable negative cycles."
  },
  {
    id: "PF-D06",
    question: "What is the time complexity of Floyd-Warshall's all-pairs shortest-path algorithm?",
    options: ["O(V)", "O(V²)", "O(V³)", "O(E log V)"],
    answer: 2,
    explanation: "Floyd-Warshall considers every intermediate vertex for every ordered pair of vertices, giving cubic time."
  },
  {
    id: "PF-D07",
    question: "Which traversal is commonly used to detect a cycle in a directed graph using recursion-stack tracking?",
    options: ["Inorder traversal", "Level-order traversal", "Linear search", "Depth-first search"],
    answer: 3,
    explanation: "DFS can detect a back edge to a vertex currently on the recursion stack, indicating a directed cycle."
  },
  {
    id: "PF-D08",
    question: "What is the worst-case search time in a height-balanced binary search tree?",
    options: ["O(log n)", "O(n²)", "O(1)", "O(n log n)"],
    answer: 0,
    explanation: "A height-balanced BST maintains logarithmic height, allowing logarithmic-time search."
  },
  {
    id: "PF-D09",
    question: "What is the maximum number of nodes at level k of a binary tree when the root is at level zero?",
    options: ["k²", "2^k", "2k", "k + 1"],
    answer: 1,
    explanation: "Each level can contain twice as many nodes as the previous level, so level k has at most 2^k nodes."
  },
  {
    id: "PF-D10",
    question: "What is the minimum number of edges in a connected undirected graph with V vertices?",
    options: ["V²", "V", "V - 1", "V + 1"],
    answer: 2,
    explanation: "A connected graph with the minimum number of edges is a tree, containing V - 1 edges."
  },
  {
    id: "PF-D11",
    question: "Which condition characterizes a spanning tree of a connected undirected graph?",
    options: ["It contains every possible edge", "It must contain a cycle", "It must have exactly V edges", "It connects all vertices without cycles"],
    answer: 3,
    explanation: "A spanning tree connects every vertex while remaining acyclic and has exactly V - 1 edges."
  },
  {
    id: "PF-D12",
    question: "Which technique is commonly used to solve overlapping subproblems efficiently?",
    options: ["Dynamic programming", "Linear probing", "Bubble sorting", "Random guessing"],
    answer: 0,
    explanation: "Dynamic programming stores solutions to subproblems so that they do not need to be recomputed."
  },
  {
    id: "PF-D13",
    question: "What distinguishes memoization from tabulation in dynamic programming?",
    options: ["Memoization always uses more memory", "Memoization is typically top-down, while tabulation is typically bottom-up", "Tabulation cannot solve recursive problems", "They are both graph traversal algorithms"],
    answer: 1,
    explanation: "Memoization caches results during recursive computation; tabulation builds results iteratively from base cases."
  },
  {
    id: "PF-D14",
    question: "What is the time complexity of the standard dynamic programming solution to the 0/1 knapsack problem with n items and capacity W?",
    options: ["O(n)", "O(W)", "O(nW)", "O(2^W)"],
    answer: 2,
    explanation: "The standard table computes states for each item and capacity, requiring O(nW) time."
  },
  {
    id: "PF-D15",
    question: "Which property must a greedy-choice solution demonstrate to be correct?",
    options: ["Every input must be sorted", "The algorithm must use recursion", "The problem must contain a graph", "A locally optimal choice can lead to a globally optimal solution"],
    answer: 3,
    explanation: "A greedy algorithm is justified when locally optimal choices can be shown to produce a global optimum."
  },
  {
    id: "PF-D16",
    question: "What is the amortized time complexity of appending an element to a dynamic array with geometric resizing?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
    answer: 0,
    explanation: "Although occasional resizing costs O(n), the average cost per append over a sequence of operations is O(1)."
  },
  {
    id: "PF-D17",
    question: "What is the load factor of a hash table?",
    options: ["Number of deleted keys divided by capacity", "Number of stored entries divided by table capacity", "Capacity divided by the number of buckets", "Number of collisions multiplied by capacity"],
    answer: 1,
    explanation: "The load factor measures how full a hash table is by dividing stored entries by available buckets."
  },
  {
    id: "PF-D18",
    question: "In open addressing, what does linear probing do after a collision?",
    options: ["Creates a separate linked list", "Deletes the existing key", "Checks subsequent table positions until an available slot is found", "Rebuilds the entire program"],
    answer: 2,
    explanation: "Linear probing checks consecutive positions in the table to locate an available slot."
  },
  {
    id: "PF-D19",
    question: "What is primary clustering in a hash table using linear probing?",
    options: ["Two keys having identical names", "A table containing no empty slots", "A collision-free insertion process", "The formation of long consecutive occupied regions"],
    answer: 3,
    explanation: "Linear probing can create contiguous clusters that increase the number of probes required for future operations."
  },
  {
    id: "PF-D20",
    question: "What is the expected search time in a well-designed hash table with a controlled load factor?",
    options: ["O(1)", "O(n²)", "O(log n)", "O(n log n)"],
    answer: 0,
    explanation: "A good hash function and controlled load factor provide expected constant-time lookup, although worst-case lookup can be O(n)."
  },
  {
    id: "PF-D21",
    question: "Which statement about a stable sorting algorithm is correct?",
    options: ["It always runs in O(n)", "It preserves the relative order of equal-key elements", "It never uses extra memory", "It always sorts in descending order"],
    answer: 1,
    explanation: "Stability means elements with equal keys retain their original relative ordering."
  },
  {
    id: "PF-D22",
    question: "What is the lower bound for comparison-based sorting in the worst case?",
    options: ["O(1)", "O(n)", "Ω(n log n)", "Ω(log n)"],
    answer: 2,
    explanation: "The comparison decision-tree model requires at least a number of comparisons proportional to n log n in the worst case."
  },
  {
    id: "PF-D23",
    question: "Which sorting algorithm is generally suitable when the range of integer keys is small and known?",
    options: ["Quick sort", "Merge sort", "Heap sort", "Counting sort"],
    answer: 3,
    explanation: "Counting sort uses frequency counts and can run in O(n + k) time, where k is the key range."
  },
  {
    id: "PF-D24",
    question: "What is the worst-case time complexity of heap sort?",
    options: ["O(n log n)", "O(n²)", "O(log n)", "O(n)"],
    answer: 0,
    explanation: "Building a heap takes O(n), followed by n removals or placements costing O(log n) each."
  },
  {
    id: "PF-D25",
    question: "What is a stack overflow commonly caused by in recursive programs?",
    options: ["Too many array elements", "Excessive recursive calls without sufficient termination", "A successful return statement", "Sorting an empty array"],
    answer: 1,
    explanation: "Deep or unbounded recursion can exhaust the available call-stack memory."
  },
  {
    id: "PF-D26",
    question: "What is tail recursion?",
    options: ["Recursion without a function call", "A function calling two other functions", "Recursion where the recursive call is the final operation", "A loop that always executes twice"],
    answer: 2,
    explanation: "In tail recursion, the recursive call is the last operation performed by the function."
  },
  {
    id: "PF-D27",
    question: "What is the purpose of a sentinel node in a linked list?",
    options: ["To store every list element", "To sort nodes automatically", "To replace all pointers", "To simplify boundary cases in insertion and deletion"],
    answer: 3,
    explanation: "A sentinel is a special dummy node that can simplify operations at the beginning and end of a list."
  },
  {
    id: "PF-D28",
    question: "What is the main advantage of a doubly linked list over a singly linked list?",
    options: ["Traversal can proceed in both directions", "It always uses less memory", "It provides constant-time search by value", "It cannot contain cycles"],
    answer: 0,
    explanation: "Each doubly linked list node stores links to both its previous and next nodes."
  },
  {
    id: "PF-D29",
    question: "What is the time complexity of deleting a node from a singly linked list when a pointer to its previous node is already available?",
    options: ["O(n²)", "O(1)", "O(log n)", "O(n log n)"],
    answer: 1,
    explanation: "With the previous node already available, updating its next pointer removes the target node in constant time."
  },
  {
    id: "PF-D30",
    question: "What is the purpose of a virtual function in languages such as C++?",
    options: ["To prevent object creation", "To allocate memory manually", "To support runtime polymorphism through dynamic dispatch", "To make all methods static"],
    answer: 2,
    explanation: "Virtual functions allow the implementation selected at runtime to depend on the object's actual type."
  },
  {
    id: "PF-D31",
    question: "What is a pure virtual function in C++?",
    options: ["A function that has no parameters", "A function that must always be private", "A function that executes at compile time", "A virtual function declared with = 0"],
    answer: 3,
    explanation: "A pure virtual function is declared using = 0 and makes its class abstract when applicable."
  },
  {
    id: "PF-D32",
    question: "What is the purpose of a virtual destructor in a polymorphic C++ base class?",
    options: ["To ensure derived destructors are invoked when deleting through a base pointer", "To prevent all memory allocation", "To make the class impossible to inherit", "To overload the assignment operator"],
    answer: 0,
    explanation: "A virtual destructor ensures correct destruction of derived objects through base-class pointers."
  },
  {
    id: "PF-D33",
    question: "What is RAII in C++?",
    options: ["A sorting technique", "A resource-management approach tying resource lifetime to object lifetime", "A graph traversal method", "A method for compiling Java code"],
    answer: 1,
    explanation: "Resource Acquisition Is Initialization uses object construction and destruction to manage resources safely."
  },
  {
    id: "PF-D34",
    question: "What does the const keyword on a C++ member function indicate?",
    options: ["The function must be static", "The function cannot return a value", "The function promises not to modify the object's non-mutable state", "The function can only be called once"],
    answer: 2,
    explanation: "A const member function cannot modify ordinary data members of the object through this pointer."
  },
  {
    id: "PF-D35",
    question: "What is the purpose of a transaction in database programming?",
    options: ["To format source code", "To compile a query", "To create a user interface", "To group operations into a logical unit with defined commit or rollback behavior"],
    answer: 3,
    explanation: "A transaction groups operations so they can be committed together or rolled back when necessary."
  },
  {
    id: "PF-D36",
    question: "Which ACID property ensures that a transaction is completed entirely or not at all?",
    options: ["Atomicity", "Consistency", "Isolation", "Durability"],
    answer: 0,
    explanation: "Atomicity ensures that all operations in a transaction succeed together or are rolled back."
  },
  {
    id: "PF-D37",
    question: "What is a deadlock in concurrent programming?",
    options: ["A thread that finishes normally", "A situation where processes wait indefinitely for resources held by one another", "A program that has no variables", "A function that returns null"],
    answer: 1,
    explanation: "Deadlock occurs when processes are stuck waiting for resources in a circular dependency."
  },
  {
    id: "PF-D38",
    question: "Which condition is necessary for deadlock according to the Coffman conditions?",
    options: ["All processes must use recursion", "Every resource must be shareable", "Circular wait", "All threads must finish simultaneously"],
    answer: 2,
    explanation: "Circular wait is one of the four necessary Coffman conditions for deadlock."
  },
  {
    id: "PF-D39",
    question: "What is a critical section?",
    options: ["A section containing only comments", "The first function in a program", "A section that performs sorting", "A code region that accesses shared resources and needs synchronization"],
    answer: 3,
    explanation: "A critical section accesses shared state and must be protected against unsafe concurrent execution."
  },
  {
    id: "PF-D40",
    question: "What is the purpose of a semaphore?",
    options: ["To coordinate access to shared resources among concurrent tasks", "To convert integers into strings", "To perform binary search", "To replace an operating system"],
    answer: 0,
    explanation: "A semaphore uses controlled signaling or counting to coordinate concurrent processes or threads."
  },
  {
    id: "PF-D41",
    question: "What is the difference between a process and a thread?",
    options: ["A process is always smaller than a thread", "Threads within a process typically share its address space, while separate processes have separate address spaces", "Processes cannot execute concurrently", "Threads always have independent operating systems"],
    answer: 1,
    explanation: "Threads of one process share many process resources, while separate processes generally have isolated address spaces."
  },
  {
    id: "PF-D42",
    question: "What is the purpose of a compiler's symbol table?",
    options: ["To store program output images", "To execute loops", "To maintain information about identifiers such as names, types, and scopes", "To allocate network addresses"],
    answer: 2,
    explanation: "A symbol table records information about identifiers and is used during semantic analysis and code generation."
  },
  {
    id: "PF-D43",
    question: "Which compiler phase typically checks whether an expression follows grammatical structure?",
    options: ["Code optimization", "Code generation", "Linking", "Syntax analysis"],
    answer: 3,
    explanation: "Syntax analysis, or parsing, checks the token sequence against the language grammar."
  },
  {
    id: "PF-D44",
    question: "What is the purpose of lexical analysis in a compiler?",
    options: ["To convert source characters into tokens", "To execute machine instructions", "To optimize database queries", "To allocate CPU time"],
    answer: 0,
    explanation: "The lexical analyzer groups characters into tokens such as identifiers, keywords, and operators."
  },
  {
    id: "PF-D45",
    question: "What is an abstract syntax tree?",
    options: ["A list of runtime errors", "A tree representation of the essential syntactic structure of source code", "A physical memory map", "A collection of network packets"],
    answer: 1,
    explanation: "An AST represents program structure using nodes for constructs such as expressions and statements."
  },
  {
    id: "PF-D46",
    question: "What is the purpose of code optimization in a compiler?",
    options: ["To change the program's intended behavior", "To remove all variables", "To improve performance or resource usage while preserving program behavior", "To convert every program into a database"],
    answer: 2,
    explanation: "Compiler optimization improves generated code while maintaining the required semantics."
  },
  {
    id: "PF-D47",
    question: "What does referential transparency mean in functional programming?",
    options: ["A function always modifies global variables", "A function depends on random external state", "A function must use recursion", "An expression can be replaced by its value without changing program behavior"],
    answer: 3,
    explanation: "Referentially transparent expressions produce the same result and can be substituted by that result safely."
  },
  {
    id: "PF-D48",
    question: "What is a pure function?",
    options: ["A function that produces the same output for the same input and has no observable side effects", "A function that always returns true", "A function that uses global variables", "A function that cannot accept arguments"],
    answer: 0,
    explanation: "A pure function depends only on its inputs and does not produce observable side effects."
  },
  {
    id: "PF-D49",
    question: "What is the purpose of a design pattern in software engineering?",
    options: ["To force every application to use one architecture", "To provide a reusable solution template for a recurring design problem", "To replace the need for requirements", "To automatically generate all source code"],
    answer: 1,
    explanation: "Design patterns describe proven approaches to recurring software design problems."
  },
  {
    id: "PF-D50",
    question: "Which principle states that software entities should be open for extension but closed for modification?",
    options: ["Single Responsibility Principle", "Interface Segregation Principle", "Open-Closed Principle", "Dependency Inversion Principle"],
    answer: 2,
    explanation: "The Open-Closed Principle encourages extending behavior without modifying stable existing code."
  }
];



const programmingFundamentals = {
  Easy: easy,
  Medium: medium,
  Difficult: difficult
};

export default programmingFundamentals;
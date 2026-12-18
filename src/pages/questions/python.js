const easy = [
  {
    id: "PY-E01",
    question: "Who created the Python programming language?",
    options: ["James Gosling", "Guido van Rossum", "Dennis Ritchie", "Bjarne Stroustrup"],
    answer: 1,
    explanation: "Guido van Rossum created Python and released its first version in 1991."
  },
  {
    id: "PY-E02",
    question: "Which file extension is commonly used for Python source files?",
    options: [".java", ".cpp", ".py", ".html"],
    answer: 2,
    explanation: "Python source files commonly use the .py extension."
  },
  {
    id: "PY-E03",
    question: "Which function displays output in Python?",
    options: ["show()", "displayText()", "writeLine()", "print()"],
    answer: 3,
    explanation: "The print() function displays text and values in the output."
  },
  {
    id: "PY-E04",
    question: "Which function accepts input from the keyboard in Python?",
    options: ["input()", "scan()", "readKey()", "get()"],
    answer: 0,
    explanation: "The input() function reads user input and returns it as a string."
  },
  {
    id: "PY-E05",
    question: "Which symbol starts a single-line comment in Python?",
    options: ["//", "#", "/*", "--"],
    answer: 1,
    explanation: "The hash symbol (#) begins a single-line comment in Python."
  },
  {
    id: "PY-E06",
    question: "Which keyword is used to define a function in Python?",
    options: ["function", "func", "def", "define"],
    answer: 2,
    explanation: "The def keyword introduces a function definition."
  },
  {
    id: "PY-E07",
    question: "Which of the following is a valid Python variable assignment?",
    options: ["int x = 10", "x :=: 10", "let x = 10", "x = 10"],
    answer: 3,
    explanation: "Python uses the assignment operator = without requiring a type declaration."
  },
  {
    id: "PY-E08",
    question: "Which data type stores whole numbers in Python?",
    options: ["int", "float", "str", "bool"],
    answer: 0,
    explanation: "The int type represents integers such as 5, -2, and 100."
  },
  {
    id: "PY-E09",
    question: "Which data type represents decimal numbers in Python?",
    options: ["str", "float", "list", "bool"],
    answer: 1,
    explanation: "The float type represents floating-point numbers such as 3.14."
  },
  {
    id: "PY-E10",
    question: "What is the data type of the value True?",
    options: ["int", "str", "bool", "float"],
    answer: 2,
    explanation: "True is one of the two Boolean values in Python."
  },
  {
    id: "PY-E11",
    question: "Which of these creates a string in Python?",
    options: ["name = 123", "name = True", "name = [A, B]", "name = 'Python'"],
    answer: 3,
    explanation: "Text enclosed in quotation marks is represented as a string."
  },
  {
    id: "PY-E12",
    question: "What is the result of 8 + 4 in Python?",
    options: ["12", "84", "4", "32"],
    answer: 0,
    explanation: "The + operator performs addition when both operands are numbers."
  },
  {
    id: "PY-E13",
    question: "Which operator performs exponentiation in Python?",
    options: ["^", "**", "//", "%%"],
    answer: 1,
    explanation: "The ** operator raises the left operand to the power of the right operand."
  },
  {
    id: "PY-E14",
    question: "What is the result of 17 // 5?",
    options: ["3.4", "4", "3", "2"],
    answer: 2,
    explanation: "Floor division returns the floor of the quotient, which is 3."
  },
  {
    id: "PY-E15",
    question: "Which operator returns the remainder of a division?",
    options: ["/", "//", "**", "%"],
    answer: 3,
    explanation: "The modulus operator % returns the remainder after division."
  },
  {
    id: "PY-E16",
    question: "Which keyword is used for conditional branching in Python?",
    options: ["if", "when", "check", "switch"],
    answer: 0,
    explanation: "The if keyword executes a block when its condition evaluates to true."
  },
  {
    id: "PY-E17",
    question: "Which keyword handles an alternative condition after an if statement?",
    options: ["otherwise", "elif", "else if", "next"],
    answer: 1,
    explanation: "Python uses elif to check another condition when previous conditions are false."
  },
  {
    id: "PY-E18",
    question: "Which loop is commonly used to iterate over items in a sequence?",
    options: ["repeat", "loop", "for", "iterate"],
    answer: 2,
    explanation: "A for loop iterates over elements of an iterable such as a list or string."
  },
  {
    id: "PY-E19",
    question: "Which loop continues while a condition remains true?",
    options: ["foreach", "repeat", "until", "while"],
    answer: 3,
    explanation: "A while loop repeatedly executes its body as long as its condition is true."
  },
  {
    id: "PY-E20",
    question: "What does range(5) generate when used in a for loop?",
    options: ["0, 1, 2, 3, 4", "1, 2, 3, 4, 5", "0, 1, 2, 3, 4, 5", "Only 5"],
    answer: 0,
    explanation: "range(5) generates integers from 0 up to, but not including, 5."
  },
  {
    id: "PY-E21",
    question: "Which collection type stores an ordered, changeable sequence of items?",
    options: ["tuple", "list", "set", "frozenset"],
    answer: 1,
    explanation: "A list is ordered and mutable, allowing elements to be added, removed, or changed."
  },
  {
    id: "PY-E22",
    question: "Which brackets are used to create a Python list?",
    options: ["()", "{}", "[]", "<>"],
    answer: 2,
    explanation: "Square brackets are used to define list literals."
  },
  {
    id: "PY-E23",
    question: "Which collection type is ordered and immutable?",
    options: ["list", "set", "dictionary", "tuple"],
    answer: 3,
    explanation: "A tuple preserves element order and cannot be modified after creation."
  },
  {
    id: "PY-E24",
    question: "Which collection stores unique elements?",
    options: ["set", "list", "tuple", "string"],
    answer: 0,
    explanation: "A set stores distinct elements and removes duplicate values."
  },
  {
    id: "PY-E25",
    question: "Which Python collection stores data as key-value pairs?",
    options: ["tuple", "dictionary", "set", "range"],
    answer: 1,
    explanation: "A dictionary maps unique keys to corresponding values."
  },
  {
    id: "PY-E26",
    question: "Which method adds one item to the end of a list?",
    options: ["insertEnd()", "extendOne()", "append()", "addLast()"],
    answer: 2,
    explanation: "The append() method adds a single element to the end of a list."
  },
  {
    id: "PY-E27",
    question: "Which method removes and returns the last item of a list by default?",
    options: ["delete()", "remove()", "clear()", "pop()"],
    answer: 3,
    explanation: "The pop() method removes and returns the last element when no index is specified."
  },
  {
    id: "PY-E28",
    question: "Which built-in function returns the number of elements in a list?",
    options: ["len()", "size()", "countAll()", "length()"],
    answer: 0,
    explanation: "The len() function returns the number of items in a collection."
  },
  {
    id: "PY-E29",
    question: "What is the index of the first element in a Python list?",
    options: ["1", "0", "-1", "2"],
    answer: 1,
    explanation: "Python sequences use zero-based indexing."
  },
  {
    id: "PY-E30",
    question: "What does a negative index of -1 refer to in a list?",
    options: ["The first element", "The second element", "The last element", "An invalid element"],
    answer: 2,
    explanation: "Index -1 accesses the last element of a sequence."
  },
  {
    id: "PY-E31",
    question: "Which method converts a string to lowercase?",
    options: ["lowercase()", "small()", "caseDown()", "lower()"],
    answer: 3,
    explanation: "The lower() string method returns a lowercase version of the string."
  },
  {
    id: "PY-E32",
    question: "Which string method removes whitespace from both ends by default?",
    options: ["strip()", "remove()", "trimAll()", "clean()"],
    answer: 0,
    explanation: "The strip() method removes leading and trailing whitespace."
  },
  {
    id: "PY-E33",
    question: "Which operator checks whether a value is present in a sequence?",
    options: ["contains", "in", "inside", "has"],
    answer: 1,
    explanation: "The in operator checks membership in sequences and other collections."
  },
  {
    id: "PY-E34",
    question: "Which keyword immediately exits a loop?",
    options: ["stop", "exit", "break", "end"],
    answer: 2,
    explanation: "The break statement terminates the nearest enclosing loop."
  },
  {
    id: "PY-E35",
    question: "What does the continue statement do inside a Python loop?",
    options: ["Ends the program", "Deletes the loop", "Restarts the computer", "Skips to the next iteration"],
    answer: 3,
    explanation: "Continue skips the remaining statements in the current iteration."
  },
  {
    id: "PY-E36",
    question: "Which keyword is used to import a module?",
    options: ["import", "include", "using", "require"],
    answer: 0,
    explanation: "The import keyword makes a module available to the current Python program."
  },
  {
    id: "PY-E37",
    question: "Which standard module provides mathematical functions such as sqrt()?",
    options: ["random", "math", "os", "sys"],
    answer: 1,
    explanation: "The math module provides mathematical operations including square root."
  },
  {
    id: "PY-E38",
    question: "Which function converts a numeric string such as '25' into an integer?",
    options: ["str()", "float()", "int()", "bool()"],
    answer: 2,
    explanation: "int('25') converts the valid numeric string into the integer 25."
  },
  {
    id: "PY-E39",
    question: "Which function converts a value into a string?",
    options: ["int()", "bool()", "list()", "str()"],
    answer: 3,
    explanation: "The str() function returns a string representation of an object."
  },
  {
    id: "PY-E40",
    question: "What is the output of bool(0) in Python?",
    options: ["False", "True", "0", "None"],
    answer: 0,
    explanation: "Zero is a falsy value, so bool(0) evaluates to False."
  },
  {
    id: "PY-E41",
    question: "Which keyword is used to return a value from a function?",
    options: ["send", "return", "yieldValue", "output"],
    answer: 1,
    explanation: "The return statement sends a result back to the function caller."
  },
  {
    id: "PY-E42",
    question: "What happens if a Python function reaches its end without a return statement?",
    options: ["It raises a syntax error", "It returns zero", "It returns None", "It restarts automatically"],
    answer: 2,
    explanation: "A function without an explicit return value implicitly returns None."
  },
  {
    id: "PY-E43",
    question: "Which keyword is used to create an anonymous function in Python?",
    options: ["anonymous", "func", "def", "lambda"],
    answer: 3,
    explanation: "The lambda keyword creates a small anonymous function expression."
  },
  {
    id: "PY-E44",
    question: "Which block is used to handle exceptions in Python?",
    options: ["try-except", "if-else", "for-in", "def-return"],
    answer: 0,
    explanation: "Python uses try and except blocks to handle exceptions."
  },
  {
    id: "PY-E45",
    question: "Which keyword is used to raise an exception manually?",
    options: ["throw", "raise", "error", "except"],
    answer: 1,
    explanation: "The raise statement explicitly raises an exception."
  },
  {
    id: "PY-E46",
    question: "Which function opens a file in Python?",
    options: ["file()", "readFile()", "open()", "loadFile()"],
    answer: 2,
    explanation: "The built-in open() function opens a file and returns a file object."
  },
  {
    id: "PY-E47",
    question: "Which file mode is used to read an existing file?",
    options: ["w", "a", "x", "r"],
    answer: 3,
    explanation: "The r mode opens a file for reading."
  },
  {
    id: "PY-E48",
    question: "Which keyword is used to define a class in Python?",
    options: ["class", "object", "struct", "typeclass"],
    answer: 0,
    explanation: "The class keyword defines a new class."
  },
  {
    id: "PY-E49",
    question: "What is the conventional name of the first parameter of an instance method?",
    options: ["this", "self", "me", "current"],
    answer: 1,
    explanation: "Python conventionally uses self to refer to the current instance."
  },
  {
    id: "PY-E50",
    question: "Which statement correctly describes Python?",
    options: ["It is only a hardware language", "It cannot work with databases", "It is a high-level, general-purpose programming language", "It supports only mathematical programs"],
    answer: 2,
    explanation: "Python is a high-level general-purpose language used in web development, automation, data science, AI, and more."
  }
];


const medium = [
  {
    id: "PY-M01",
    question: "What is the output of len({1, 2, 2, 3})?",
    options: ["4", "3", "2", "1"],
    answer: 1,
    explanation: "Sets store unique elements, so the duplicate 2 is removed and the length is 3."
  },
  {
    id: "PY-M02",
    question: "What does list(range(2, 10, 2)) return?",
    options: ["[2, 4, 6, 8]", "[2, 4, 6, 8, 10]", "[0, 2, 4, 6, 8]", "[2, 3, 4, 5, 6, 7, 8, 9]"],
    answer: 0,
    explanation: "The range starts at 2, increases by 2, and stops before 10."
  },
  {
    id: "PY-M03",
    question: "What is the output of 'Python'[1:4]?",
    options: ["Pyt", "yth", "ytho", "tho"],
    answer: 1,
    explanation: "Slicing includes index 1 and excludes index 4, producing 'yth'."
  },
  {
    id: "PY-M04",
    question: "Which list method adds all elements from another iterable?",
    options: ["append()", "insert()", "extend()", "push()"],
    answer: 2,
    explanation: "extend() iterates over another iterable and adds its elements to the list."
  },
  {
    id: "PY-M05",
    question: "What is the output of [1, 2, 3].pop(1)?",
    options: ["1", "3", "[1, 3]", "2"],
    answer: 3,
    explanation: "pop(1) removes and returns the element at index 1, which is 2."
  },
  {
    id: "PY-M06",
    question: "What does the expression [x * 2 for x in range(4)] produce?",
    options: ["[0, 2, 4, 6]", "[2, 4, 6, 8]", "[0, 1, 2, 3]", "[1, 2, 3, 4]"],
    answer: 0,
    explanation: "The list comprehension doubles each value generated by range(4)."
  },
  {
    id: "PY-M07",
    question: "Which keyword allows a function to modify a variable defined in the enclosing function scope?",
    options: ["global", "nonlocal", "static", "outer"],
    answer: 1,
    explanation: "nonlocal refers to a variable in the nearest enclosing function scope."
  },
  {
    id: "PY-M08",
    question: "What does the enumerate() function provide when iterating over a sequence?",
    options: ["Only the values", "Only the indexes", "Index-value pairs", "Sorted values"],
    answer: 2,
    explanation: "enumerate() produces pairs containing an index and its corresponding value."
  },
  {
    id: "PY-M09",
    question: "What is the purpose of zip() in Python?",
    options: ["Compressing files", "Sorting multiple lists", "Removing duplicates", "Combining corresponding elements from iterables"],
    answer: 3,
    explanation: "zip() groups elements from multiple iterables by their positions."
  },
  {
    id: "PY-M10",
    question: "What does dict.get('age', 0) return if the key 'age' is absent?",
    options: ["0", "None", "KeyError", "False"],
    answer: 0,
    explanation: "The second argument of get() is the default value returned when the key is missing."
  },
  {
    id: "PY-M11",
    question: "Which dictionary method returns key-value pairs?",
    options: ["keys()", "items()", "values()", "pairs()"],
    answer: 1,
    explanation: "items() returns a view containing key-value pairs."
  },
  {
    id: "PY-M12",
    question: "What happens when the same key is assigned twice in a Python dictionary?",
    options: ["Both entries are stored separately", "The dictionary becomes invalid", "The later assignment replaces the earlier value", "A syntax error always occurs"],
    answer: 2,
    explanation: "Dictionary keys are unique, so assigning an existing key updates its value."
  },
  {
    id: "PY-M13",
    question: "Which of the following can be used as a dictionary key?",
    options: ["A list", "A set", "A dictionary", "A tuple containing only hashable elements"],
    answer: 3,
    explanation: "Dictionary keys must be hashable. A tuple is hashable when all its elements are hashable."
  },
  {
    id: "PY-M14",
    question: "What is the result of bool([])?",
    options: ["False", "True", "None", "An error"],
    answer: 0,
    explanation: "An empty list is falsy in Python."
  },
  {
    id: "PY-M15",
    question: "Which operator checks whether two variables refer to the same object?",
    options: ["==", "is", "in", "!"],
    answer: 1,
    explanation: "The is operator checks object identity, while == checks value equality."
  },
  {
    id: "PY-M16",
    question: "What is the output of 7 / 2 in Python 3?",
    options: ["3", "3.0", "3.5", "4"],
    answer: 2,
    explanation: "The / operator performs true division and returns 3.5."
  },
  {
    id: "PY-M17",
    question: "What is the result of -7 // 2 in Python?",
    options: ["-3", "-3.5", "-4", "4"],
    answer: 2,
    explanation: "Floor division rounds toward negative infinity, so -7 // 2 equals -4."
  },
  {
    id: "PY-M18",
    question: "What is the output of 'hello'.replace('l', 'x')?",
    options: ["hexxo", "hexlo", "hello", "hxxxo"],
    answer: 0,
    explanation: "replace() replaces every occurrence of the specified substring by default."
  },
  {
    id: "PY-M19",
    question: "Which method splits a string into a list using whitespace by default?",
    options: ["join()", "split()", "partition()", "strip()"],
    answer: 1,
    explanation: "split() separates a string at whitespace when no separator is supplied."
  },
  {
    id: "PY-M20",
    question: "What does 'separator'.join(['A', 'B', 'C']) do?",
    options: ["Removes all characters", "Creates a tuple", "Joins the strings using 'separator' between them", "Sorts the list"],
    answer: 2,
    explanation: "join() inserts the calling string between each item in the iterable."
  },
  {
    id: "PY-M21",
    question: "Which statement about Python's default function arguments is correct?",
    options: ["They are recreated on every call", "They cannot be lists", "They are always global", "They are evaluated when the function is defined"],
    answer: 3,
    explanation: "Default argument expressions are evaluated once when the function definition executes."
  },
  {
    id: "PY-M22",
    question: "Why should mutable objects generally be avoided as default function arguments?",
    options: ["The same object can be reused across function calls", "They cannot be passed to functions", "They always cause syntax errors", "They are automatically converted to strings"],
    answer: 0,
    explanation: "A mutable default can retain changes between calls because the same object is reused."
  },
  {
    id: "PY-M23",
    question: "What does *args collect inside a function definition?",
    options: ["Keyword arguments in a dictionary", "Extra positional arguments in a tuple", "Only integer arguments", "The function's return value"],
    answer: 1,
    explanation: "*args collects additional positional arguments into a tuple."
  },
  {
    id: "PY-M24",
    question: "What does **kwargs collect inside a function definition?",
    options: ["Extra positional arguments", "A list of return values", "Extra keyword arguments in a dictionary", "Only Boolean values"],
    answer: 2,
    explanation: "**kwargs collects additional keyword arguments into a dictionary."
  },
  {
    id: "PY-M25",
    question: "What is a lambda function commonly used for?",
    options: ["Creating a class", "Opening a file", "Handling inheritance", "Writing a small anonymous function expression"],
    answer: 3,
    explanation: "Lambda expressions are useful for short functions, often passed as arguments to other functions."
  },
  {
    id: "PY-M26",
    question: "What does map(function, iterable) return in Python 3?",
    options: ["A map iterator applying the function to each item", "A sorted list", "A dictionary", "A Boolean value"],
    answer: 0,
    explanation: "map() returns an iterator that applies the supplied function to each element."
  },
  {
    id: "PY-M27",
    question: "What is the purpose of filter()?",
    options: ["To sort all values", "To select elements for which a condition is true", "To convert values into strings", "To remove every element"],
    answer: 1,
    explanation: "filter() produces an iterator containing elements that satisfy the supplied predicate."
  },
  {
    id: "PY-M28",
    question: "Which statement correctly describes a Python iterator?",
    options: ["It must always be a list", "It cannot store strings", "It provides values one at a time through __next__()", "It automatically sorts elements"],
    answer: 2,
    explanation: "An iterator implements the iterator protocol, including __iter__() and __next__()."
  },
  {
    id: "PY-M29",
    question: "Which keyword makes a function produce a generator?",
    options: ["return", "async", "lambda", "yield"],
    answer: 3,
    explanation: "A function containing yield produces a generator that yields values lazily."
  },
  {
    id: "PY-M30",
    question: "What happens when next() is called on an exhausted iterator?",
    options: ["It raises StopIteration", "It returns zero", "It restarts automatically", "It returns None"],
    answer: 0,
    explanation: "An exhausted iterator signals completion by raising StopIteration."
  },
  {
    id: "PY-M31",
    question: "What is the main benefit of a generator expression over building a complete list?",
    options: ["It always runs faster", "It can produce values lazily and reduce memory usage", "It stores all values permanently", "It automatically removes duplicates"],
    answer: 1,
    explanation: "Generator expressions produce values on demand rather than constructing the entire collection at once."
  },
  {
    id: "PY-M32",
    question: "Which special method is commonly called when an object is initialized?",
    options: ["__start__()", "__create__()", "__init__()", "__begin__()"],
    answer: 2,
    explanation: "__init__() initializes an instance after it has been created."
  },
  {
    id: "PY-M33",
    question: "What is the purpose of __str__() in a Python class?",
    options: ["To compare two objects", "To delete an object", "To calculate object size", "To provide a readable string representation"],
    answer: 3,
    explanation: "__str__() defines the human-readable string representation used by str() and print()."
  },
  {
    id: "PY-M34",
    question: "Which built-in function checks whether an object is an instance of a class or its subclass?",
    options: ["isinstance()", "typecheck()", "classof()", "issubclass()"],
    answer: 0,
    explanation: "isinstance() checks whether an object belongs to a specified class or its inheritance hierarchy."
  },
  {
    id: "PY-M35",
    question: "Which function checks whether one class inherits from another class?",
    options: ["isinstance()", "issubclass()", "type()", "hasattr()"],
    answer: 1,
    explanation: "issubclass() checks the inheritance relationship between two classes."
  },
  {
    id: "PY-M36",
    question: "What does super() commonly allow a subclass to do?",
    options: ["Delete its parent class", "Create a global variable", "Access methods from its parent class", "Disable inheritance"],
    answer: 2,
    explanation: "super() provides a proxy for accessing methods in the next class in the method resolution order."
  },
  {
    id: "PY-M37",
    question: "Which exception is raised when accessing a missing dictionary key using square brackets?",
    options: ["IndexError", "ValueError", "TypeError", "KeyError"],
    answer: 3,
    explanation: "A dictionary lookup using a missing key raises KeyError."
  },
  {
    id: "PY-M38",
    question: "Which exception is commonly raised when converting 'abc' to an integer?",
    options: ["ValueError", "KeyError", "NameError", "ImportError"],
    answer: 0,
    explanation: "int('abc') raises ValueError because the string is not a valid integer representation."
  },
  {
    id: "PY-M39",
    question: "What is the purpose of the else block in a try-except statement?",
    options: ["It runs only when an exception occurs", "It runs when no exception occurs in the try block", "It always runs after finally", "It defines a new exception"],
    answer: 1,
    explanation: "The else block executes when the try block completes without raising an exception."
  },
  {
    id: "PY-M40",
    question: "What is the purpose of the with statement when working with files?",
    options: ["To make the file read-only", "To convert the file into a list", "To manage resources and close the file automatically", "To prevent all file exceptions"],
    answer: 2,
    explanation: "A context manager handles resource cleanup, normally closing the file when the block exits."
  },
  {
    id: "PY-M41",
    question: "Which file method reads the entire remaining content as one string?",
    options: ["readline()", "readlines()", "write()", "read()"],
    answer: 3,
    explanation: "read() returns the remaining file content as a single string when used in text mode."
  },
  {
    id: "PY-M42",
    question: "Which mode opens a file for appending data?",
    options: ["a", "r", "x", "t"],
    answer: 0,
    explanation: "Append mode writes new data at the end of an existing file or creates it if absent."
  },
  {
    id: "PY-M43",
    question: "What does the os.path.exists() function check?",
    options: ["Whether a Python package is installed", "Whether a filesystem path exists", "Whether a variable is global", "Whether a file is open"],
    answer: 1,
    explanation: "os.path.exists() returns true when the specified path exists."
  },
  {
    id: "PY-M44",
    question: "Which module is commonly used to generate random numbers in Python?",
    options: ["math", "datetime", "random", "pathlib"],
    answer: 2,
    explanation: "The random module provides functions for pseudo-random number generation."
  },
  {
    id: "PY-M45",
    question: "What does the __name__ variable contain when a Python file is run directly?",
    options: ["The filename with extension", "The current directory", "The Python version", "__main__"],
    answer: 3,
    explanation: "Python assigns __main__ to __name__ when the file is executed as the main program."
  },
  {
    id: "PY-M46",
    question: "What is the purpose of the if __name__ == '__main__': condition?",
    options: ["To run selected code only when the file is executed directly", "To import every installed package", "To create a new class", "To prevent functions from returning values"],
    answer: 0,
    explanation: "This condition separates code intended for direct execution from code imported as a module."
  },
  {
    id: "PY-M47",
    question: "Which Python feature allows a class to define behavior for operators such as +?",
    options: ["Decorators", "Operator overloading", "List slicing", "Exception chaining"],
    answer: 1,
    explanation: "Special methods such as __add__() allow classes to customize operator behavior."
  },
  {
    id: "PY-M48",
    question: "What is a decorator in Python?",
    options: ["A type of loop", "A database table", "A callable that modifies or wraps another function or class", "A variable declaration"],
    answer: 2,
    explanation: "Decorators wrap or modify the behavior of functions or classes without directly changing their source."
  },
  {
    id: "PY-M49",
    question: "What is the purpose of a virtual environment in Python?",
    options: ["To increase CPU speed", "To convert Python into Java", "To share one global package installation across all projects", "To isolate project dependencies"],
    answer: 3,
    explanation: "Virtual environments keep project packages and dependencies separate from other projects."
  },
  {
    id: "PY-M50",
    question: "What does pip primarily do?",
    options: ["Install and manage Python packages", "Compile Python into HTML", "Create operating systems", "Manage computer hardware"],
    answer: 0,
    explanation: "pip is Python's commonly used package installer."
  }
];


const difficult = [
  {
    id: "PY-D01",
    question: "What is the output of this code?\nprint([i*i for i in range(4) if i % 2 == 0])",
    options: ["[0, 4]", "[0, 1, 4, 9]", "[4, 16]", "[0, 2]"],
    answer: 0,
    explanation: "Only 0 and 2 satisfy the condition. Their squares are 0 and 4."
  },
  {
    id: "PY-D02",
    question: "What does the *args parameter collect in a function?",
    options: ["Keyword arguments", "Extra positional arguments", "Only integers", "Return values"],
    answer: 1,
    explanation: "*args collects extra positional arguments into a tuple."
  },
  {
    id: "PY-D03",
    question: "What does **kwargs collect?",
    options: ["Extra positional arguments", "A list of values", "Extra keyword arguments", "A generator"],
    answer: 2,
    explanation: "**kwargs collects extra keyword arguments into a dictionary."
  },
  {
    id: "PY-D04",
    question: "What is the output?\nx = [1, 2]\ny = x\ny.append(3)\nprint(x)",
    options: ["[1, 2]", "[1, 2, 3]", "[3]", "Error"],
    answer: 1,
    explanation: "Both variables refer to the same list object."
  },
  {
    id: "PY-D05",
    question: "Which statement about Python generators is correct?",
    options: ["They store all values immediately", "They use yield to produce values lazily", "They cannot be iterated", "They always return lists"],
    answer: 1,
    explanation: "Generators produce values on demand using yield."
  },
  {
    id: "PY-D06",
    question: "What is the output?\nprint(list(zip([1, 2], ['a', 'b'])))",
    options: ["[(1, 'a'), (2, 'b')]", "[1, 2, 'a', 'b']", "[('a', 1), ('b', 2)]", "Error"],
    answer: 0,
    explanation: "zip pairs corresponding elements from the iterables."
  },
  {
    id: "PY-D07",
    question: "Which method is used to customize object creation in a Python class?",
    options: ["__str__()", "__init__()", "__new__()", "__call__()"],
    answer: 2,
    explanation: "__new__ creates and returns a new instance; __init__ initializes it."
  },
  {
    id: "PY-D08",
    question: "What is the purpose of the super() function?",
    options: ["To delete a parent class", "To access methods from a parent class", "To create a global variable", "To stop inheritance"],
    answer: 1,
    explanation: "super() provides access to methods in the next class in the method resolution order."
  },
  {
    id: "PY-D09",
    question: "What is the output?\nprint(bool([]), bool(' '), bool(0))",
    options: ["False False False", "False True False", "True True False", "False True True"],
    answer: 1,
    explanation: "An empty list and zero are falsey, while a non-empty string containing a space is truthy."
  },
  {
    id: "PY-D10",
    question: "Which data structure is best suited for checking membership efficiently on average?",
    options: ["List", "Tuple", "Set", "String"],
    answer: 2,
    explanation: "Set membership testing is O(1) on average due to hash-based storage."
  },
  {
    id: "PY-D11",
    question: "What is the output?\na = {1, 2, 3}\nb = {3, 4, 5}\nprint(a & b)",
    options: ["{1, 2, 3, 4, 5}", "{1, 2}", "{3}", "{4, 5}"],
    answer: 2,
    explanation: "The & operator returns the intersection of two sets."
  },
  {
    id: "PY-D12",
    question: "Which operator performs floor division in Python?",
    options: ["/", "//", "%", "**"],
    answer: 1,
    explanation: "// performs floor division and rounds the result down."
  },
  {
    id: "PY-D13",
    question: "What is the output?\nprint(-7 % 3)",
    options: ["-1", "1", "2", "-2"],
    answer: 2,
    explanation: "Python's modulo result has the sign of the divisor, so -7 % 3 is 2."
  },
  {
    id: "PY-D14",
    question: "Which statement about dictionary keys is correct?",
    options: ["Keys must be integers", "Keys must be hashable", "Keys must be strings", "Duplicate keys are stored separately"],
    answer: 1,
    explanation: "Dictionary keys must be hashable, such as strings, numbers, or tuples containing hashable values."
  },
  {
    id: "PY-D15",
    question: "What is the output?\nd = {'a': 1, 'b': 2}\nprint(d.get('c', 5))",
    options: ["None", "0", "5", "KeyError"],
    answer: 2,
    explanation: "get() returns the supplied default value when the key is missing."
  },
  {
    id: "PY-D16",
    question: "Which keyword is used to define an asynchronous function?",
    options: ["async", "await", "yield", "parallel"],
    answer: 0,
    explanation: "The async def syntax declares a coroutine function."
  },
  {
    id: "PY-D17",
    question: "What does the await keyword do?",
    options: ["Creates a new thread", "Pauses a coroutine until an awaitable completes", "Terminates the program", "Converts a function into a generator"],
    answer: 1,
    explanation: "await suspends the current coroutine while an awaitable operation completes."
  },
  {
    id: "PY-D18",
    question: "Which module provides tools for working with regular expressions?",
    options: ["string", "regex", "re", "pattern"],
    answer: 2,
    explanation: "Python's built-in re module supports regular expression operations."
  },
  {
    id: "PY-D19",
    question: "What is the purpose of a context manager?",
    options: ["To manage resource setup and cleanup", "To create classes automatically", "To improve arithmetic operations", "To compile Python code"],
    answer: 0,
    explanation: "Context managers handle setup and cleanup, commonly through the with statement."
  },
  {
    id: "PY-D20",
    question: "Which special method enables an object to be used with the with statement?",
    options: ["__enter__() and __exit__()", "__start__() and __stop__()", "__open__() and __close__()", "__begin__() and __end__()"],
    answer: 0,
    explanation: "__enter__ and __exit__ implement the context manager protocol."
  },
  {
    id: "PY-D21",
    question: "What is the output?\nnums = [1, 2, 3]\nprint(list(map(lambda x: x + 1, nums)))",
    options: ["[1, 2, 3]", "[2, 3, 4]", "[1, 3, 5]", "Error"],
    answer: 1,
    explanation: "map applies the lambda function to every element, adding one."
  },
  {
    id: "PY-D22",
    question: "What does filter() return in Python 3?",
    options: ["A list directly", "A tuple", "A filter iterator", "A dictionary"],
    answer: 2,
    explanation: "filter() returns an iterator containing elements that satisfy the condition."
  },
  {
    id: "PY-D23",
    question: "Which built-in function returns both index and value while iterating?",
    options: ["zip()", "enumerate()", "map()", "range()"],
    answer: 1,
    explanation: "enumerate() produces pairs containing an index and its corresponding value."
  },
  {
    id: "PY-D24",
    question: "What is the output?\nprint(sorted([('b', 2), ('a', 3), ('c', 1)]))",
    options: ["[('b', 2), ('a', 3), ('c', 1)]", "[('a', 3), ('b', 2), ('c', 1)]", "[('c', 1), ('b', 2), ('a', 3)]", "Error"],
    answer: 1,
    explanation: "Tuples are sorted lexicographically, starting with their first elements."
  },
  {
    id: "PY-D25",
    question: "Which parameter of sorted() specifies a custom sorting rule?",
    options: ["reverse", "order", "key", "compare"],
    answer: 2,
    explanation: "The key parameter accepts a function used to determine sorting values."
  },
  {
    id: "PY-D26",
    question: "What is the output?\ndef outer():\n    x = 10\n    def inner():\n        return x\n    return inner()\nprint(outer())",
    options: ["0", "10", "None", "NameError"],
    answer: 1,
    explanation: "The inner function accesses x from its enclosing function scope."
  },
  {
    id: "PY-D27",
    question: "Which keyword allows a nested function to modify a variable in its enclosing function?",
    options: ["global", "static", "nonlocal", "outer"],
    answer: 2,
    explanation: "nonlocal allows assignment to a variable in the nearest enclosing function scope."
  },
  {
    id: "PY-D28",
    question: "What is the output?\ndef add(item, values=[]):\n    values.append(item)\n    return values\nprint(add(1))\nprint(add(2))",
    options: ["[1] then [2]", "[1] then [1, 2]", "[1, 2] then [1, 2]", "Error"],
    answer: 1,
    explanation: "Default mutable arguments are created once and reused across function calls."
  },
  {
    id: "PY-D29",
    question: "Which is the safest way to avoid the mutable default argument problem?",
    options: ["Use an empty list directly", "Use None and create a new list inside", "Use a global list", "Use a tuple and modify it"],
    answer: 1,
    explanation: "Using None as the default and creating a list inside the function avoids shared mutable state."
  },
  {
    id: "PY-D30",
    question: "What does the copy.deepcopy() function do?",
    options: ["Copies only the outer object", "Creates a recursive independent copy", "Deletes nested objects", "Converts an object to a string"],
    answer: 1,
    explanation: "deepcopy recursively copies nested objects rather than retaining references to them."
  },
  {
    id: "PY-D31",
    question: "Which statement about Python's Global Interpreter Lock (GIL) is generally correct in standard CPython builds?",
    options: ["It allows only one thread to execute Python bytecode at a time", "It prevents all multiprocessing", "It makes every program single-threaded", "It automatically parallelizes CPU tasks"],
    answer: 0,
    explanation: "The GIL traditionally allows only one thread at a time to execute Python bytecode in standard CPython builds."
  },
  {
    id: "PY-D32",
    question: "Which module is commonly used to create separate processes?",
    options: ["threading", "multiprocessing", "asyncio", "socket"],
    answer: 1,
    explanation: "The multiprocessing module provides process-based parallelism."
  },
  {
    id: "PY-D33",
    question: "What is the time complexity of average-case dictionary lookup?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
    answer: 0,
    explanation: "Hash-table-based dictionary lookup is O(1) on average."
  },
  {
    id: "PY-D34",
    question: "Which exception is raised when an iterator has no more items?",
    options: ["ValueError", "IndexError", "StopIteration", "EOFError"],
    answer: 2,
    explanation: "StopIteration signals that an iterator has been exhausted."
  },
  {
    id: "PY-D35",
    question: "What is the purpose of the finally block in exception handling?",
    options: ["It runs only when an exception occurs", "It runs after try/except processing in normal control flow", "It catches every syntax error", "It replaces the except block"],
    answer: 1,
    explanation: "finally is used for cleanup and normally executes whether or not an exception occurred."
  },
  {
    id: "PY-D36",
    question: "Which statement correctly raises a custom exception?",
    options: ["throw MyError()", "raise MyError()", "except MyError()", "error MyError()"],
    answer: 1,
    explanation: "The raise keyword explicitly raises an exception instance or class."
  },
  {
    id: "PY-D37",
    question: "What does the @property decorator provide?",
    options: ["A way to access a method like an attribute", "Automatic database connection", "Multiple inheritance", "A new module"],
    answer: 0,
    explanation: "@property allows a method to be accessed using attribute syntax."
  },
  {
    id: "PY-D38",
    question: "Which decorator is used to define a class method?",
    options: ["@staticmethod", "@classmethod", "@property", "@abstractmethod"],
    answer: 1,
    explanation: "@classmethod receives the class as its first argument, conventionally named cls."
  },
  {
    id: "PY-D39",
    question: "What is the main difference between @staticmethod and @classmethod?",
    options: ["staticmethod receives self", "classmethod receives cls automatically", "Both always receive self", "staticmethod can only be used outside classes"],
    answer: 1,
    explanation: "A class method receives the class as its first argument; a static method receives no automatic first argument."
  },
  {
    id: "PY-D40",
    question: "Which module is commonly used to serialize Python objects into JSON?",
    options: ["pickle", "json", "marshal", "csv"],
    answer: 1,
    explanation: "The json module converts supported Python data into JSON and back."
  },
  {
    id: "PY-D41",
    question: "What is the main security concern with unpickling untrusted data?",
    options: ["It always loses precision", "It can execute arbitrary code", "It only supports strings", "It prevents file access"],
    answer: 1,
    explanation: "Unpickling malicious data can execute arbitrary code, so untrusted pickle data should not be loaded."
  },
  {
    id: "PY-D42",
    question: "Which statement about Python's @dataclass decorator is correct?",
    options: ["It automatically generates common methods such as __init__", "It converts every class into an abstract class", "It prevents object creation", "It creates a database table"],
    answer: 0,
    explanation: "@dataclass can generate methods such as __init__, __repr__, and comparison methods."
  },
  {
    id: "PY-D43",
    question: "What is method resolution order (MRO)?",
    options: ["The order in which Python searches classes for a method", "The order in which variables are deleted", "The order in which modules are installed", "The order in which objects are stored"],
    answer: 0,
    explanation: "MRO defines the order used to search classes when resolving inherited attributes and methods."
  },
  {
    id: "PY-D44",
    question: "Which method displays the method resolution order of a class?",
    options: ["Class.order()", "Class.mro()", "Class.resolve()", "Class.inherit()"],
    answer: 1,
    explanation: "The mro() method returns the class's method resolution order."
  },
  {
    id: "PY-D45",
    question: "What does the __slots__ declaration primarily help control?",
    options: ["Allowed instance attributes and instance storage", "Network connections", "Loop execution", "Module imports"],
    answer: 0,
    explanation: "__slots__ declares permitted instance attributes and can reduce per-instance memory usage."
  },
  {
    id: "PY-D46",
    question: "Which expression creates a shallow copy of a list?",
    options: ["list.copy()", "list.clear()", "list.sort()", "list.reverse()"],
    answer: 0,
    explanation: "copy() creates a new outer list while retaining references to nested objects."
  },
  {
    id: "PY-D47",
    question: "What is the output?\nvalues = [1, 2, 3, 4]\nprint(values[1:4:2])",
    options: ["[1, 3]", "[2, 4]", "[2, 3, 4]", "[1, 2, 3]"],
    answer: 1,
    explanation: "The slice starts at index 1, stops before index 4, and takes every second element."
  },
  {
    id: "PY-D48",
    question: "Which statement about Python's type hints is correct?",
    options: ["They always enforce types at runtime", "They are primarily used for static analysis and tooling", "They replace exception handling", "They prevent dynamic typing"],
    answer: 1,
    explanation: "Type hints support readability, editors, and static type checkers but are not generally enforced at runtime."
  },
  {
    id: "PY-D49",
    question: "What does the __name__ == '__main__' check identify?",
    options: ["Whether a module is imported", "Whether a module is being run as the main program", "Whether a class has a constructor", "Whether a function is recursive"],
    answer: 1,
    explanation: "When a file is executed directly, its __name__ is set to '__main__'."
  },
  {
    id: "PY-D50",
    question: "Which approach is most appropriate for managing dependencies in a Python project?",
    options: ["Install every package globally without tracking", "Use a virtual environment and record dependencies", "Copy packages into every source file", "Avoid package version information"],
    answer: 1,
    explanation: "Virtual environments isolate project dependencies, while a requirements file can record package versions."
  }
];


const pythonQuestions = {
  Easy: easy,
  Medium: medium,
  Difficult: difficult
};

export default pythonQuestions;
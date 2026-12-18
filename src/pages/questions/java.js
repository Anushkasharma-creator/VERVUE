const easy = [
  {
    id: "JA-E01",
    question: "Who developed the Java programming language?",
    options: ["Dennis Ritchie", "James Gosling", "Bjarne Stroustrup", "Guido van Rossum"],
    answer: 1,
    explanation: "James Gosling and his team at Sun Microsystems developed Java."
  },
  {
    id: "JA-E02",
    question: "Which company originally developed Java?",
    options: ["Microsoft", "Google", "Sun Microsystems", "IBM"],
    answer: 2,
    explanation: "Java was originally developed by Sun Microsystems."
  },
  {
    id: "JA-E03",
    question: "Which file extension is used for Java source files?",
    options: [".class", ".java", ".js", ".jar"],
    answer: 1,
    explanation: "Java source code files use the .java extension."
  },
  {
    id: "JA-E04",
    question: "Which method is the entry point of a standard Java application?",
    options: ["start()", "run()", "main()", "init()"],
    answer: 2,
    explanation: "The main method is the standard entry point of a Java application."
  },
  {
    id: "JA-E05",
    question: "Which keyword is used to declare a class in Java?",
    options: ["class", "define", "struct", "object"],
    answer: 0,
    explanation: "The class keyword declares a class in Java."
  },
  {
    id: "JA-E06",
    question: "Which of these is not a primitive data type in Java?",
    options: ["int", "char", "boolean", "String"],
    answer: 3,
    explanation: "String is a class, not a primitive data type."
  },
  {
    id: "JA-E07",
    question: "Which data type stores a single character in Java?",
    options: ["String", "char", "character", "byte"],
    answer: 1,
    explanation: "The char data type stores a single UTF-16 code unit."
  },
  {
    id: "JA-E08",
    question: "Which keyword is used to create an object in Java?",
    options: ["make", "create", "new", "object"],
    answer: 2,
    explanation: "The new keyword creates an object by allocating memory for it."
  },
  {
    id: "JA-E09",
    question: "Which operator is used for multiplication?",
    options: ["+", "*", "/", "%"],
    answer: 1,
    explanation: "The * operator performs multiplication."
  },
  {
    id: "JA-E10",
    question: "What is the default value of an int instance variable in Java?",
    options: ["null", "1", "0", "undefined"],
    answer: 2,
    explanation: "Instance variables of type int are initialized to 0 by default."
  },
  {
    id: "JA-E11",
    question: "Which keyword is used to inherit a class in Java?",
    options: ["implements", "extends", "inherits", "super"],
    answer: 1,
    explanation: "The extends keyword establishes class inheritance."
  },
  {
    id: "JA-E12",
    question: "Which keyword is used to implement an interface?",
    options: ["extends", "implements", "interface", "inherit"],
    answer: 1,
    explanation: "A class uses implements to implement an interface."
  },
  {
    id: "JA-E13",
    question: "Which symbol terminates most Java statements?",
    options: [":", ".", ";", ","],
    answer: 2,
    explanation: "Most Java statements end with a semicolon."
  },
  {
    id: "JA-E14",
    question: "Which method is used to display output in Java?",
    options: ["System.out.println()", "Console.write()", "print.output()", "Display()"],
    answer: 0,
    explanation: "System.out.println() prints output followed by a new line."
  },
  {
    id: "JA-E15",
    question: "Which package is automatically imported in every Java source file?",
    options: ["java.util", "java.io", "java.lang", "java.net"],
    answer: 2,
    explanation: "The java.lang package is automatically available."
  },
  {
    id: "JA-E16",
    question: "Which loop executes its body at least once?",
    options: ["for", "while", "do-while", "enhanced for"],
    answer: 2,
    explanation: "A do-while loop checks its condition after executing the body."
  },
  {
    id: "JA-E17",
    question: "Which keyword immediately exits a loop?",
    options: ["skip", "break", "continue", "stop"],
    answer: 1,
    explanation: "The break statement terminates the nearest enclosing loop."
  },
  {
    id: "JA-E18",
    question: "Which statement skips the current loop iteration?",
    options: ["break", "exit", "continue", "return"],
    answer: 2,
    explanation: "continue skips the remaining statements in the current iteration."
  },
  {
    id: "JA-E19",
    question: "Which operator compares two primitive values for equality?",
    options: ["=", "==", "!=", "equals"],
    answer: 1,
    explanation: "The == operator compares primitive values for equality."
  },
  {
    id: "JA-E20",
    question: "Which method compares the contents of two Java strings?",
    options: ["compare()", "==", "equals()", "same()"],
    answer: 2,
    explanation: "equals() compares the contents of String objects."
  },
  {
    id: "JA-E21",
    question: "Which keyword prevents a variable from being reassigned?",
    options: ["static", "constant", "final", "fixed"],
    answer: 2,
    explanation: "A final variable can be assigned only once."
  },
  {
    id: "JA-E22",
    question: "Which access modifier allows access only within the same class?",
    options: ["public", "protected", "private", "default"],
    answer: 2,
    explanation: "The private modifier restricts access to the declaring class."
  },
  {
    id: "JA-E23",
    question: "Which access modifier provides the widest visibility?",
    options: ["private", "protected", "public", "default"],
    answer: 2,
    explanation: "Public members can be accessed from any class, subject to module and package accessibility."
  },
  {
    id: "JA-E24",
    question: "What is a constructor in Java?",
    options: ["A method that destroys objects", "A special member used to initialize objects", "A loop structure", "A package declaration"],
    answer: 1,
    explanation: "A constructor initializes a newly created object."
  },
  {
    id: "JA-E25",
    question: "What is the name of a constructor?",
    options: ["Any chosen name", "Same as the class name", "Always main", "Always init"],
    answer: 1,
    explanation: "A constructor has the same name as its class."
  },
  {
    id: "JA-E26",
    question: "Which keyword refers to the current object?",
    options: ["self", "this", "current", "super"],
    answer: 1,
    explanation: "The this keyword refers to the current object."
  },
  {
    id: "JA-E27",
    question: "Which keyword refers to the immediate parent class?",
    options: ["this", "parent", "super", "base"],
    answer: 2,
    explanation: "The super keyword refers to members of the immediate superclass."
  },
  {
    id: "JA-E28",
    question: "Which concept allows one method name to have multiple parameter lists?",
    options: ["Overriding", "Overloading", "Encapsulation", "Abstraction"],
    answer: 1,
    explanation: "Method overloading defines multiple methods with the same name but different parameter lists."
  },
  {
    id: "JA-E29",
    question: "Which OOP concept hides internal implementation details?",
    options: ["Inheritance", "Abstraction", "Compilation", "Iteration"],
    answer: 1,
    explanation: "Abstraction exposes essential features while hiding implementation details."
  },
  {
    id: "JA-E30",
    question: "Which OOP concept combines data and methods into a single unit?",
    options: ["Encapsulation", "Polymorphism", "Inheritance", "Recursion"],
    answer: 0,
    explanation: "Encapsulation bundles data and related methods within a class."
  },
  {
    id: "JA-E31",
    question: "What is polymorphism in Java?",
    options: ["One class having no methods", "One interface or reference supporting different implementations", "Deleting an object", "Converting code into comments"],
    answer: 1,
    explanation: "Polymorphism allows the same interface or reference type to represent different implementations."
  },
  {
    id: "JA-E32",
    question: "Which keyword declares an abstract class?",
    options: ["virtual", "abstract", "interface", "static"],
    answer: 1,
    explanation: "The abstract keyword declares an abstract class or method."
  },
  {
    id: "JA-E33",
    question: "Can an abstract class be instantiated directly?",
    options: ["Yes, always", "No", "Only inside main()", "Only with static"],
    answer: 1,
    explanation: "An abstract class cannot be instantiated directly."
  },
  {
    id: "JA-E34",
    question: "Which collection stores elements in insertion order and allows duplicates?",
    options: ["HashSet", "ArrayList", "TreeSet", "HashMap"],
    answer: 1,
    explanation: "ArrayList maintains element order and permits duplicate values."
  },
  {
    id: "JA-E35",
    question: "Which collection stores unique elements?",
    options: ["ArrayList", "LinkedList", "HashSet", "Vector"],
    answer: 2,
    explanation: "HashSet stores unique elements and does not guarantee iteration order."
  },
  {
    id: "JA-E36",
    question: "Which interface represents a collection of key-value pairs?",
    options: ["List", "Set", "Map", "Queue"],
    answer: 2,
    explanation: "Map stores mappings between unique keys and values."
  },
  {
    id: "JA-E37",
    question: "Which class is commonly used for mutable strings?",
    options: ["String", "StringBuilder", "Character", "StringLiteral"],
    answer: 1,
    explanation: "StringBuilder allows modification of character sequences without creating a new String each time."
  },
  {
    id: "JA-E38",
    question: "Which class provides synchronized mutable string operations?",
    options: ["StringBuilder", "StringBuffer", "String", "CharArray"],
    answer: 1,
    explanation: "StringBuffer provides synchronized methods for mutable string operations."
  },
  {
    id: "JA-E39",
    question: "Which keyword is used to handle exceptions?",
    options: ["try", "check", "error", "catching"],
    answer: 0,
    explanation: "The try block contains code that may throw an exception."
  },
  {
    id: "JA-E40",
    question: "Which block handles an exception thrown from a try block?",
    options: ["finally", "catch", "throw", "throws"],
    answer: 1,
    explanation: "A catch block handles matching exceptions thrown by the associated try block."
  },
  {
    id: "JA-E41",
    question: "Which block is commonly used for cleanup after exception handling?",
    options: ["catch", "final", "finally", "cleanup"],
    answer: 2,
    explanation: "The finally block is commonly used for cleanup operations."
  },
  {
    id: "JA-E42",
    question: "Which keyword explicitly throws an exception?",
    options: ["throws", "throw", "catch", "try"],
    answer: 1,
    explanation: "The throw keyword explicitly throws an exception object."
  },
  {
    id: "JA-E43",
    question: "Which keyword declares exceptions that a method may pass to its caller?",
    options: ["throw", "throws", "exception", "catch"],
    answer: 1,
    explanation: "The throws clause declares exceptions that a method may throw."
  },
  {
    id: "JA-E44",
    question: "Which class is the root of Java's class hierarchy?",
    options: ["Main", "Object", "System", "Class"],
    answer: 1,
    explanation: "java.lang.Object is the root superclass of Java classes."
  },
  {
    id: "JA-E45",
    question: "Which tool compiles Java source code?",
    options: ["java", "javac", "javadoc", "jar"],
    answer: 1,
    explanation: "The javac compiler converts Java source files into bytecode class files."
  },
  {
    id: "JA-E46",
    question: "Which component executes Java bytecode?",
    options: ["JVM", "JDK", "JAR", "IDE"],
    answer: 0,
    explanation: "The Java Virtual Machine executes Java bytecode."
  },
  {
    id: "JA-E47",
    question: "What does JDK stand for?",
    options: ["Java Development Kit", "Java Data Kernel", "Java Deployment Key", "Java Design Kit"],
    answer: 0,
    explanation: "JDK stands for Java Development Kit."
  },
  {
    id: "JA-E48",
    question: "What does JRE stand for?",
    options: ["Java Runtime Environment", "Java Resource Editor", "Java Remote Engine", "Java Reference Extension"],
    answer: 0,
    explanation: "JRE stands for Java Runtime Environment."
  },
  {
    id: "JA-E49",
    question: "Which keyword is used to declare a package?",
    options: ["import", "package", "namespace", "include"],
    answer: 1,
    explanation: "The package keyword declares the package to which a Java class belongs."
  },
  {
    id: "JA-E50",
    question: "Which keyword makes a member belong to the class rather than individual instances?",
    options: ["final", "static", "private", "abstract"],
    answer: 1,
    explanation: "A static member belongs to the class itself rather than to each object."
  }
];


const medium = [
  {
    id: "JA-M01",
    question: "What is the output?\nint x = 5;\nSystem.out.println(x++ + ++x);",
    options: ["10", "11", "12", "13"],
    answer: 2,
    explanation: "x++ returns 5 and increments x to 6. ++x increments it to 7 and returns 7. The sum is 12."
  },
  {
    id: "JA-M02",
    question: "Which statement about method overloading is correct?",
    options: ["Methods must have different names", "Methods must differ in parameter lists", "Return type alone is sufficient", "Only constructors can be overloaded"],
    answer: 1,
    explanation: "Overloaded methods have the same name but different parameter lists."
  },
  {
    id: "JA-M03",
    question: "What happens when a subclass overrides a superclass method?",
    options: ["The superclass method is deleted", "The subclass provides its own implementation", "The method becomes static", "The class cannot be instantiated"],
    answer: 1,
    explanation: "Overriding allows a subclass to provide a specific implementation of an inherited method."
  },
  {
    id: "JA-M04",
    question: "Which annotation indicates that a method is intended to override a superclass method?",
    options: ["@Override", "@Inherited", "@Method", "@Super"],
    answer: 0,
    explanation: "@Override allows the compiler to check that the method correctly overrides an inherited method."
  },
  {
    id: "JA-M05",
    question: "What is the output?\nString s = \"Java\";\ns.concat(\" Programming\");\nSystem.out.println(s);",
    options: ["Java Programming", "Java", "Programming", "Compilation error"],
    answer: 1,
    explanation: "Strings are immutable. concat() returns a new string, but its result was not assigned."
  },
  {
    id: "JA-M06",
    question: "Which statement about Java constructors is correct?",
    options: ["Constructors have a return type", "Constructors can be overloaded", "Constructors must be static", "Constructors are inherited"],
    answer: 1,
    explanation: "A class can define multiple constructors with different parameter lists."
  },
  {
    id: "JA-M07",
    question: "What is the output?\nint[] a = {2, 4, 6};\nSystem.out.println(a.length);",
    options: ["2", "3", "4", "6"],
    answer: 1,
    explanation: "The length field of the array returns the number of elements, which is 3."
  },
  {
    id: "JA-M08",
    question: "Which exception occurs when an array is accessed using an invalid index?",
    options: ["NullPointerException", "ArithmeticException", "ArrayIndexOutOfBoundsException", "NumberFormatException"],
    answer: 2,
    explanation: "Accessing an array index outside its valid range throws ArrayIndexOutOfBoundsException."
  },
  {
    id: "JA-M09",
    question: "What is the output?\nint[][] a = {{1, 2}, {3, 4}};\nSystem.out.println(a[1][0]);",
    options: ["1", "2", "3", "4"],
    answer: 2,
    explanation: "Row index 1 and column index 0 refer to the value 3."
  },
  {
    id: "JA-M10",
    question: "Which loop is commonly used to iterate through an array without manually managing an index?",
    options: ["do-while", "Enhanced for loop", "Infinite loop", "Nested while loop"],
    answer: 1,
    explanation: "The enhanced for loop visits each element of an array or iterable."
  },
  {
    id: "JA-M11",
    question: "What is the output?\nint x = 10;\nif (x > 5 && x < 15)\n    System.out.println(\"Yes\");\nelse\n    System.out.println(\"No\");",
    options: ["Yes", "No", "10", "Compilation error"],
    answer: 0,
    explanation: "Both conditions are true, so the if block executes."
  },
  {
    id: "JA-M12",
    question: "Which operator performs a short-circuit logical OR?",
    options: ["|", "||", "&", "^"],
    answer: 1,
    explanation: "The || operator does not evaluate its second operand when the first operand is already true."
  },
  {
    id: "JA-M13",
    question: "What is the output?\nSystem.out.println(10 / 3);",
    options: ["3.33", "3", "4", "3.0"],
    answer: 1,
    explanation: "Both operands are integers, so integer division produces 3."
  },
  {
    id: "JA-M14",
    question: "Which conversion is an example of widening primitive conversion?",
    options: ["double to int", "long to short", "int to long", "float to byte"],
    answer: 2,
    explanation: "Converting int to long is a widening conversion and is performed automatically."
  },
  {
    id: "JA-M15",
    question: "What is explicit type casting used for?",
    options: ["Converting a value to another compatible type manually", "Creating an object", "Declaring a package", "Handling exceptions"],
    answer: 0,
    explanation: "Explicit casting requests conversion to a specified type, such as double to int."
  },
  {
    id: "JA-M16",
    question: "Which keyword is used to prevent a method from being overridden?",
    options: ["static", "private", "final", "abstract"],
    answer: 2,
    explanation: "A final method cannot be overridden by subclasses."
  },
  {
    id: "JA-M17",
    question: "Can a Java class extend more than one class directly?",
    options: ["Yes", "No", "Only if classes are abstract", "Only if classes are final"],
    answer: 1,
    explanation: "Java does not support multiple inheritance of classes."
  },
  {
    id: "JA-M18",
    question: "Can a Java class implement multiple interfaces?",
    options: ["No", "Yes", "Only one interface", "Only abstract classes can"],
    answer: 1,
    explanation: "A Java class can implement multiple interfaces."
  },
  {
    id: "JA-M19",
    question: "Which statement about interface variables is correct?",
    options: ["They are private by default", "They are public static final by default", "They are protected", "They are always instance variables"],
    answer: 1,
    explanation: "Fields declared in an interface are implicitly public, static, and final."
  },
  {
    id: "JA-M20",
    question: "Which keyword is used to define a constant-like class member?",
    options: ["const", "final", "fixed", "constant"],
    answer: 1,
    explanation: "The final keyword prevents reassignment of a variable after initialization."
  },
  {
    id: "JA-M21",
    question: "What is the output?\nString a = new String(\"Hello\");\nString b = new String(\"Hello\");\nSystem.out.println(a == b);",
    options: ["true", "false", "Hello", "Compilation error"],
    answer: 1,
    explanation: "The == operator compares object references. These are two separate objects."
  },
  {
    id: "JA-M22",
    question: "Which method converts a string into an integer?",
    options: ["Integer.parseInt()", "Integer.toString()", "String.valueOfInt()", "int.convert()"],
    answer: 0,
    explanation: "Integer.parseInt() parses a numeric string and returns an int."
  },
  {
    id: "JA-M23",
    question: "What happens when Integer.parseInt(\"abc\") is executed?",
    options: ["Returns 0", "Returns null", "Throws NumberFormatException", "Throws IOException"],
    answer: 2,
    explanation: "The string does not represent a valid integer, so NumberFormatException is thrown."
  },
  {
    id: "JA-M24",
    question: "Which collection allows insertion and removal at both ends?",
    options: ["ArrayDeque", "HashMap", "TreeSet", "HashSet"],
    answer: 0,
    explanation: "ArrayDeque implements Deque and supports operations at both ends."
  },
  {
    id: "JA-M25",
    question: "Which interface is the parent interface of List and Set?",
    options: ["Map", "Collection", "Iterator", "Comparable"],
    answer: 1,
    explanation: "List and Set are subinterfaces of Collection."
  },
  {
    id: "JA-M26",
    question: "Which collection maintains elements in sorted order by default?",
    options: ["HashSet", "TreeSet", "ArrayList", "LinkedHashSet"],
    answer: 1,
    explanation: "TreeSet stores unique elements in their natural ordering or according to a comparator."
  },
  {
    id: "JA-M27",
    question: "Which Map implementation maintains insertion order?",
    options: ["HashMap", "TreeMap", "LinkedHashMap", "Hashtable"],
    answer: 2,
    explanation: "LinkedHashMap maintains a predictable insertion order by default."
  },
  {
    id: "JA-M28",
    question: "What does an Iterator's next() method do?",
    options: ["Removes all elements", "Returns the next element", "Sorts the collection", "Resets the iterator"],
    answer: 1,
    explanation: "next() returns the next element in the iteration."
  },
  {
    id: "JA-M29",
    question: "Which method checks whether an Iterator has another element?",
    options: ["next()", "available()", "hasNext()", "contains()"],
    answer: 2,
    explanation: "hasNext() returns true if another element is available."
  },
  {
    id: "JA-M30",
    question: "Which exception is commonly associated with dereferencing a null reference?",
    options: ["IOException", "NullPointerException", "ClassCastException", "SQLException"],
    answer: 1,
    explanation: "Accessing a member through a null reference causes NullPointerException."
  },
  {
    id: "JA-M31",
    question: "Which of these is a checked exception?",
    options: ["NullPointerException", "ArithmeticException", "IOException", "ArrayIndexOutOfBoundsException"],
    answer: 2,
    explanation: "IOException is checked and must be caught or declared with throws."
  },
  {
    id: "JA-M32",
    question: "Which superclass represents most unchecked exceptions?",
    options: ["IOException", "RuntimeException", "Throwable directly only", "SQLException"],
    answer: 1,
    explanation: "RuntimeException and its subclasses are unchecked exceptions."
  },
  {
    id: "JA-M33",
    question: "What is the purpose of a try-with-resources statement?",
    options: ["Automatically close supported resources", "Create multiple threads", "Skip exception checking", "Compile source code"],
    answer: 0,
    explanation: "Try-with-resources automatically closes resources that implement AutoCloseable."
  },
  {
    id: "JA-M34",
    question: "Which interface should a resource implement to work with try-with-resources?",
    options: ["Serializable", "Runnable", "AutoCloseable", "Comparable"],
    answer: 2,
    explanation: "AutoCloseable provides the close() method used by try-with-resources."
  },
  {
    id: "JA-M35",
    question: "Which class is commonly used to read text from a file line by line?",
    options: ["BufferedReader", "FileWriter", "PrintWriter", "FileOutputStream"],
    answer: 0,
    explanation: "BufferedReader provides readLine() for reading text line by line."
  },
  {
    id: "JA-M36",
    question: "Which class is designed for writing character data to a file?",
    options: ["FileReader", "FileWriter", "FileInputStream", "Scanner"],
    answer: 1,
    explanation: "FileWriter writes character data to a file."
  },
  {
    id: "JA-M37",
    question: "Which interface allows an object to define its natural ordering?",
    options: ["Comparator", "Comparable", "Iterable", "Serializable"],
    answer: 1,
    explanation: "Comparable defines natural ordering through the compareTo() method."
  },
  {
    id: "JA-M38",
    question: "Which interface is commonly used to define an external custom ordering?",
    options: ["Comparable", "Comparator", "Cloneable", "Runnable"],
    answer: 1,
    explanation: "Comparator defines custom ordering through the compare() method."
  },
  {
    id: "JA-M39",
    question: "Which keyword declares a class-level member?",
    options: ["static", "volatile", "transient", "native"],
    answer: 0,
    explanation: "The static keyword declares a member associated with the class."
  },
  {
    id: "JA-M40",
    question: "Which method is called when a thread starts execution?",
    options: ["run() directly only", "start()", "execute()", "begin()"],
    answer: 1,
    explanation: "start() initiates a new thread, which then invokes its run() method."
  },
  {
    id: "JA-M41",
    question: "Which interface can be implemented to define a task for a thread?",
    options: ["Runnable", "Serializable", "Comparable", "Cloneable"],
    answer: 0,
    explanation: "Runnable defines the run() method for a task executed by a thread."
  },
  {
    id: "JA-M42",
    question: "What does the synchronized keyword help control?",
    options: ["Access to shared resources by multiple threads", "Class inheritance", "File extensions", "Object serialization"],
    answer: 0,
    explanation: "synchronized provides mutual exclusion for code protected by the same monitor."
  },
  {
    id: "JA-M43",
    question: "Which method makes the current thread wait for another thread to finish?",
    options: ["sleep()", "join()", "waitFor()", "pause()"],
    answer: 1,
    explanation: "join() waits for the target thread to terminate."
  },
  {
    id: "JA-M44",
    question: "Which keyword is used to declare an enum type?",
    options: ["enumeration", "enum", "constant", "group"],
    answer: 1,
    explanation: "The enum keyword defines a fixed set of named constants."
  },
  {
    id: "JA-M45",
    question: "Which statement about Java packages is correct?",
    options: ["They organize related classes and interfaces", "They execute bytecode", "They replace constructors", "They store only primitive variables"],
    answer: 0,
    explanation: "Packages organize related types and help manage namespaces and access."
  },
  {
    id: "JA-M46",
    question: "Which keyword imports a class or package into a Java source file?",
    options: ["include", "using", "import", "package"],
    answer: 2,
    explanation: "The import statement allows types to be referred to by their simple names."
  },
  {
    id: "JA-M47",
    question: "What is the purpose of garbage collection in Java?",
    options: ["Recover memory occupied by unreachable objects", "Delete source files", "Compile classes", "Close every open file automatically"],
    answer: 0,
    explanation: "Garbage collection reclaims heap memory occupied by objects that are no longer reachable."
  },
  {
    id: "JA-M48",
    question: "Which keyword is used to create an anonymous class instance?",
    options: ["anonymous", "new", "static", "instance"],
    answer: 1,
    explanation: "An anonymous class is declared and instantiated using the new expression."
  },
  {
    id: "JA-M49",
    question: "Which functional interface represents an operation that accepts one argument and returns a result?",
    options: ["Runnable", "Consumer", "Function", "Supplier"],
    answer: 2,
    explanation: "Function<T, R> accepts a value of type T and produces a result of type R."
  },
  {
    id: "JA-M50",
    question: "Which Java feature allows concise implementation of functional interfaces?",
    options: ["Lambda expressions", "Packages", "Constructors", "Primitive casting"],
    answer: 0,
    explanation: "Lambda expressions provide a concise way to implement functional interfaces."
  }
];


const difficult = [
  {
    id: "JA-D01",
    question: "What is the output?\nclass Test {\n  public static void main(String[] args) {\n    Integer a = 127;\n    Integer b = 127;\n    System.out.println(a == b);\n  }\n}",
    options: ["true", "false", "Compilation error", "Runtime error"],
    answer: 0,
    explanation: "Java caches Integer objects for values from -128 to 127, so both references point to the same cached object."
  },
  {
    id: "JA-D02",
    question: "What is the output?\nString s1 = \"Java\";\nString s2 = \"Ja\" + \"va\";\nSystem.out.println(s1 == s2);",
    options: ["true", "false", "null", "Compilation error"],
    answer: 0,
    explanation: "Compile-time constant string concatenation is resolved to the same interned string literal."
  },
  {
    id: "JA-D03",
    question: "Which statement about Java's method dispatch is correct?",
    options: ["Overloaded methods are selected at runtime", "Overridden instance methods are dynamically dispatched", "Private methods are always overridden", "Static methods use runtime polymorphism"],
    answer: 1,
    explanation: "Overridden instance methods are selected according to the actual object's runtime class."
  },
  {
    id: "JA-D04",
    question: "What happens when a subclass declares a static method with the same signature as a superclass static method?",
    options: ["Runtime overriding occurs", "The method is hidden", "Compilation always fails", "The superclass method is deleted"],
    answer: 1,
    explanation: "Static methods are hidden rather than overridden."
  },
  {
    id: "JA-D05",
    question: "Which statement about covariant return types is correct?",
    options: ["An overriding method may return a subtype of the original return type", "An overriding method must return void", "Return types must always be unrelated", "Only constructors support covariant returns"],
    answer: 0,
    explanation: "Java permits an overriding method to return a more specific reference type."
  },
  {
    id: "JA-D06",
    question: "What is the output?\nclass A { int x = 10; }\nclass B extends A { int x = 20; }\nA obj = new B();\nSystem.out.println(obj.x);",
    options: ["10", "20", "30", "Compilation error"],
    answer: 0,
    explanation: "Fields are resolved using the reference type, so obj.x accesses A's field."
  },
  {
    id: "JA-D07",
    question: "Which statement about constructor chaining is correct?",
    options: ["this() calls another constructor in the same class", "super() always calls a child constructor", "Constructors cannot call other constructors", "this() can appear anywhere in a constructor"],
    answer: 0,
    explanation: "this() invokes another constructor in the same class and must be the first statement when used."
  },
  {
    id: "JA-D08",
    question: "What is the result of calling a constructor that does not explicitly invoke this() or super()?",
    options: ["No constructor executes", "The compiler inserts an implicit no-argument super() call when applicable", "The object is automatically null", "The program always fails"],
    answer: 1,
    explanation: "Java inserts an implicit no-argument superclass constructor invocation when the constructor does not explicitly invoke another constructor."
  },
  {
    id: "JA-D09",
    question: "Which statement about Java's initialization order is correct?",
    options: ["Instance initializers run before superclass construction", "Superclass initialization occurs before subclass instance initialization", "Static fields initialize after main()", "Constructors run before static initialization"],
    answer: 1,
    explanation: "The superclass portion is initialized before the subclass's instance initialization and constructor body."
  },
  {
    id: "JA-D10",
    question: "What is the output?\nclass A {\n  static { System.out.print(\"A\"); }\n  { System.out.print(\"B\"); }\n  A() { System.out.print(\"C\"); }\n}\nnew A();",
    options: ["ABC", "ACB", "BAC", "CAB"],
    answer: 0,
    explanation: "The static initializer runs first, followed by the instance initializer and constructor body."
  },
  {
    id: "JA-D11",
    question: "Which principle is violated when a subclass strengthens the preconditions of an overridden method?",
    options: ["Single Responsibility Principle", "Liskov Substitution Principle", "Open-Closed Principle", "Interface Segregation Principle"],
    answer: 1,
    explanation: "The Liskov Substitution Principle requires subclasses to remain usable wherever their base class is expected."
  },
  {
    id: "JA-D12",
    question: "Which Java feature allows an interface to provide an implementation without forcing every implementing class to override it?",
    options: ["Default method", "Transient method", "Native method", "Synchronized interface"],
    answer: 0,
    explanation: "An interface default method provides an implementation that implementing classes can inherit."
  },
  {
    id: "JA-D13",
    question: "If a class implements two interfaces that provide conflicting default methods with the same signature, what must the class do?",
    options: ["Ignore both methods", "Override the conflicting method", "Become an abstract class automatically", "Use only the first interface"],
    answer: 1,
    explanation: "The implementing class must resolve the conflict by providing its own implementation."
  },
  {
    id: "JA-D14",
    question: "Which keyword prevents a class from being subclassed?",
    options: ["static", "abstract", "final", "private"],
    answer: 2,
    explanation: "A final class cannot be extended."
  },
  {
    id: "JA-D15",
    question: "What does the instanceof operator test?",
    options: ["Whether two objects have equal values", "Whether an object is compatible with a specified type", "Whether a variable is static", "Whether a class is abstract"],
    answer: 1,
    explanation: "instanceof checks whether an object is an instance of a specified type or its subtype."
  },
  {
    id: "JA-D16",
    question: "What happens when an invalid reference type cast is attempted at runtime?",
    options: ["ArithmeticException", "ClassCastException", "IOException", "IllegalArgumentException"],
    answer: 1,
    explanation: "An incompatible runtime reference cast throws ClassCastException."
  },
  {
    id: "JA-D17",
    question: "Which statement about Java generics is correct?",
    options: ["Generic type information is generally erased at runtime", "Generics work only with primitive types", "Every generic type creates a separate runtime class", "Generics prevent compile-time type checking"],
    answer: 0,
    explanation: "Java implements generics primarily through type erasure."
  },
  {
    id: "JA-D18",
    question: "Which syntax represents an upper-bounded wildcard?",
    options: ["<? super Number>", "<? extends Number>", "<Number extends ?>", "<? implements Number>"],
    answer: 1,
    explanation: "<? extends Number> accepts Number or one of its subtypes."
  },
  {
    id: "JA-D19",
    question: "Which wildcard is commonly used when a generic structure consumes values of type Integer or its supertypes?",
    options: ["<? extends Integer>", "<? super Integer>", "<? implements Integer>", "<? final Integer>"],
    answer: 1,
    explanation: "The lower-bounded wildcard <? super Integer> accepts Integer and its supertypes."
  },
  {
    id: "JA-D20",
    question: "Why can't a generic Java class directly use primitive types as type arguments?",
    options: ["Generics require reference types", "Primitives are always immutable", "The JVM cannot store integers", "Primitive types cannot be converted"],
    answer: 0,
    explanation: "Generic type arguments must be reference types, so wrapper classes such as Integer are used."
  },
  {
    id: "JA-D21",
    question: "Which collection is generally suitable for frequent random access by index?",
    options: ["LinkedList", "ArrayList", "TreeSet", "PriorityQueue"],
    answer: 1,
    explanation: "ArrayList provides constant-time indexed access on average."
  },
  {
    id: "JA-D22",
    question: "What is the average time complexity of HashMap get() and put() operations?",
    options: ["O(n²)", "O(log n)", "O(1)", "O(n)"],
    answer: 2,
    explanation: "HashMap lookup and insertion are O(1) on average, assuming a good hash distribution."
  },
  {
    id: "JA-D23",
    question: "What is a hash collision?",
    options: ["Two unequal keys producing the same hash value", "Two objects having different classes", "A thread stopping unexpectedly", "A collection becoming empty"],
    answer: 0,
    explanation: "A collision occurs when different keys produce the same hash value."
  },
  {
    id: "JA-D24",
    question: "Which two methods are especially important when defining value-based equality for a class used as a HashMap key?",
    options: ["toString() and clone()", "equals() and hashCode()", "wait() and notify()", "run() and start()"],
    answer: 1,
    explanation: "equals() and hashCode() must follow their contract for correct hash-based collection behavior."
  },
  {
    id: "JA-D25",
    question: "Which statement about fail-fast iterators is correct?",
    options: ["They always repair concurrent modifications", "They may throw ConcurrentModificationException after structural modification outside the iterator", "They guarantee thread safety", "They automatically lock the collection"],
    answer: 1,
    explanation: "Many standard collection iterators detect unexpected structural modifications on a best-effort basis."
  },
  {
    id: "JA-D26",
    question: "Which collection is designed for concurrent access with high read concurrency?",
    options: ["HashMap", "ConcurrentHashMap", "TreeMap", "ArrayList"],
    answer: 1,
    explanation: "ConcurrentHashMap supports concurrent retrievals and updates without locking the entire map for every operation."
  },
  {
    id: "JA-D27",
    question: "What is the main purpose of the volatile keyword?",
    options: ["Guarantee atomicity of all operations", "Provide visibility and ordering guarantees for a variable across threads", "Create a new thread", "Prevent object serialization"],
    answer: 1,
    explanation: "volatile provides visibility and ordering guarantees, but does not make compound operations such as increment atomic."
  },
  {
    id: "JA-D28",
    question: "Which operation is atomic when using AtomicInteger?",
    options: ["getAndIncrement()", "value++ on a normal int", "Adding two unrelated variables", "Sorting an array"],
    answer: 0,
    explanation: "getAndIncrement() performs an atomic increment and returns the previous value."
  },
  {
    id: "JA-D29",
    question: "What is a deadlock in multithreading?",
    options: ["A thread finishes normally", "Threads wait indefinitely for resources held by each other", "A thread executes faster", "A program has no objects"],
    answer: 1,
    explanation: "Deadlock occurs when threads are permanently blocked waiting for resources held by one another."
  },
  {
    id: "JA-D30",
    question: "Which method releases the monitor lock while waiting for notification?",
    options: ["sleep()", "wait()", "join()", "yield()"],
    answer: 1,
    explanation: "Object.wait() releases the object's monitor while the thread waits."
  },
  {
    id: "JA-D31",
    question: "Which method wakes one thread waiting on an object's monitor?",
    options: ["notify()", "interrupt()", "yield()", "resume()"],
    answer: 0,
    explanation: "notify() wakes one waiting thread on that object's monitor."
  },
  {
    id: "JA-D32",
    question: "What is the main difference between Thread.sleep() and Object.wait()?",
    options: ["Both always release every lock", "sleep() does not release held monitors, while wait() releases the object's monitor", "wait() creates a new thread", "sleep() can only be called in constructors"],
    answer: 1,
    explanation: "sleep() pauses a thread without releasing monitors it holds; wait() releases the monitor of the object on which it is called."
  },
  {
    id: "JA-D33",
    question: "Which ExecutorService method requests an orderly shutdown?",
    options: ["stop()", "shutdown()", "terminate()", "closeNow()"],
    answer: 1,
    explanation: "shutdown() stops accepting new tasks while allowing submitted tasks to complete."
  },
  {
    id: "JA-D34",
    question: "Which functional interface represents a function that accepts no arguments and returns a value?",
    options: ["Consumer", "Supplier", "Predicate", "Runnable"],
    answer: 1,
    explanation: "Supplier<T> provides a value without accepting an input argument."
  },
  {
    id: "JA-D35",
    question: "Which functional interface represents a condition that returns a boolean?",
    options: ["Predicate", "Function", "Supplier", "Consumer"],
    answer: 0,
    explanation: "Predicate<T> represents a boolean-valued test of one argument."
  },
  {
    id: "JA-D36",
    question: "What does Stream.collect() commonly do?",
    options: ["Terminates the JVM", "Accumulates stream elements into a result container or value", "Creates a new thread", "Sorts every stream automatically"],
    answer: 1,
    explanation: "collect() is a terminal operation used to accumulate stream elements."
  },
  {
    id: "JA-D37",
    question: "Which Stream operation is intermediate and lazy?",
    options: ["forEach()", "count()", "filter()", "collect()"],
    answer: 2,
    explanation: "filter() is an intermediate operation and is evaluated when a terminal operation runs."
  },
  {
    id: "JA-D38",
    question: "What is the purpose of Optional in Java?",
    options: ["Represent a value that may be absent", "Create a thread pool", "Replace every collection", "Store only primitive values"],
    answer: 0,
    explanation: "Optional represents a value that may or may not be present and helps make absence explicit."
  },
  {
    id: "JA-D39",
    question: "Which method returns the value inside an Optional or throws an exception if it is empty?",
    options: ["get()", "orElse()", "isPresent()", "ifPresent()"],
    answer: 0,
    explanation: "Optional.get() returns the contained value and throws NoSuchElementException when empty."
  },
  {
    id: "JA-D40",
    question: "Which statement about Java records is correct?",
    options: ["They are designed as concise data-carrier classes", "They support mutable instance fields by default", "They cannot have methods", "They are always abstract"],
    answer: 0,
    explanation: "Records provide a concise syntax for data-oriented classes with generated accessors and other members."
  },
  {
    id: "JA-D41",
    question: "Which keyword marks a variable that should not be serialized by default Java serialization?",
    options: ["volatile", "transient", "native", "strictfp"],
    answer: 1,
    explanation: "The transient modifier excludes an instance field from default serialization."
  },
  {
    id: "JA-D42",
    question: "Which interface marks a class as eligible for Java's standard object serialization mechanism?",
    options: ["Cloneable", "Serializable", "Runnable", "Comparable"],
    answer: 1,
    explanation: "Serializable is a marker interface used by Java object serialization."
  },
  {
    id: "JA-D43",
    question: "What is the purpose of serialVersionUID?",
    options: ["Identify a serialization version of a class", "Count the class methods", "Store object memory addresses", "Control thread priority"],
    answer: 0,
    explanation: "serialVersionUID helps verify serialization compatibility between class versions."
  },
  {
    id: "JA-D44",
    question: "Which class loader is responsible for loading platform and application classes in the modern Java class-loading hierarchy?",
    options: ["Bootstrap ClassLoader only", "Platform and Application ClassLoaders", "Garbage Collector", "JIT Compiler"],
    answer: 1,
    explanation: "The platform and application class loaders load platform libraries and application classes respectively."
  },
  {
    id: "JA-D45",
    question: "What is the primary role of the Just-In-Time (JIT) compiler?",
    options: ["Convert frequently executed bytecode into native machine code", "Write Java source files", "Manage database connections", "Remove all unused variables"],
    answer: 0,
    explanation: "The JIT compiler optimizes execution by compiling frequently used bytecode into native code."
  },
  {
    id: "JA-D46",
    question: "Which memory area stores objects created at runtime?",
    options: ["Java heap", "Java stack only", "Method parameter table", "Source file"],
    answer: 0,
    explanation: "Objects and arrays are allocated in the JVM heap."
  },
  {
    id: "JA-D47",
    question: "What typically causes StackOverflowError?",
    options: ["Excessive method recursion or deep call nesting", "A missing semicolon", "A duplicate package name", "An invalid file extension"],
    answer: 0,
    explanation: "StackOverflowError occurs when a thread's stack is exhausted, often due to excessive recursion."
  },
  {
    id: "JA-D48",
    question: "Which JDBC object is commonly used to execute a parameterized SQL query?",
    options: ["Statement only", "PreparedStatement", "ResultSet only", "DriverManager"],
    answer: 1,
    explanation: "PreparedStatement supports parameterized SQL and helps prevent SQL injection when used correctly."
  },
  {
    id: "JA-D49",
    question: "Which JDBC method is normally used for a SELECT query?",
    options: ["executeUpdate()", "executeQuery()", "commit()", "rollback()"],
    answer: 1,
    explanation: "executeQuery() executes a query and returns its ResultSet."
  },
  {
    id: "JA-D50",
    question: "What is the purpose of a Java module declaration?",
    options: ["Define module dependencies and exposed packages", "Create database tables", "Start application threads", "Replace all Java classes"],
    answer: 0,
    explanation: "The module system declares dependencies and controls which packages a module exports."
  }
];




const javaQuestions = {
  Easy: easy,
  Medium: medium,
  Difficult: difficult
};

export default javaQuestions;
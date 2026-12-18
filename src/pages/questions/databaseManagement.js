const easy = [
  {
    id: "DB-E01",
    question: "What is a database?",
    options: ["A collection of organized data", "A programming language", "An operating system", "A web browser"],
    answer: 0,
    explanation: "A database is an organized collection of data that can be stored, accessed, and managed."
  },
  {
    id: "DB-E02",
    question: "What does DBMS stand for?",
    options: ["Data Backup Management System", "Database Management System", "Digital Base Management Software", "Database Monitoring Service"],
    answer: 1,
    explanation: "DBMS stands for Database Management System."
  },
  {
    id: "DB-E03",
    question: "Which of the following is an example of a DBMS?",
    options: ["MySQL", "HTML", "CSS", "Linux"],
    answer: 0,
    explanation: "MySQL is a relational database management system."
  },
  {
    id: "DB-E04",
    question: "Which language is commonly used to communicate with relational databases?",
    options: ["HTML", "SQL", "CSS", "XML"],
    answer: 1,
    explanation: "SQL is used to create, manage, and retrieve data from relational databases."
  },
  {
    id: "DB-E05",
    question: "What does SQL stand for?",
    options: ["Structured Query Language", "Simple Question Language", "System Query Logic", "Sequential Query Link"],
    answer: 0,
    explanation: "SQL stands for Structured Query Language."
  },
  {
    id: "DB-E06",
    question: "What is a table in a relational database?",
    options: ["A collection of rows and columns", "A programming function", "A database password", "A type of network"],
    answer: 0,
    explanation: "A relational table stores related data in rows and columns."
  },
  {
    id: "DB-E07",
    question: "What does a row in a database table represent?",
    options: ["A single record", "A database server", "A table name", "A query command"],
    answer: 0,
    explanation: "Each row represents one record containing related field values."
  },
  {
    id: "DB-E08",
    question: "What does a column represent in a database table?",
    options: ["A database backup", "An attribute or field", "A complete database", "A stored procedure"],
    answer: 1,
    explanation: "A column represents a particular attribute of the records in a table."
  },
  {
    id: "DB-E09",
    question: "Which key uniquely identifies each record in a table?",
    options: ["Foreign key", "Primary key", "Duplicate key", "Secondary value"],
    answer: 1,
    explanation: "A primary key uniquely identifies every row in a table."
  },
  {
    id: "DB-E10",
    question: "What is the purpose of a foreign key?",
    options: ["To connect related tables", "To encrypt database files", "To delete duplicate databases", "To sort records alphabetically"],
    answer: 0,
    explanation: "A foreign key establishes a relationship by referencing a key in another or the same table."
  },
  {
    id: "DB-E11",
    question: "Which SQL command is used to retrieve data?",
    options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
    answer: 2,
    explanation: "SELECT retrieves data from one or more database tables."
  },
  {
    id: "DB-E12",
    question: "Which SQL command adds a new record to a table?",
    options: ["INSERT", "DROP", "ALTER", "REVOKE"],
    answer: 0,
    explanation: "INSERT is used to add new rows to a table."
  },
  {
    id: "DB-E13",
    question: "Which SQL command modifies existing records?",
    options: ["CREATE", "UPDATE", "SELECT", "GRANT"],
    answer: 1,
    explanation: "UPDATE changes existing data in a table."
  },
  {
    id: "DB-E14",
    question: "Which SQL command removes records from a table?",
    options: ["DELETE", "CREATE", "ALTER", "SELECT"],
    answer: 0,
    explanation: "DELETE removes selected rows from a table."
  },
  {
    id: "DB-E15",
    question: "Which SQL command creates a new table?",
    options: ["INSERT TABLE", "MAKE TABLE", "CREATE TABLE", "ADD TABLE"],
    answer: 2,
    explanation: "CREATE TABLE defines a new table and its columns."
  },
  {
    id: "DB-E16",
    question: "Which SQL clause filters records based on a condition?",
    options: ["ORDER BY", "WHERE", "GROUP BY", "DISTINCT"],
    answer: 1,
    explanation: "WHERE selects rows that satisfy a specified condition."
  },
  {
    id: "DB-E17",
    question: "Which SQL clause sorts query results?",
    options: ["ORDER BY", "WHERE", "HAVING", "VALUES"],
    answer: 0,
    explanation: "ORDER BY sorts returned records in ascending or descending order."
  },
  {
    id: "DB-E18",
    question: "Which keyword removes duplicate rows from a SELECT result?",
    options: ["UNIQUE", "DISTINCT", "SINGLE", "FILTER"],
    answer: 1,
    explanation: "DISTINCT returns only unique combinations of selected column values."
  },
  {
    id: "DB-E19",
    question: "Which SQL function counts the number of rows?",
    options: ["SUM()", "COUNT()", "AVG()", "MAX()"],
    answer: 1,
    explanation: "COUNT() returns the number of rows or non-NULL values, depending on its argument."
  },
  {
    id: "DB-E20",
    question: "Which SQL function calculates the average of numeric values?",
    options: ["AVG()", "MIN()", "COUNT()", "ROUNDUP()"],
    answer: 0,
    explanation: "AVG() calculates the average of non-NULL numeric values."
  },
  {
    id: "DB-E21",
    question: "Which SQL function returns the highest value in a column?",
    options: ["MIN()", "MAX()", "SUM()", "COUNT()"],
    answer: 1,
    explanation: "MAX() returns the maximum value from the selected expression."
  },
  {
    id: "DB-E22",
    question: "Which SQL function calculates the total of numeric values?",
    options: ["TOTAL()", "ADD()", "SUM()", "AVG()"],
    answer: 2,
    explanation: "SUM() calculates the total of non-NULL numeric values."
  },
  {
    id: "DB-E23",
    question: "Which operator checks whether a value matches any value in a given list?",
    options: ["BETWEEN", "IN", "LIKE", "IS"],
    answer: 1,
    explanation: "IN checks whether an expression matches one of the specified values."
  },
  {
    id: "DB-E24",
    question: "Which SQL operator is used for pattern matching?",
    options: ["LIKE", "JOIN", "MATCHES ONLY", "ORDER"],
    answer: 0,
    explanation: "LIKE performs pattern matching using wildcards such as % and _."
  },
  {
    id: "DB-E25",
    question: "Which wildcard represents any sequence of characters in a SQL LIKE pattern?",
    options: ["_", "%", "#", "*"],
    answer: 1,
    explanation: "The percent sign represents zero or more characters in a LIKE pattern."
  },
  {
    id: "DB-E26",
    question: "Which wildcard represents exactly one character in a SQL LIKE pattern?",
    options: ["%", "_", "*", "$"],
    answer: 1,
    explanation: "The underscore represents exactly one character in a LIKE pattern."
  },
  {
    id: "DB-E27",
    question: "What does NULL represent in a database?",
    options: ["Zero", "An empty string", "A missing or unknown value", "A false value"],
    answer: 2,
    explanation: "NULL represents the absence of a known value; it is not the same as zero or an empty string."
  },
  {
    id: "DB-E28",
    question: "Which condition correctly checks for NULL values in SQL?",
    options: ["= NULL", "IS NULL", "== NULL", "EQUAL NULL"],
    answer: 1,
    explanation: "IS NULL is used to test whether a value is NULL."
  },
  {
    id: "DB-E29",
    question: "Which SQL command changes the structure of an existing table?",
    options: ["ALTER", "SELECT", "INSERT", "COMMIT"],
    answer: 0,
    explanation: "ALTER TABLE can add, modify, or remove columns and constraints."
  },
  {
    id: "DB-E30",
    question: "Which SQL command permanently removes a table structure and its data?",
    options: ["DELETE", "DROP", "UPDATE", "SELECT"],
    answer: 1,
    explanation: "DROP TABLE removes the table definition and its stored data."
  },
  {
    id: "DB-E31",
    question: "Which command removes all rows while keeping the table structure?",
    options: ["DROP TABLE", "TRUNCATE TABLE", "ALTER TABLE", "CREATE TABLE"],
    answer: 1,
    explanation: "TRUNCATE TABLE removes all rows but retains the table definition."
  },
  {
    id: "DB-E32",
    question: "What is database normalization?",
    options: ["Organizing data to reduce redundancy and improve integrity", "Converting data into images", "Increasing duplicate records", "Deleting all relationships"],
    answer: 0,
    explanation: "Normalization structures tables to reduce unnecessary duplication and update anomalies."
  },
  {
    id: "DB-E33",
    question: "Which normal form requires each field to contain atomic values?",
    options: ["1NF", "2NF", "3NF", "BCNF"],
    answer: 0,
    explanation: "First Normal Form requires each cell to contain a single value from its domain."
  },
  {
    id: "DB-E34",
    question: "What is database redundancy?",
    options: ["Unnecessary duplication of data", "Automatic data encryption", "Database indexing", "Data backup"],
    answer: 0,
    explanation: "Redundancy occurs when the same information is stored unnecessarily in multiple places."
  },
  {
    id: "DB-E35",
    question: "What is a relationship in a relational database?",
    options: ["An association between tables", "A database error", "A type of password", "A SQL data type"],
    answer: 0,
    explanation: "Relationships connect records in different tables through related attributes."
  },
  {
    id: "DB-E36",
    question: "Which relationship allows one record in a table to be associated with many records in another table?",
    options: ["One-to-one", "One-to-many", "Many-to-many", "No relationship"],
    answer: 1,
    explanation: "In a one-to-many relationship, one parent record can relate to multiple child records."
  },
  {
    id: "DB-E37",
    question: "What is an ER diagram used for?",
    options: ["Representing entities and their relationships", "Writing application source code", "Compressing database files", "Monitoring network speed"],
    answer: 0,
    explanation: "An Entity-Relationship diagram visually represents entities, attributes, and relationships."
  },
  {
    id: "DB-E38",
    question: "What does an entity represent in an ER model?",
    options: ["A distinguishable real-world object or concept", "A SQL command", "A database backup", "A sorting algorithm"],
    answer: 0,
    explanation: "An entity represents something about which data is stored, such as a student or product."
  },
  {
    id: "DB-E39",
    question: "Which symbol commonly represents an entity in a traditional ER diagram?",
    options: ["Rectangle", "Diamond", "Oval", "Triangle"],
    answer: 0,
    explanation: "A rectangle commonly represents an entity in Chen-style ER notation."
  },
  {
    id: "DB-E40",
    question: "Which symbol commonly represents a relationship in a traditional ER diagram?",
    options: ["Circle", "Diamond", "Rectangle", "Hexagon"],
    answer: 1,
    explanation: "A diamond commonly represents a relationship between entities in Chen notation."
  },
  {
    id: "DB-E41",
    question: "What is an index in a database?",
    options: ["A structure that can speed up data retrieval", "A duplicate table", "A database password", "A type of transaction"],
    answer: 0,
    explanation: "An index helps the database locate rows more efficiently, often at the cost of extra storage and write overhead."
  },
  {
    id: "DB-E42",
    question: "Which database object stores a reusable SQL query definition?",
    options: ["View", "Trigger", "Index", "Constraint"],
    answer: 0,
    explanation: "A view is a named query that presents data from one or more tables."
  },
  {
    id: "DB-E43",
    question: "What is a stored procedure?",
    options: ["A group of SQL statements stored in the database for execution", "A physical storage device", "A database diagram", "A type of primary key"],
    answer: 0,
    explanation: "A stored procedure is a saved routine that can execute SQL statements and procedural logic."
  },
  {
    id: "DB-E44",
    question: "What is a database trigger?",
    options: ["A routine that runs automatically in response to specified database events", "A command for sorting records", "A backup file", "A type of database user"],
    answer: 0,
    explanation: "Triggers execute automatically when defined events, such as certain table changes, occur."
  },
  {
    id: "DB-E45",
    question: "What does ACID stand for in database transactions?",
    options: ["Atomicity, Consistency, Isolation, Durability", "Accuracy, Control, Integrity, Data", "Access, Cache, Index, Design", "Atomicity, Connection, Input, Deletion"],
    answer: 0,
    explanation: "ACID describes four important properties of reliable database transactions."
  },
  {
    id: "DB-E46",
    question: "Which ACID property ensures that a transaction is completed entirely or not at all?",
    options: ["Consistency", "Isolation", "Atomicity", "Durability"],
    answer: 2,
    explanation: "Atomicity ensures that a transaction's operations succeed as a complete unit or are rolled back."
  },
  {
    id: "DB-E47",
    question: "Which SQL command saves the changes made by a transaction?",
    options: ["ROLLBACK", "COMMIT", "SAVEPOINT", "GRANT"],
    answer: 1,
    explanation: "COMMIT makes the current transaction's changes permanent."
  },
  {
    id: "DB-E48",
    question: "Which SQL command undoes uncommitted transaction changes?",
    options: ["COMMIT", "ROLLBACK", "SELECT", "CREATE"],
    answer: 1,
    explanation: "ROLLBACK reverses changes made in the current transaction that have not been committed."
  },
  {
    id: "DB-E49",
    question: "Which database model organizes data in tables with rows and columns?",
    options: ["Hierarchical model", "Relational model", "Network model", "Object-only model"],
    answer: 1,
    explanation: "The relational model represents data using relations, commonly implemented as tables."
  },
  {
    id: "DB-E50",
    question: "Which of the following is a popular open-source relational database system?",
    options: ["MySQL", "Photoshop", "PowerPoint", "Notepad"],
    answer: 0,
    explanation: "MySQL is a widely used open-source relational database management system."
  }
];

const medium = [
  {
    id: "DB-M01",
    question: "Which normal form eliminates partial dependency on a candidate key?",
    options: ["1NF", "2NF", "3NF", "4NF"],
    answer: 1,
    explanation: "Second Normal Form requires 1NF and removes partial dependencies of non-prime attributes on candidate keys."
  },
  {
    id: "DB-M02",
    question: "A table is in 3NF when it is in 2NF and has no:",
    options: ["Primary key", "Foreign key", "Transitive dependency of non-prime attributes on candidate keys", "Candidate key"],
    answer: 2,
    explanation: "Third Normal Form removes transitive dependencies of non-prime attributes on candidate keys."
  },
  {
    id: "DB-M03",
    question: "What is a candidate key?",
    options: ["Any attribute that contains NULL", "A minimal set of attributes that uniquely identifies a row", "A key used only for sorting", "A key that allows duplicate values"],
    answer: 1,
    explanation: "A candidate key is a minimal superkey with no unnecessary attributes."
  },
  {
    id: "DB-M04",
    question: "What is a superkey?",
    options: ["Any set of attributes that uniquely identifies a row", "Only a foreign key", "A key that must contain one attribute", "An attribute that permits duplicates"],
    answer: 0,
    explanation: "A superkey uniquely identifies records and may contain extra attributes."
  },
  {
    id: "DB-M05",
    question: "What is a composite key?",
    options: ["A key formed using two or more attributes", "A key containing only NULL values", "A key used for encryption", "A key that cannot identify records"],
    answer: 0,
    explanation: "A composite key uses multiple columns together to uniquely identify a record."
  },
  {
    id: "DB-M06",
    question: "Which constraint ensures that a column cannot contain NULL values?",
    options: ["UNIQUE", "NOT NULL", "DEFAULT", "CHECK"],
    answer: 1,
    explanation: "NOT NULL prevents a column from storing NULL values."
  },
  {
    id: "DB-M07",
    question: "Which constraint ensures that values in a column do not repeat?",
    options: ["DEFAULT", "CHECK", "UNIQUE", "FOREIGN KEY"],
    answer: 2,
    explanation: "UNIQUE enforces uniqueness for the constrained column or column combination."
  },
  {
    id: "DB-M08",
    question: "What is the purpose of the CHECK constraint?",
    options: ["To validate values against a condition", "To automatically create backups", "To sort records", "To connect two databases"],
    answer: 0,
    explanation: "CHECK enforces a Boolean condition on values being inserted or updated."
  },
  {
    id: "DB-M09",
    question: "Which constraint supplies a value when an INSERT statement omits a column?",
    options: ["UNIQUE", "DEFAULT", "CHECK", "PRIMARY KEY"],
    answer: 1,
    explanation: "DEFAULT provides a predefined value when no explicit value is supplied."
  },
  {
    id: "DB-M10",
    question: "Which JOIN returns only rows having matching values in both tables?",
    options: ["LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "CROSS JOIN"],
    answer: 2,
    explanation: "INNER JOIN returns rows satisfying the join condition in both tables."
  },
  {
    id: "DB-M11",
    question: "Which JOIN returns all rows from the left table and matching rows from the right table?",
    options: ["LEFT JOIN", "INNER JOIN", "CROSS JOIN", "SELF JOIN"],
    answer: 0,
    explanation: "LEFT JOIN preserves all left-table rows and fills unmatched right-side columns with NULL."
  },
  {
    id: "DB-M12",
    question: "What is the result of a CROSS JOIN?",
    options: ["Only matching records", "Cartesian product of both tables", "Only unmatched records", "Duplicate-free records automatically"],
    answer: 1,
    explanation: "A CROSS JOIN combines every row of one table with every row of the other."
  },
  {
    id: "DB-M13",
    question: "What is a SELF JOIN?",
    options: ["Joining a table with itself", "Joining two unrelated databases", "Joining only primary keys", "Joining tables without conditions"],
    answer: 0,
    explanation: "A SELF JOIN uses aliases to compare or relate rows within the same table."
  },
  {
    id: "DB-M14",
    question: "Which clause filters grouped records after GROUP BY?",
    options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"],
    answer: 1,
    explanation: "HAVING filters groups, often using aggregate conditions."
  },
  {
    id: "DB-M15",
    question: "Which clause is logically evaluated before GROUP BY in a typical SELECT query?",
    options: ["WHERE", "HAVING", "ORDER BY", "LIMIT"],
    answer: 0,
    explanation: "WHERE filters individual rows before grouping is performed."
  },
  {
    id: "DB-M16",
    question: "What does GROUP BY do?",
    options: ["Combines rows with equal values into groups", "Deletes repeated records", "Creates a new database", "Encrypts selected columns"],
    answer: 0,
    explanation: "GROUP BY groups rows with matching values so aggregate functions can be applied to each group."
  },
  {
    id: "DB-M17",
    question: "Which SQL operator combines the results of two compatible SELECT queries and removes duplicates?",
    options: ["UNION", "JOIN", "INTERSECT ALL", "CROSS JOIN"],
    answer: 0,
    explanation: "UNION combines result sets and removes duplicate rows."
  },
  {
    id: "DB-M18",
    question: "How does UNION ALL differ from UNION?",
    options: ["UNION ALL retains duplicates", "UNION ALL sorts only numbers", "UNION ALL requires identical table names", "UNION ALL removes NULL values"],
    answer: 0,
    explanation: "UNION ALL combines result sets without removing duplicate rows."
  },
  {
    id: "DB-M19",
    question: "What is a subquery?",
    options: ["A query nested inside another SQL statement", "A query that deletes a database", "A database backup", "A command used only for indexing"],
    answer: 0,
    explanation: "A subquery is a query placed inside another query or SQL statement."
  },
  {
    id: "DB-M20",
    question: "Which operator checks whether a subquery returns at least one row?",
    options: ["EXISTS", "BETWEEN", "LIKE", "ORDER BY"],
    answer: 0,
    explanation: "EXISTS evaluates to true when its subquery returns one or more rows."
  },
  {
    id: "DB-M21",
    question: "What is a correlated subquery?",
    options: ["A subquery that references columns from the outer query", "A query that cannot contain conditions", "A query that runs only once independently", "A query that creates a database"],
    answer: 0,
    explanation: "A correlated subquery depends on values from the outer query."
  },
  {
    id: "DB-M22",
    question: "Which SQL expression replaces NULL with an alternative value in many SQL dialects?",
    options: ["COALESCE()", "COUNT()", "DISTINCT()", "ORDER()"],
    answer: 0,
    explanation: "COALESCE returns the first non-NULL expression from its argument list."
  },
  {
    id: "DB-M23",
    question: "What does the SQL CASE expression provide?",
    options: ["Conditional logic within a query", "Automatic database deletion", "Table encryption", "Index rebuilding only"],
    answer: 0,
    explanation: "CASE evaluates conditions and returns a value for the first matching branch."
  },
  {
    id: "DB-M24",
    question: "Which statement about COUNT(*) is correct?",
    options: ["It counts all rows returned by the query", "It counts only NULL values", "It counts only numeric columns", "It always ignores duplicate rows"],
    answer: 0,
    explanation: "COUNT(*) counts rows regardless of whether individual columns contain NULL."
  },
  {
    id: "DB-M25",
    question: "What does COUNT(column_name) generally exclude?",
    options: ["Rows where that column is NULL", "Rows containing zero", "Rows containing negative numbers", "Rows with duplicate values"],
    answer: 0,
    explanation: "COUNT(column_name) counts non-NULL values in that column."
  },
  {
    id: "DB-M26",
    question: "Which index structure is commonly used by relational databases for efficient range searches?",
    options: ["B-tree or B+ tree", "Stack", "Queue", "Linked list only"],
    answer: 0,
    explanation: "B-tree-family indexes support efficient searches and ordered range retrieval."
  },
  {
    id: "DB-M27",
    question: "What is a disadvantage of creating too many indexes?",
    options: ["They can increase storage and slow down data modifications", "They prevent SELECT queries", "They remove primary keys", "They make tables read-only"],
    answer: 0,
    explanation: "Indexes require storage and must be maintained during INSERT, UPDATE, and DELETE operations."
  },
  {
    id: "DB-M28",
    question: "What is a clustered index commonly associated with?",
    options: ["The physical or primary organization of table rows according to an index key", "A separate text file containing passwords", "An index that stores no keys", "A backup of every transaction"],
    answer: 0,
    explanation: "A clustered index organizes table data according to its key, though implementation details vary by DBMS."
  },
  {
    id: "DB-M29",
    question: "What is a non-clustered index?",
    options: ["A separate index structure that points to table rows", "A table without columns", "A database without primary keys", "A command that removes duplicate records"],
    answer: 0,
    explanation: "A non-clustered index stores key values and row references separately from the table's data organization."
  },
  {
    id: "DB-M30",
    question: "Which ACID property ensures that committed data survives a system failure?",
    options: ["Atomicity", "Consistency", "Isolation", "Durability"],
    answer: 3,
    explanation: "Durability ensures committed transaction changes persist despite failures."
  },
  {
    id: "DB-M31",
    question: "Which ACID property ensures that concurrent transactions do not interfere in an invalid way?",
    options: ["Atomicity", "Isolation", "Durability", "Consistency"],
    answer: 1,
    explanation: "Isolation controls how concurrent transactions interact with one another."
  },
  {
    id: "DB-M32",
    question: "What is a dirty read?",
    options: ["Reading data modified by another transaction that has not committed", "Reading a deleted table", "Reading encrypted data", "Reading a database backup"],
    answer: 0,
    explanation: "A dirty read occurs when a transaction reads uncommitted changes from another transaction."
  },
  {
    id: "DB-M33",
    question: "What is a non-repeatable read?",
    options: ["Reading the same row twice and getting different committed values", "Reading a row without a primary key", "Reading duplicate table names", "Reading a query result only once"],
    answer: 0,
    explanation: "A non-repeatable read happens when another committed transaction changes a row between two reads."
  },
  {
    id: "DB-M34",
    question: "What is a phantom read?",
    options: ["A repeated query returns a different set of rows because another transaction inserted or deleted matching rows", "A row contains an invalid primary key", "A table disappears from the database", "A transaction cannot be committed"],
    answer: 0,
    explanation: "A phantom read occurs when a repeated range query returns additional or missing rows due to concurrent changes."
  },
  {
    id: "DB-M35",
    question: "What is a deadlock in a database?",
    options: ["Transactions wait indefinitely for resources held by each other", "A database finishes a backup", "A query returns no rows", "A table has no indexes"],
    answer: 0,
    explanation: "A deadlock occurs when transactions form a circular wait for locked resources."
  },
  {
    id: "DB-M36",
    question: "What is the purpose of a SAVEPOINT?",
    options: ["Create a point within a transaction to which a partial rollback can return", "Permanently commit all changes", "Create a new database user", "Delete every transaction"],
    answer: 0,
    explanation: "SAVEPOINT marks a location within a transaction for a possible partial rollback."
  },
  {
    id: "DB-M37",
    question: "Which SQL command is used to give database privileges to a user?",
    options: ["GRANT", "REVOKE", "ROLLBACK", "TRUNCATE"],
    answer: 0,
    explanation: "GRANT assigns specified privileges to database users or roles."
  },
  {
    id: "DB-M38",
    question: "Which SQL command removes previously granted privileges?",
    options: ["COMMIT", "REVOKE", "INSERT", "SAVEPOINT"],
    answer: 1,
    explanation: "REVOKE withdraws specified privileges from users or roles."
  },
  {
    id: "DB-M39",
    question: "What is SQL injection?",
    options: ["An attack that inserts malicious SQL through untrusted input", "A method of database backup", "A technique for indexing tables", "A method of compressing queries"],
    answer: 0,
    explanation: "SQL injection occurs when untrusted input is improperly included in SQL statements."
  },
  {
    id: "DB-M40",
    question: "Which technique is a primary defense against SQL injection?",
    options: ["Parameterized queries", "Using longer table names", "Disabling indexes", "Increasing database size"],
    answer: 0,
    explanation: "Parameterized queries separate SQL code from user-supplied values."
  },
  {
    id: "DB-M41",
    question: "What is a database schema?",
    options: ["The logical structure or definition of database objects", "A list of user passwords", "A collection of query results only", "A temporary transaction"],
    answer: 0,
    explanation: "A schema defines database objects such as tables, views, relationships, and constraints."
  },
  {
    id: "DB-M42",
    question: "What is data integrity?",
    options: ["Maintaining accuracy and consistency of data", "Increasing the number of duplicate records", "Removing database constraints", "Converting tables into images"],
    answer: 0,
    explanation: "Data integrity ensures that stored data remains accurate, valid, and consistent."
  },
  {
    id: "DB-M43",
    question: "Which type of integrity ensures that every table row can be uniquely identified?",
    options: ["Entity integrity", "Referential integrity", "Domain integrity", "Network integrity"],
    answer: 0,
    explanation: "Entity integrity requires a primary key that uniquely identifies each row and does not contain NULL values."
  },
  {
    id: "DB-M44",
    question: "What does referential integrity ensure?",
    options: ["Foreign-key references remain valid", "Every column has the same data type", "All records are sorted", "Every table has an index"],
    answer: 0,
    explanation: "Referential integrity ensures that foreign-key values refer to valid referenced records, subject to the defined constraints."
  },
  {
    id: "DB-M45",
    question: "Which database architecture separates the user interface, application logic, and database into three layers?",
    options: ["Two-tier architecture", "Three-tier architecture", "Single-file architecture", "Flat-file architecture"],
    answer: 1,
    explanation: "Three-tier architecture separates presentation, application, and data layers."
  },
  {
    id: "DB-M46",
    question: "What is database replication?",
    options: ["Maintaining copies of data across multiple database servers", "Deleting duplicate columns", "Converting SQL into HTML", "Removing database indexes"],
    answer: 0,
    explanation: "Replication copies and maintains data across multiple database instances."
  },
  {
    id: "DB-M47",
    question: "What is database sharding?",
    options: ["Splitting data across multiple database servers or partitions", "Combining all tables into one", "Encrypting every column", "Removing all foreign keys"],
    answer: 0,
    explanation: "Sharding distributes subsets of data across multiple servers to improve scalability."
  },
  {
    id: "DB-M48",
    question: "What is a database backup?",
    options: ["A copy of data that can be used for recovery", "A temporary SQL variable", "A database index", "A query execution plan"],
    answer: 0,
    explanation: "Backups preserve copies of database information for restoration after data loss or failure."
  },
  {
    id: "DB-M49",
    question: "What is the purpose of a database recovery system?",
    options: ["Restore the database to a consistent state after a failure", "Automatically remove every table", "Increase duplicate data", "Replace SQL with HTML"],
    answer: 0,
    explanation: "Recovery mechanisms use logs, backups, and other techniques to restore database consistency."
  },
  {
    id: "DB-M50",
    question: "What is query optimization?",
    options: ["Choosing an efficient execution plan for a query", "Changing every query into a stored procedure", "Removing all WHERE conditions", "Increasing the number of database tables"],
    answer: 0,
    explanation: "Query optimization selects an execution strategy that reduces resource usage and improves performance."
  }
];


const difficult = [
  {
    id: "DB-D01",
    question: "A relation has a composite candidate key (A, B), and C depends only on A. Which normal form is violated?",
    options: ["1NF", "2NF", "3NF", "4NF"],
    answer: 1,
    explanation: "C has a partial dependency on part of a candidate key, violating 2NF."
  },
  {
    id: "DB-D02",
    question: "Which condition is required for a relation to satisfy BCNF?",
    options: ["Every determinant must be a superkey", "Every attribute must be a primary key", "No foreign keys are allowed", "Every table must contain exactly two columns"],
    answer: 0,
    explanation: "BCNF requires every non-trivial functional dependency X → Y to have X as a superkey."
  },
  {
    id: "DB-D03",
    question: "What is a prime attribute?",
    options: ["An attribute that belongs to at least one candidate key", "An attribute that contains only numbers", "An attribute with NULL values", "An attribute that cannot be indexed"],
    answer: 0,
    explanation: "A prime attribute is part of at least one candidate key."
  },
  {
    id: "DB-D04",
    question: "Which dependency is removed by 3NF decomposition?",
    options: ["Functional dependency", "Transitive dependency of non-prime attributes on candidate keys", "Every candidate key", "All foreign-key relationships"],
    answer: 1,
    explanation: "3NF removes transitive dependencies of non-prime attributes on candidate keys."
  },
  {
    id: "DB-D05",
    question: "What is a multivalued dependency represented by?",
    options: ["X → Y", "X ↠ Y", "X = Y", "X <= Y"],
    answer: 1,
    explanation: "The double arrow notation represents a multivalued dependency."
  },
  {
    id: "DB-D06",
    question: "Which normal form primarily addresses non-trivial multivalued dependencies?",
    options: ["2NF", "3NF", "BCNF", "4NF"],
    answer: 3,
    explanation: "Fourth Normal Form requires that every non-trivial multivalued dependency have a superkey as its determinant."
  },
  {
    id: "DB-D07",
    question: "What is the main purpose of 5NF?",
    options: ["Eliminate join dependencies that are not implied by candidate keys", "Remove all foreign keys", "Eliminate every index", "Prevent transaction commits"],
    answer: 0,
    explanation: "Fifth Normal Form addresses join dependencies and lossless decomposition into smaller relations."
  },
  {
    id: "DB-D08",
    question: "What does a lossless-join decomposition guarantee?",
    options: ["Original relation can be reconstructed without spurious tuples", "Every table has the same number of rows", "All columns become primary keys", "No functional dependencies remain"],
    answer: 0,
    explanation: "A lossless decomposition allows the original relation to be reconstructed exactly through joins."
  },
  {
    id: "DB-D09",
    question: "What is dependency preservation in database decomposition?",
    options: ["Functional dependencies can be enforced without joining decomposed relations", "All records are duplicated", "Every relation has one column", "Indexes are automatically removed"],
    answer: 0,
    explanation: "Dependency preservation means constraints can be checked on individual decomposed relations."
  },
  {
    id: "DB-D10",
    question: "Which statement about BCNF and 3NF is correct?",
    options: ["Every BCNF relation satisfies 3NF, but not every 3NF relation satisfies BCNF", "Every 3NF relation is automatically in BCNF", "BCNF is weaker than 3NF", "They are unrelated normal forms"],
    answer: 0,
    explanation: "BCNF is stricter than 3NF."
  },
  {
    id: "DB-D11",
    question: "Consider R(A, B, C) with dependencies A → B and B → C. Which attribute set is a candidate key?",
    options: ["A", "B", "C", "BC"],
    answer: 0,
    explanation: "A determines B, and B determines C, so A determines all attributes and is minimal."
  },
  {
    id: "DB-D12",
    question: "Given R(A, B, C, D) and FDs A → B, B → C, C → D, what is A+?",
    options: ["{A, B}", "{A, B, C}", "{A, B, C, D}", "{A, D}"],
    answer: 2,
    explanation: "Starting with A, the dependencies successively determine B, C, and D."
  },
  {
    id: "DB-D13",
    question: "For R(A, B, C) with FDs AB → C and C → B, which is a candidate key?",
    options: ["A only", "AB only", "AC and AB", "BC only"],
    answer: 2,
    explanation: "AB determines C, while AC determines B through C → B. Both sets are minimal superkeys."
  },
  {
    id: "DB-D14",
    question: "What is the closure of an attribute set used to determine?",
    options: ["All attributes functionally determined by that set", "All rows containing NULL", "All indexes in a database", "The physical size of a table"],
    answer: 0,
    explanation: "Attribute closure identifies every attribute derivable using the given functional dependencies."
  },
  {
    id: "DB-D15",
    question: "Which rule is part of Armstrong's axioms for functional dependencies?",
    options: ["Reflexivity", "Encryption", "Replication", "Partitioning"],
    answer: 0,
    explanation: "Reflexivity, augmentation, and transitivity are Armstrong's basic inference rules."
  },
  {
    id: "DB-D16",
    question: "If A → B and B → C, which dependency follows by transitivity?",
    options: ["C → A", "A → C", "B → A", "C → B"],
    answer: 1,
    explanation: "By transitivity, A determines C through B."
  },
  {
    id: "DB-D17",
    question: "Which transaction isolation level prevents dirty reads but may permit non-repeatable reads?",
    options: ["Read Uncommitted", "Read Committed", "Serializable", "No isolation"],
    answer: 1,
    explanation: "Read Committed prevents reading uncommitted data but does not necessarily prevent later committed changes from being seen."
  },
  {
    id: "DB-D18",
    question: "Which standard isolation level prevents dirty reads, non-repeatable reads, and phantom reads?",
    options: ["Read Uncommitted", "Read Committed", "Repeatable Read", "Serializable"],
    answer: 3,
    explanation: "Serializable provides the strongest standard SQL isolation level and prevents these anomalies."
  },
  {
    id: "DB-D19",
    question: "What is strict two-phase locking designed to prevent?",
    options: ["Cascading rollbacks by holding exclusive locks until commit or abort", "All SELECT queries", "Database backups", "Foreign-key creation"],
    answer: 0,
    explanation: "Strict 2PL retains exclusive locks until transaction completion, preventing other transactions from reading uncommitted writes."
  },
  {
    id: "DB-D20",
    question: "In two-phase locking, what happens during the shrinking phase?",
    options: ["A transaction releases locks and cannot acquire new ones", "A transaction acquires every possible lock", "A transaction must create a backup", "A transaction commits automatically"],
    answer: 0,
    explanation: "During the shrinking phase, locks may be released but no new locks can be acquired."
  },
  {
    id: "DB-D21",
    question: "Which condition is necessary for a deadlock to occur?",
    options: ["Circular wait", "Automatic backup", "Unique indexing", "Read-only access"],
    answer: 0,
    explanation: "Circular wait is one of the four necessary Coffman conditions for deadlock."
  },
  {
    id: "DB-D22",
    question: "What is a wait-for graph used for in database systems?",
    options: ["Detecting deadlocks between transactions", "Creating table indexes", "Calculating query output size", "Managing user passwords"],
    answer: 0,
    explanation: "A cycle in a wait-for graph indicates a deadlock in systems using the relevant locking model."
  },
  {
    id: "DB-D23",
    question: "Which recovery technique uses log records to restore or undo database operations?",
    options: ["Write-ahead logging", "Table sorting", "Hash indexing", "Data compression"],
    answer: 0,
    explanation: "Write-ahead logging records changes before corresponding data pages are written, supporting recovery."
  },
  {
    id: "DB-D24",
    question: "What is the purpose of a checkpoint in database recovery?",
    options: ["Reduce the amount of log that must be processed during recovery", "Delete all committed transactions", "Disable transaction logging", "Remove database constraints"],
    answer: 0,
    explanation: "A checkpoint records a recovery position and can reduce the work required after a failure."
  },
  {
    id: "DB-D25",
    question: "In database recovery, what does REDO mean?",
    options: ["Reapply operations from the log", "Remove all committed records", "Rename a database", "Reset user privileges"],
    answer: 0,
    explanation: "REDO reapplies logged operations when necessary to ensure committed changes are reflected."
  },
  {
    id: "DB-D26",
    question: "In database recovery, what does UNDO mean?",
    options: ["Reverse changes made by incomplete transactions", "Repeat every SELECT query", "Create another database", "Remove all indexes"],
    answer: 0,
    explanation: "UNDO reverses changes from transactions that did not successfully commit."
  },
  {
    id: "DB-D27",
    question: "Which schedule is conflict-serializable?",
    options: ["A schedule whose precedence graph is acyclic", "A schedule with a cycle in its precedence graph", "A schedule with no transactions", "A schedule containing only SELECT statements"],
    answer: 0,
    explanation: "A schedule is conflict-serializable if its precedence graph contains no directed cycle."
  },
  {
    id: "DB-D28",
    question: "What does a cycle in a precedence graph indicate?",
    options: ["The schedule is not conflict-serializable", "The schedule is always serial", "Every transaction is read-only", "The database has no dependencies"],
    answer: 0,
    explanation: "A cycle means the schedule cannot be transformed into a serial schedule by swapping non-conflicting operations."
  },
  {
    id: "DB-D29",
    question: "What is a cascading rollback?",
    options: ["One transaction's rollback forces other dependent transactions to roll back", "A database automatically commits every transaction", "A query returns multiple result sets", "A table is copied to another server"],
    answer: 0,
    explanation: "Cascading rollback happens when transactions have read uncommitted data from a transaction that later aborts."
  },
  {
    id: "DB-D30",
    question: "Which schedule avoids cascading rollbacks?",
    options: ["Cascadeless schedule", "Uncontrolled schedule", "Dirty schedule", "Uncommitted schedule"],
    answer: 0,
    explanation: "A cascadeless schedule permits reads only after the transaction that wrote the data has committed."
  },
  {
    id: "DB-D31",
    question: "What is the main purpose of a materialized view?",
    options: ["Store the result of a query physically for faster access", "Store only database passwords", "Replace all primary keys", "Prevent all database updates"],
    answer: 0,
    explanation: "A materialized view stores query results and must be refreshed to reflect underlying data changes."
  },
  {
    id: "DB-D32",
    question: "What is a covering index?",
    options: ["An index containing all columns needed by a particular query", "An index that encrypts an entire database", "An index that stores only NULL values", "An index used only for backups"],
    answer: 0,
    explanation: "A covering index can satisfy a query using index data without accessing the base table for additional columns."
  },
  {
    id: "DB-D33",
    question: "What is a composite index?",
    options: ["An index built on multiple columns", "An index containing multiple databases", "An index without a search key", "An index that stores only text files"],
    answer: 0,
    explanation: "A composite index uses two or more columns as its indexed key."
  },
  {
    id: "DB-D34",
    question: "Why does column order matter in a composite B-tree index?",
    options: ["It affects which leading-column predicates can efficiently use the index", "It changes the table's primary key automatically", "It prevents all range searches", "It controls user authentication"],
    answer: 0,
    explanation: "The leftmost-prefix behavior of many composite B-tree indexes makes leading-column order important."
  },
  {
    id: "DB-D35",
    question: "What is a database execution plan?",
    options: ["The strategy chosen by the database engine to execute a query", "A list of database passwords", "A backup schedule only", "A diagram of foreign keys only"],
    answer: 0,
    explanation: "An execution plan shows operations such as scans, joins, and index lookups used by a query."
  },
  {
    id: "DB-D36",
    question: "Which join algorithm is often efficient when both inputs are suitably sorted on the join keys?",
    options: ["Sort-merge join", "Nested-loop join only", "Cartesian join", "Full table deletion"],
    answer: 0,
    explanation: "A sort-merge join can efficiently match rows by scanning sorted inputs."
  },
  {
    id: "DB-D37",
    question: "Which join algorithm is especially useful when one input is small and the other has a suitable index?",
    options: ["Index nested-loop join", "Cartesian product only", "Full database scan always", "Hash aggregation"],
    answer: 0,
    explanation: "An index nested-loop join can use an index to find matching rows for each row in the outer input."
  },
  {
    id: "DB-D38",
    question: "What is the main idea behind a hash join?",
    options: ["Build a hash table on one input and probe it using the other input", "Sort every database table alphabetically", "Compare every column with NULL", "Create a new primary key for each row"],
    answer: 0,
    explanation: "A hash join uses a hash table to match join keys, commonly for equality joins."
  },
  {
    id: "DB-D39",
    question: "What is database denormalization?",
    options: ["Intentionally introducing redundancy to improve selected read performance", "Removing every database table", "Converting every column into a key", "Disabling transaction processing"],
    answer: 0,
    explanation: "Denormalization can reduce joins or simplify reads, but introduces redundancy and update complexity."
  },
  {
    id: "DB-D40",
    question: "In a distributed database, what does horizontal fragmentation mean?",
    options: ["Dividing a table into subsets of rows", "Dividing a table into subsets of columns", "Encrypting all table data", "Combining multiple databases into one column"],
    answer: 0,
    explanation: "Horizontal fragmentation partitions a relation by rows using conditions."
  },
  {
    id: "DB-D41",
    question: "What does vertical fragmentation divide?",
    options: ["A table into subsets of columns", "A table into subsets of rows only", "A database into user accounts", "A query into transactions"],
    answer: 0,
    explanation: "Vertical fragmentation divides a relation by columns, generally retaining a key to reconstruct the original relation."
  },
  {
    id: "DB-D42",
    question: "What is the primary goal of database replication in a distributed system?",
    options: ["Improve availability and provide copies of data across nodes", "Eliminate every network connection", "Prevent all write operations", "Remove transaction logs"],
    answer: 0,
    explanation: "Replication maintains copies across nodes to support availability, resilience, or read scalability."
  },
  {
    id: "DB-D43",
    question: "What does eventual consistency mean in a distributed database?",
    options: ["Replicas may temporarily differ but converge if updates stop and propagation succeeds", "All replicas always update simultaneously", "Data is never replicated", "Every transaction is automatically rejected"],
    answer: 0,
    explanation: "Eventual consistency allows temporary differences between replicas before they converge."
  },
  {
    id: "DB-D44",
    question: "According to the CAP theorem, during a network partition a distributed system cannot guarantee both:",
    options: ["Consistency and availability", "Durability and indexing", "Atomicity and normalization", "Replication and compression"],
    answer: 0,
    explanation: "During a partition, a system must trade off between strong consistency and availability as defined by CAP."
  },
  {
    id: "DB-D45",
    question: "What does the two-phase commit protocol coordinate?",
    options: ["Atomic commitment across multiple participating nodes", "Creation of two indexes", "Two database backups", "Two separate SQL SELECT statements"],
    answer: 0,
    explanation: "Two-phase commit coordinates participants through prepare and commit or abort phases."
  },
  {
    id: "DB-D46",
    question: "What is a major drawback of traditional two-phase commit?",
    options: ["It can block participants if the coordinator fails at a critical stage", "It cannot use transactions", "It always duplicates every row", "It removes foreign keys"],
    answer: 0,
    explanation: "Participants may remain in a prepared state while waiting for the coordinator's final decision."
  },
  {
    id: "DB-D47",
    question: "Which database approach is designed to store flexible or semi-structured documents?",
    options: ["Document database", "Flat-file-only database", "Hierarchical file directory", "Spreadsheet-only storage"],
    answer: 0,
    explanation: "Document databases store records as documents, commonly using JSON-like structures."
  },
  {
    id: "DB-D48",
    question: "What is the purpose of a write-ahead log in a database using WAL?",
    options: ["Ensure log records are persisted before modified data pages are written", "Store query results only in memory", "Prevent all read operations", "Automatically normalize every table"],
    answer: 0,
    explanation: "WAL requires the relevant log records to be written to durable storage before dirty data pages are flushed."
  },
  {
    id: "DB-D49",
    question: "What is a surrogate key?",
    options: ["An artificial identifier created for a record", "A natural attribute taken directly from business data", "A foreign key that always contains NULL", "A key formed only from text descriptions"],
    answer: 0,
    explanation: "A surrogate key is an artificial identifier, such as an auto-generated integer."
  },
  {
    id: "DB-D50",
    question: "What is the main purpose of a database connection pool?",
    options: ["Reuse established database connections instead of repeatedly creating new ones", "Store every SQL query permanently", "Remove database authentication", "Create duplicate databases for each user"],
    answer: 0,
    explanation: "Connection pooling reduces connection setup overhead and manages reusable connections efficiently."
  }
];


const databaseQuestions = {
  Easy: easy,
  Medium: medium,
  Difficult: difficult
};

export default databaseQuestions;
# 30 Days of SQL

> **Namaskaram Students!**
> Ee 30 days lo manam SQL ni **beginner nunchi advanced level** varaku nerchukuntam.
> Prathi roju: **concept explanation → real-life example → code (Run chesi chudandi!) → common mistakes → homework (solutions tho)**.
> Roju ki 45–60 minutes ichi, prathi code block ni Run chesi, values maarchi malli Run cheyandi. **Chadivithe 30% vasthundi, type chesi run chesthe 90% vasthundi!**


## Table of Contents

| Phase | Days | Topics |
|---|---|---|
| **Phase 1** | Days 1–7 | Database Foundations & DDL |
| **Phase 2** | Days 8–14 | Aggregation, JOINs & Functions |
| **Phase 3** | Days 15–21 | Advanced Querying |
| **Phase 4** | Days 22–29 | Architecture, Optimization & Security |
| **Final** | Day 30 | Capstone Project |

**Ee course ela vadali:**
- Prathi SQL block ki **Run** button undi — mee browser lone run avuthundi, install em avasaram ledu
- Code ni edit cheyochu (click chesi type cheyandi), **Ctrl + Enter** tho run
- Block kindha **Tables** click chesthe practice database lo unna anni tables & columns kanipisthayi
- Edaina tappu chesthe **Reset data** — original data malli vasthundi


# PHASE 1 — Database Foundations & DDL


## Day 1 — Introduction to Databases

30 Days of SQL lo welcome! Ivvala code kanna **concepts** ekkuva. Ee foundation strong ga unte, migatha 29 days easy ga artham avuthayi.


### 1. Data ante Emi? Database ante Emi?

**Data** = facts / information. Mee peru, phone number, exam marks, Swiggy order, UPI payment — anni data.

**Database** = data ni **organized ga store chesi, fast ga vethiki, safe ga unche** system.

Simple ga cheppalante: **Database oka organized digital godown** laga undi.

Oka kirana shop gurinchi alochinchandi:
- **Notebook lo rasthe** (files laaga): 10 customers ki parledu. 10,000 customers aithe? "Ramesh ki entha baaki undi?" ante pages anni tippali. Iddaru okesari rasthe gola. Notebook pothe anni pothayi.
- **Database lo pedithe**: "Ramesh baaki?" — 1 second lo answer. 100 mandi okesari use chesina safe. Backup untundi.

**Files (Excel, Notepad) vs Database:**

| Problem | Files / Excel | Database |
|---|---|---|
| Lakhs of rows | Slow, hang avuthundi | Fast (indexes valla) |
| Many users at same time | Overwrite, conflicts | Safe (transactions) |
| Wrong data (age = -5) | Evaru aapaledu | Rules (constraints) tho reject |
| Same data many places | Mismatch avuthundi | Relations tho okka chota matrame |
| Security | File evaru open chesina chudochu | User-wise permissions |
| Crash / power cut | Data corrupt avvachu | Recovery system |

**Real Life Examples:**
- WhatsApp — mee chats, contacts, groups
- IRCTC — trains, seats, bookings (lakhs of users okesari!)
- Amazon / Flipkart — products, orders, payments
- College — student marks, attendance, fees
- Bank — accounts & transactions (prathi rupee correct ga undali)


### 2. Relational Database (RDBMS) — Tables & Relations

Relational database lo data **tables** lo untundi — Excel sheet laaga **rows & columns**.

**Example Table: `students`**

| student_id | name | age | branch |
|---|---|---|---|
| 101 | Ramesh | 20 | CSE |
| 102 | Sita | 21 | ECE |
| 103 | Krishna | 19 | MECH |

Ee table lo terms:

| Term | Meaning | Example |
|---|---|---|
| **Table** | Oka type of data collection | `students` |
| **Row (Record)** | Oka item complete details | 101, Ramesh, 20, CSE |
| **Column (Field)** | Oka property | `age` |
| **Value (Cell)** | Row & column kalise chota | 20 |
| **Primary Key** | Prathi row ni unique ga identify chese column | `student_id` |

**"Relational" enduku?** Tables **relations (links)** tho connect avuthayi:

```text
students table                         departments table
+------------+--------+---------+      +---------+-------------------+
| student_id | name   | dept_id | ---> | dept_id | dept_name         |
+------------+--------+---------+      +---------+-------------------+
| 101        | Ramesh | 1       |      | 1       | Computer Science  |
| 102        | Sita   | 2       |      | 2       | Electronics       |
+------------+--------+---------+      +---------+-------------------+
```

Department name ni prathi student row lo repeat cheyakunda, **dept_id number** matrame pettam. Department peru maarali ante **okka chota** maaristhe chalu. Ide relational design power!

**Popular RDBMS Tools:**

| Database | Company | Famous for |
|---|---|---|
| MySQL | Oracle (free version undi) | Web apps, startups — most popular |
| PostgreSQL | Open source | Advanced features, reliability |
| Oracle | Oracle | Banks, big enterprises |
| SQL Server | Microsoft | Corporate companies |
| SQLite | Open source | Mobile apps, browsers (mana playground!) |

> **Note:** Anni databases **SQL** language vadathayi. Konni chinna syntax differences untayi, kani 90% same. Okati nerchukunte migathavi easy.


### 3. SQL ante Emi?

**SQL = Structured Query Language** — database tho matladadaniki language. English laaga untundi:

```sql
SELECT name, age
FROM students
WHERE age > 20;
```

English lo: "**students** table nunchi, **age 20 kanna ekkuva** unna vaalla **name, age** chupinchu."

Mana practice database lo already `students` table undi. Pai query ni **Run** chesi chudandi!

**SQL tho emi cheyochu:**

| Category | Full form | Commands | Pani |
|---|---|---|---|
| DDL | Data Definition Language | CREATE, ALTER, DROP | Tables structure create/maarchadam |
| DML | Data Manipulation Language | INSERT, UPDATE, DELETE | Data add/maarchadam/teeseyadam |
| DQL | Data Query Language | SELECT | Data chadavadam |
| DCL | Data Control Language | GRANT, REVOKE | Permissions |
| TCL | Transaction Control Language | COMMIT, ROLLBACK | Transactions |

Ee 30 days lo anni nerchukuntam.


### 4. RDBMS Advantages & Limitations

**Advantages:**
- **Data Integrity** — rules tho tappu data raakunda (age negative, duplicate email)
- **Less duplication** — relations valla same data repeat avvadu
- **Powerful queries** — complex questions ki SQL tho seconds lo answers
- **Security** — evaru em chudochu, em maarchochu control
- **ACID transactions** — money transfer laanti important operations full ga jarugutayi lekapothe asalu jaragavu (half ga kaadu)

**Limitations:**
- Structure (schema) **mundu decide** cheyali — tarvatha maarchadam koncham kashtam
- Very huge, unstructured data (videos, social media feeds) ki koncham slow / costly
- Chala servers ki spread (horizontal scaling) cheyadam NoSQL kanna kashtam


### 5. SQL vs NoSQL Databases

| Feature | SQL (Relational) | NoSQL |
|---|---|---|
| Data Storage | Tables, Rows, Columns | Documents (JSON), Key-Value, Graphs |
| Schema | Fixed (munde decide) | Flexible (anytime change) |
| Best Use Cases | Banking, E-commerce, Colleges | Social media, real-time chat, Big Data |
| Query Language | SQL (standard) | Prathi database ki own |
| Relationships | Strong (Foreign Keys) | Weak |
| Examples | MySQL, PostgreSQL | MongoDB, Firebase, Cassandra, Redis |

**Eppudu edi?**
- Data structure clear ga undi, correctness chala important (money, orders, marks) → **SQL**
- Data shape maarthu untundi, speed & scale ekkuva important (chat messages, logs, product catalog with varying fields) → **NoSQL**
- Real companies **rendu vadathayi**! Swiggy: orders & payments SQL lo, live delivery location tracking NoSQL lo.

> **Ee course lo manam SQL focus chestham** — Data Analyst, Backend Developer, Data Engineer — anni jobs lo SQL must.


### 6. Common Beginner Doubts

- **"SQL programming language aa?"** — Idi **query language**. Java/Python laaga apps build cheyamu, kani data ki sambandhinchina prathi pani SQL tho chestham.
- **"MySQL vs SQL difference?"** — SQL = language. MySQL = aa language ardham chesukune software (database). English vs Oxford dictionary laaga.
- **"Excel vasthe SQL avasarama?"** — Excel 10 lakh rows daggara aagipothundi. Companies lo crores of rows untayi — SQL lekunda pani avvadu.


### Day 1 Homework

1. Mee daily life lo databases use ayye **5 examples** rayandi — prathi example lo enni tables undochu alochinchandi.
2. **Library Management System** ki enni tables kavali? Prathi table ki columns rayandi.
3. Practice playground lo `SELECT * FROM employees;` run chesi, aa table lo enni rows, columns unnayo count cheyandi.
4. SQL vs NoSQL — Instagram lo edi ekkada vadatharo guess cheyandi.

**Homework 2 — Sample Answer:**

| Table | Columns |
|---|---|
| books | book_id, title, author, category, total_copies |
| members | member_id, name, phone, join_date |
| issued_books | issue_id, book_id, member_id, issue_date, return_date |

`issued_books` table **books** & **members** ni link chesthundi — idi relational design!

**Homework 3 — Answer:**

```sql
SELECT * FROM employees;

-- Count kuda SQL tho cheyochu (Day 8 lo deep ga nerchukuntam):
SELECT COUNT(*) AS total_rows FROM employees;
```


### Summary

| Concept | Definition |
|---|---|
| Database | Organized, safe, fast data storage |
| Table | Rows (records) & Columns (fields) |
| Primary Key | Prathi row ki unique identity |
| Relational Database | Tables + Relations (links) |
| SQL | Databases tho matlade language |
| SQL vs NoSQL | Fixed structure & correctness vs flexibility & scale |

> **Next Day (Day 2):** DDL Basics — CREATE TABLE & Data Types. Mana first table create cheddam!


## Day 2 — Data Definition Language (DDL) Basics

Ninna databases gurinchi idea vachindi. Ivvala nunchi **actual SQL coding** start! Mundu table ni design chesi create cheyadam nerchukundam — illu kattali ante mundu plan (blueprint) kavali kada, table ki blueprint = **CREATE TABLE**.


### 1. SQL Syntax Rules

**Important Rules:**
- Prathi SQL statement **semicolon (;)** tho end avvali — "ee statement aipoyindi" ani database ki signal
- SQL **keywords** case-insensitive: `SELECT`, `select`, `Select` anni same. Kani convention: **keywords CAPITALS**, table/column names small letters — chadavadaniki easy
- Text values **single quotes** lo: `'Ramesh'`, `'2025-06-13'`. Numbers ki quotes vaddu: `20`
- Comments (database ignore chesthundi, mana kosam notes):
 - `-- single line comment`
 - `/* multi line comment */`
- Spaces & new lines ki problem ledu — readable ga rayandi

```sql
-- Idi comment: database ee line ni ignore chesthundi
/* Idi multi-line comment
   chala lines rayochu */
SELECT name, age      -- line chivarlo kuda comment pettochu
FROM students
WHERE age > 20;
```

**Same query — readable vs unreadable:**

```sql
select name,age from students where age>20;
```

Rendu pani chesthayi, kani pedda queries lo first style (keywords capitals, new lines) professional & readable.


### 2. SQL Data Types (Most Important)

Prathi column ki **data type** ivvali — aa column lo em type of data untundo database ki cheppadam. Correct type ivvadam valla: storage save, tappu data reject, fast calculations.

| Data Type | Use Case | Example | Gurthu pettukondi |
|---|---|---|---|
| `INT` | Whole numbers | 25, 101, 5000 | Decimal point ledu |
| `BIGINT` | Very big numbers | 9876543210123 | Huge IDs, counts |
| `DECIMAL(10,2)` | Money, exact decimals | 1250.75 | 10 total digits, 2 after point |
| `FLOAT` / `DOUBLE` | Scientific approx values | 3.14159 | Money ki VADDU (rounding errors) |
| `VARCHAR(100)` | Variable length text | 'Ramesh', 'Hyderabad' | Max 100 characters |
| `CHAR(10)` | Fixed length text | 'AP09AB1234' | Always same length (codes) |
| `TEXT` | Long text | Product description | Pedda paragraphs |
| `DATE` | Date only | '2025-06-13' | Format: YYYY-MM-DD |
| `DATETIME` | Date + time | '2025-06-13 14:30:00' | Orders, logs |
| `BOOLEAN` | True/False | TRUE / FALSE | MySQL lo 1 / 0 ga store |

**`DECIMAL(10,2)` artham:** Motham 10 digits, andulo 2 decimal tarvatha. So max value 99999999.99.

**Data type choose cheyadaniki questions:**
- Math chestama? (age, salary) → `INT` / `DECIMAL`
- Math cheyama, kani numbers la kanipisthunda? (phone, PIN code, Aadhaar) → `VARCHAR` — leading zeros (`040...`) INT lo pothayi!
- Date aa? → `DATE` (text ga store cheyakandi — sorting & date math pani cheyavu)

> **Tip:** Phone number ni `INT` lo pedithe `09876543210` → `9876543210` avuthundi (0 pothundi) mariyu 10 digit numbers INT limit (2147483647) daatipothayi. Eppudu `VARCHAR(15)`.


### 3. CREATE TABLE Statement

**Basic Syntax:**

```sql
CREATE TABLE table_name (
  column1 datatype constraints,
  column2 datatype constraints,
  ...
);
```

**Line by line:**
- `CREATE TABLE table_name` — kotha table, ee peru tho
- `( ... )` — brackets lo columns list
- Prathi column: **name + data type + (optional) constraints**
- Columns madhya **comma**, chivari column tarvatha comma **vaddu**
- Chivarlo `;`

**Real Example — Students Table:**

```sql
CREATE TABLE students (
  student_id INT,
  name       VARCHAR(100),
  age        INT,
  branch     VARCHAR(50),
  join_date  DATE
);

SELECT * FROM students;
```

Run chesthe **empty table** (columns matrame, rows levu) vasthundi — table ready, data inka pettaledu. Data Day 5 lo INSERT tho pedatham.

**Better Version with Constraints:**

```sql
CREATE TABLE students (
  student_id INT PRIMARY KEY,          -- Unique & Not Null (prathi student ki separate ID)
  name       VARCHAR(100) NOT NULL,    -- Peru lekunda student undakudadu
  age        INT CHECK (age >= 18),    -- 18 kanna takkuva age reject
  branch     VARCHAR(50),              -- Optional
  email      VARCHAR(100) UNIQUE       -- Iddari ki same email undakudadu
);
```

**Constraints = Rules.** Table ki "guard" laaga — tappu data ni lopaliki raanivvavu. Day 3 & 4 lo deep ga chuddam.

**Naming rules (best practices):**
- Small letters + underscore: `student_id`, `join_date` (snake_case)
- Table names plural: `students`, `orders`
- Spaces, special characters vaddu: `student name` ❌ → `student_name` ✅
- SQL keywords ni names ga vadakandi: `order`, `select`, `table` ❌


### 4. DROP TABLE Statement

Table ni **complete ga** delete chesthundi — structure + data anni.

```sql
DROP TABLE students;
```

**Safe version — table unte matrame drop:**

```sql
DROP TABLE IF EXISTS students;   -- table lekapothe error raadu
```

> **Caution:** DROP chesthe table + data **permanent ga** pothayi. Recycle bin ledu! Production (real company) database lo DROP mundu **10 sarlu alochinchandi** & backup teesukondi.


### 5. Practice Examples

**Task 1 — Library Books Table:**

```sql
CREATE TABLE books (
  book_id          INT PRIMARY KEY,
  title            VARCHAR(200) NOT NULL,
  author           VARCHAR(100),
  published_year   INT,
  copies_available INT DEFAULT 1        -- value ivvakapothe automatic ga 1
);

SELECT * FROM books;
```

**`DEFAULT` artham:** Insert chesetappudu aa column value ivvakapothe, default value automatic ga vasthundi.

**Task 2:** Table drop chesi, malli create cheyandi:

```sql
DROP TABLE IF EXISTS books;

CREATE TABLE books (
  book_id INT PRIMARY KEY,
  title   VARCHAR(200) NOT NULL
);

SELECT * FROM books;
```


### 6. Common Mistakes (Day 2)

| Mistake | Problem | Fix |
|---|---|---|
| Chivari column tarvatha comma `age INT,` `)` | Syntax error | Last column tarvatha comma teeseyandi |
| `VARCHAR` ki size ivvakapovadam | MySQL lo error | `VARCHAR(100)` |
| Text ki double quotes `"Ramesh"` | Konni databases lo column name ga artham | Single quotes `'Ramesh'` |
| Phone ki `INT` | Leading zero pothundi, overflow | `VARCHAR(15)` |
| Same table malli CREATE | "Table already exists" error | `DROP TABLE IF EXISTS` mundu or `CREATE TABLE IF NOT EXISTS` |


### Day 2 Homework

1. `courses` table create cheyandi: course_id, course_name, duration_months, fee
2. `employees` table: id, name, salary (decimal), join_date, active (boolean)
3. Prathi column ki data type **enduku** choose chesaro oka line rayandi
4. `DROP TABLE` try chesi malli recreate cheyandi

**Solutions:**

```sql
CREATE TABLE courses (
  course_id       INT PRIMARY KEY,
  course_name     VARCHAR(100) NOT NULL,
  duration_months INT,
  fee             DECIMAL(10,2)        -- money → DECIMAL
);

CREATE TABLE employees_hw (
  id        INT PRIMARY KEY,
  name      VARCHAR(100) NOT NULL,
  salary    DECIMAL(10,2),             -- money exact ga undali
  join_date DATE,                      -- date math cheyochu
  active    BOOLEAN DEFAULT TRUE       -- yes/no
);

SELECT * FROM employees_hw;
```

> **Note:** Playground lo already `employees` table undi, anduke homework ki `employees_hw` ani peru pettam.


### Summary

| Concept | Details |
|---|---|
| DDL | Data Definition Language — tables create/modify/delete |
| Syntax rules | `;` end, keywords CAPS, text in single quotes |
| Data Types | INT, DECIMAL (money), VARCHAR, DATE, BOOLEAN |
| CREATE TABLE | Columns + types + constraints |
| DROP TABLE | Table + data permanent delete — careful! |
| DEFAULT | Value ivvakapothe automatic value |

> **Next Day (Day 3):** ALTER TABLE, TRUNCATE & Basic Constraints!


## Day 3 — Table Modifications & Basic Constraints

Day 2 lo tables create chesam. Kani real projects lo requirements **maaruthune untayi**: "Students ki phone number kuda save cheyali", "Age column avasaram ledu". Prathi sari table drop chesi malli create cheyalemu — data pothundi! Anduke **ALTER TABLE**.

Mundu practice table create cheddam (ee day examples anni deeni meeda):

```sql
CREATE TABLE students (
  student_id INT,
  name       VARCHAR(100),
  age        INT,
  branch     VARCHAR(50),
  join_date  DATE
);

INSERT INTO students VALUES
  (101, 'Ramesh', 20, 'CSE', '2024-07-15'),
  (102, 'Sita',   21, 'ECE', '2024-07-16');

SELECT * FROM students;
```


### 1. ALTER TABLE Statement

Already unna table **structure** ni modify cheyadaniki — **data alage untundi**.

**A. Add New Column:**

```sql
ALTER TABLE students
ADD COLUMN phone VARCHAR(15);

SELECT * FROM students;
```

Existing rows ki kotha column lo **NULL** (empty) vasthundi — vaalla phone numbers inka teliyadu kabatti.

**B. Drop (Remove) Column:**

```sql
ALTER TABLE students
DROP COLUMN age;

SELECT * FROM students;
```

> **Warning:** Column drop chesthe aa column **data kuda permanent ga** pothundi.

**C. Modify Column (Data Type or Size maarchadam):**

```sql
ALTER TABLE students
MODIFY COLUMN name VARCHAR(150);   -- Size 100 nunchi 150 ki penchadam
```

Use case: Long names (e.g. "Venkata Satya Sai Ramakrishna Reddy") 100 characters ki saripovatledu.

> **Note:** MODIFY MySQL syntax. Playground engine (SQLite) column type maarchadam support cheyadu — anduke run chesthe "skipped" message vasthundi. MySQL lo perfect ga work avuthundi.

**D. Rename Column:**

```sql
ALTER TABLE students
RENAME COLUMN branch TO department;

SELECT * FROM students;
```

**E. Rename Table:**

```sql
ALTER TABLE students RENAME TO college_students;
SELECT * FROM college_students;

-- Malli original peru ki
ALTER TABLE college_students RENAME TO students;
```

**ALTER TABLE options summary:**

| Pani | Syntax |
|---|---|
| Column add | `ALTER TABLE t ADD COLUMN c TYPE;` |
| Column delete | `ALTER TABLE t DROP COLUMN c;` |
| Type/size change | `ALTER TABLE t MODIFY COLUMN c NEWTYPE;` (MySQL) |
| Column rename | `ALTER TABLE t RENAME COLUMN old TO new;` |
| Table rename | `ALTER TABLE t RENAME TO new_name;` |


### 2. TRUNCATE TABLE

Table lo **data anni delete**, kani **structure (columns) alage** untundi. Exam paper erase chesi malli vadadam laaga — paper (structure) untundi, rasina answers (data) pothayi.

```sql
TRUNCATE TABLE students;

SELECT * FROM students;   -- columns untayi, rows 0
```

**DROP vs TRUNCATE vs DELETE:**

| Command | Structure | Data | WHERE use cheyocha? | Speed | Undo (rollback)? |
|---|---|---|---|---|---|
| `DROP TABLE` | Pothundi | Pothundi | No | Fast | No |
| `TRUNCATE TABLE` | Untundi | Anni pothayi | No | Very fast | No (MySQL) |
| `DELETE FROM` | Untundi | Selected / anni | **Yes** | Slow (row by row) | Yes (transaction lo) |

> **Caution:** TRUNCATE chesthe data recover cheyadam chala kashtam. Testing tables ki matrame casual ga vadandi.


### 3. Data Constraints (Rules)

Constraints = table ki **rules**. Tappu data **save avvakamunde** database reject chesthundi. Security guard laaga — rules follow avvani vallani lopaliki ranivvadu.

| Constraint | Meaning | Example | Real life |
|---|---|---|---|
| `NOT NULL` | Value compulsory | `name VARCHAR(100) NOT NULL` | Form lo * mark fields |
| `UNIQUE` | Repeat avvakudadu | `email VARCHAR(100) UNIQUE` | Okka email tho okka account |
| `CHECK` | Condition satisfy avvali | `age INT CHECK (age >= 18)` | Voting age 18+ |
| `DEFAULT` | Value ivvakapothe automatic | `active BOOLEAN DEFAULT TRUE` | New account active |
| `PRIMARY KEY` | NOT NULL + UNIQUE (Day 4) | `student_id INT PRIMARY KEY` | Roll number |

**Full Example with Constraints:**

```sql
CREATE TABLE students (
  student_id INT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(100) UNIQUE NOT NULL,
  age        INT CHECK (age >= 18 AND age <= 30),
  department VARCHAR(50),
  active     BOOLEAN DEFAULT TRUE
);

INSERT INTO students (student_id, name, email, age, department)
VALUES (101, 'Ramesh', 'ramesh@college.in', 20, 'CSE');

SELECT * FROM students;
```

`active` value ivvaledu, kani **DEFAULT TRUE** valla 1 (true) vachindi.

**Constraints ni test cheddam — prathi block error ivvali:**

```sql
-- ❌ Error: NOT NULL — name ivvaledu
INSERT INTO students (student_id, email, age) VALUES (102, 'x@college.in', 20);
```

```sql
-- ❌ Error: UNIQUE — same email malli
INSERT INTO students (student_id, name, email, age) VALUES (103, 'Suresh', 'ramesh@college.in', 21);
```

```sql
-- ❌ Error: CHECK — age 15 (18 kanna takkuva)
INSERT INTO students (student_id, name, email, age) VALUES (104, 'Kiran', 'kiran@college.in', 15);
```

Ee errors **manchive!** Tappu data database lo cherakunda aagindi. Application lo bug unna, database last line of defense.


### 4. Common Mistakes (Day 3)

| Mistake | Em avuthundi | Correct way |
|---|---|---|
| ALTER tho NOT NULL column add, kani existing rows unnayi | Error (existing rows ki value ledu) | `ADD COLUMN c TYPE NOT NULL DEFAULT 'x'` |
| TRUNCATE ni DELETE anukovadam | Anni rows pothayi, undo ledu | Konni rows ki `DELETE ... WHERE` |
| CHECK lo string compare tappu | Expected rows reject | `CHECK (status IN ('Active','Inactive'))` |
| Production lo DROP COLUMN direct | Data loss | Backup + team approval |


### Day 3 Homework

1. `employees_hw3` table create cheyandi:
 - `emp_id` → PRIMARY KEY
 - `emp_name` → NOT NULL
 - `email` → UNIQUE & NOT NULL
 - `salary` → CHECK (salary > 0)
2. Aa table ki `city` column add cheyandi, `emp_name` ni `full_name` ga rename cheyandi
3. 2 rows insert chesi, TRUNCATE chesi, malli 1 row insert cheyandi
4. Prathi constraint ni break chese oka INSERT rasi error chudandi

**Solution:**

```sql
CREATE TABLE employees_hw3 (
  emp_id   INT PRIMARY KEY,
  emp_name VARCHAR(100) NOT NULL,
  email    VARCHAR(100) UNIQUE NOT NULL,
  salary   DECIMAL(10,2) CHECK (salary > 0)
);

ALTER TABLE employees_hw3 ADD COLUMN city VARCHAR(50);
ALTER TABLE employees_hw3 RENAME COLUMN emp_name TO full_name;

INSERT INTO employees_hw3 VALUES
  (1, 'Ravi',  'ravi@co.in',  45000, 'Hyderabad'),
  (2, 'Sita',  'sita@co.in',  52000, 'Vijayawada');

TRUNCATE TABLE employees_hw3;

INSERT INTO employees_hw3 VALUES (3, 'Arjun', 'arjun@co.in', 38000, 'Guntur');

SELECT * FROM employees_hw3;
```


### Summary

| Concept | Details |
|---|---|
| ALTER TABLE | Structure maarchadam — data safe |
| ADD / DROP / RENAME COLUMN | Columns add, remove, rename |
| TRUNCATE | Data anni clear, structure safe |
| DROP vs TRUNCATE vs DELETE | Structure+data / all data / selected data |
| Constraints | NOT NULL, UNIQUE, CHECK, DEFAULT — tappu data block |

> **Next Day (Day 4):** Relational Constraints — Primary Key, Foreign Key & Data Integrity!


## Day 4 — Relational Constraints

Today chala important topic — **Relational Constraints**. Tables madhya relations create chesi, data consistency maintain chesthayi. Real projects lo idi **backbone**.


### 1. Primary Key

**Primary Key (PK)** = table lo prathi row ki **unique identity**. Aadhaar number laaga — prathi person ki okkate, iddari ki same undadu, lekunda undadu.

**Rules:**
- Values **unique** (repeat avvakudadu)
- **NOT NULL** (empty undakudadu)
- Table ki **okkate** Primary Key (kani adi multiple columns tho undochu — composite)
- Values **maarakudadu** (stable ga undali)

```sql
CREATE TABLE students (
  student_id INT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(100) UNIQUE
);

INSERT INTO students VALUES (101, 'Ramesh', 'ramesh@college.in');
INSERT INTO students VALUES (102, 'Sita',   'sita@college.in');

SELECT * FROM students;
```

```sql
-- ❌ Error: Primary Key duplicate (101 already undi)
INSERT INTO students VALUES (101, 'Suresh', 'suresh@college.in');
```

**Primary Key vs UNIQUE — difference enti?**

| | PRIMARY KEY | UNIQUE |
|---|---|---|
| Duplicates | Not allowed | Not allowed |
| NULL | Not allowed | Allowed (MySQL lo multiple NULLs ok) |
| Okka table lo enni | **1** | Enni aina |
| Purpose | Row identity | Business rule (email unique) |

**Composite Primary Key (multiple columns kalipi unique):**

Oka student multiple courses lo join avvochu, oka course lo multiple students untaru. Kani **same student same course lo rendu sarlu** join avvakudadu.

```sql
CREATE TABLE enrollments (
  student_id      INT,
  course_id       INT,
  enrollment_date DATE,
  PRIMARY KEY (student_id, course_id)   -- Combination unique
);

INSERT INTO enrollments VALUES (101, 1, '2024-08-01');  -- Ramesh → Course 1 ✅
INSERT INTO enrollments VALUES (101, 2, '2024-08-01');  -- Ramesh → Course 2 ✅ (different course)
INSERT INTO enrollments VALUES (102, 1, '2024-08-02');  -- Sita → Course 1 ✅ (different student)

SELECT * FROM enrollments;
```

```sql
-- ❌ Error: (101, 1) combination already undi
INSERT INTO enrollments VALUES (101, 1, '2024-09-01');
```


### 2. Foreign Key

**Foreign Key (FK)** = child table column, **parent table Primary Key** ni refer chesthundi. Rendu tables madhya **link + rule**: "Parent lo leni value child lo pettakudadu."

Real life: College lo **unna departments** ke students join avvochu. "Department 99" ledu — aa department lo admission ivvakudadu.

**Parent Table:**

```sql
CREATE TABLE departments (
  dept_id   INT PRIMARY KEY,
  dept_name VARCHAR(100) NOT NULL
);
```

**Child Table:**

```sql
CREATE TABLE students (
  student_id INT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  dept_id    INT,
  FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
);
```

**Line by line:**
- `FOREIGN KEY (dept_id)` — ee table lo `dept_id` column foreign key
- `REFERENCES departments(dept_id)` — adi `departments` table `dept_id` ni point chesthundi

```text
departments (PARENT)              students (CHILD)
+---------+-----------+           +------------+--------+---------+
| dept_id | dept_name |  <------  | student_id | name   | dept_id |
+---------+-----------+           +------------+--------+---------+
| 1       | CSE       |           | 101        | Ramesh | 1       | ✅ (1 undi)
| 2       | ECE       |           | 102        | Sita   | 2       | ✅ (2 undi)
+---------+-----------+           | 103        | Ravi   | 99      | ❌ (99 ledu!)
                                  +------------+--------+---------+
```

**Foreign Key em protect chesthundi:**
1. Child lo **invalid value insert** → reject
2. Parent row **delete** cheyali ante, daaniki children unte → reject (default behaviour)
3. Ilanti "orphan" records (parent leni children) undavu


### 3. Data Integrity — 3 Types

| Type | Constraint | Meaning | Example |
|---|---|---|---|
| Entity Integrity | Primary Key | Prathi row unique & identifiable | Duplicate roll numbers levu |
| Referential Integrity | Foreign Key | References anni valid | Leni department lo student ledu |
| Domain Integrity | Data Types + CHECK + NOT NULL | Values correct format/range lo | Age negative kaadu |


### 4. Practice — Relations Test Cheddam

**Task 1 — Create Two Related Tables:**

```sql
-- 1. Departments Table (Parent)
CREATE TABLE departments (
  dept_id   INT PRIMARY KEY,
  dept_name VARCHAR(100) NOT NULL
);

-- 2. Students Table with Foreign Key (Child)
CREATE TABLE students (
  student_id INT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  age        INT CHECK (age >= 18),
  dept_id    INT,
  FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
);
```

**Task 2 — Data insert chesi test cheyandi:**

```sql
INSERT INTO departments VALUES (1, 'Computer Science');
INSERT INTO students VALUES (101, 'Ramesh', 20, 1);   -- ✅ Correct: dept 1 undi

SELECT * FROM students;
```

```sql
-- ❌ Error expected: dept 99 departments table lo ledu → FOREIGN KEY reject
INSERT INTO students VALUES (102, 'Sita', 21, 99);
```

```sql
-- ❌ Error expected: department 1 ki student (Ramesh) undi → parent delete cheyalemu
DELETE FROM departments WHERE dept_id = 1;
```

**Correct order gurthupettukondi:**
- Insert: **mundu parent**, tarvatha child
- Delete: **mundu child**, tarvatha parent


### 5. Common Mistakes (Day 4)

| Mistake | Em avuthundi | Fix |
|---|---|---|
| Child table mundu create | FK reference error | Parent table mundu create |
| FK column type parent PK type tho match avvaledu | Error / slow joins | Same data type (INT ↔ INT) |
| Parent delete cheyadaniki try | FK error | Children mundu delete or `ON DELETE CASCADE` (Day 23+) |
| Prathi table ki PK ivvakapovadam | Duplicates, updates kashtam | Prathi table ki PK |


### Day 4 Homework

1. `courses` table create cheyandi (`course_id` Primary Key, `course_name`)
2. `course_enrollments` table: `enrollment_id` PK, `student_id` FK → students, `course_id` FK → courses
3. Valid & invalid data insert chesi results chudandi

**Solution:**

```sql
CREATE TABLE courses (
  course_id   INT PRIMARY KEY,
  course_name VARCHAR(100) NOT NULL
);

CREATE TABLE course_enrollments (
  enrollment_id INT PRIMARY KEY,
  student_id    INT,
  course_id     INT,
  FOREIGN KEY (student_id) REFERENCES students(student_id),
  FOREIGN KEY (course_id)  REFERENCES courses(course_id)
);

INSERT INTO courses VALUES (1, 'Databases'), (2, 'Python');
INSERT INTO course_enrollments VALUES (1, 101, 1);   -- ✅ valid

SELECT * FROM course_enrollments;
```


### Summary

| Concept | Details |
|---|---|
| Primary Key | Unique + NOT NULL row identity; table ki okkate |
| Composite PK | Multiple columns combination unique |
| Foreign Key | Child column → parent PK; invalid references block |
| Insert / Delete order | Insert parent first; delete child first |
| Integrity | Entity (PK), Referential (FK), Domain (types, CHECK) |

> **Next Day (Day 5):** DML — INSERT, UPDATE, DELETE tho data maarchadam!


## Day 5 — DML: Modifying Data (INSERT, UPDATE, DELETE)

Intha varaku tables (structure) create chesam — **DDL**. Ivvala aa tables lo **data** pettadam, maarchadam, teeseyadam — **DML (Data Manipulation Language)**.


### 1. SQL Statements Overview

| Type | Commands | Purpose | Example |
|---|---|---|---|
| DDL | CREATE, ALTER, DROP, TRUNCATE | Structure (blueprint) | Kotha almirah kattadam |
| DML | INSERT, UPDATE, DELETE | Data (contents) | Almirah lo battalu pettadam, teeyadam |
| DQL | SELECT | Data chadavadam | Almirah lo em undo chudadam |

Ee day examples kosam table:

```sql
CREATE TABLE departments (
  dept_id   INT PRIMARY KEY,
  dept_name VARCHAR(100) NOT NULL
);
INSERT INTO departments VALUES (1, 'CSE'), (2, 'ECE'), (3, 'MECH');

CREATE TABLE students (
  student_id INT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  age        INT,
  dept_id    INT REFERENCES departments(dept_id)
);

SELECT * FROM students;
```


### 2. INSERT Statement — Data Add Cheyadam

**Syntax:**

```sql
INSERT INTO table_name (column1, column2, ...)
VALUES (value1, value2, ...);
```

**Single Row Insert:**

```sql
INSERT INTO students (student_id, name, age, dept_id)
VALUES (101, 'Ramesh', 20, 1);

SELECT * FROM students;
```

**Line by line:**
- `INSERT INTO students` — ee table loki
- `(student_id, name, age, dept_id)` — ee columns ki values isthunnam (order important)
- `VALUES (101, 'Ramesh', 20, 1)` — same order lo values: 101 → student_id, 'Ramesh' → name...

**Multiple Rows Insert (oke statement — fast!):**

```sql
INSERT INTO students (student_id, name, age, dept_id) VALUES
  (102, 'Sita',    21, 2),
  (103, 'Krishna', 19, 1),
  (104, 'Priya',   22, 3);

SELECT * FROM students;
```

**Konni columns ki matrame values:**

```sql
-- age ivvaledu → NULL avuthundi
INSERT INTO students (student_id, name, dept_id)
VALUES (105, 'Arjun', 2);

SELECT * FROM students WHERE student_id = 105;
```

**Column list lekunda (anni columns, table order lo):**

```sql
INSERT INTO students VALUES (106, 'Lakshmi', 20, 3);
```

> **Tip:** Column list **eppudu rayandi**. Repu evaraina table ki kotha column add chesthe, column list leni INSERT queries anni break avuthayi.

| INSERT error | Reason |
|---|---|
| Column count doesn't match | Columns 4, values 3 |
| Duplicate entry for PRIMARY | Same ID malli |
| Cannot add child row (FK) | Leni dept_id |
| Column cannot be null | NOT NULL column ki value ledu |


### 3. UPDATE Statement — Data Maarchadam

**Syntax:**

```sql
UPDATE table_name
SET column1 = new_value1, column2 = new_value2
WHERE condition;
```

**Line by line:**
- `UPDATE students` — ee table lo
- `SET age = 21` — ee column ki kotha value
- `WHERE student_id = 101` — **ee rows ki matrame** (most important part!)

**Examples:**

```sql
-- Single column update
UPDATE students
SET age = 21
WHERE student_id = 101;

-- Multiple columns okesari
UPDATE students
SET age = 23, dept_id = 2
WHERE name = 'Sita';

SELECT * FROM students;
```

**Calculation tho update (existing value meeda):**

```sql
-- Andari age 1 penchandi (new year!)
UPDATE students
SET age = age + 1
WHERE age IS NOT NULL;

SELECT * FROM students;
```

`age = age + 1` artham: "prathi row lo **current age** teesukoni, 1 add chesi, malli age lo pettu".

> **Warning:** `WHERE` lekunda `UPDATE` chesthe table lo **ANNI rows** maaripothayi!
> `UPDATE students SET dept_id = 1;` → andaru CSE ki maaripotharu! 😱

**Safe UPDATE habit (professional developers idhe chestharu):**
1. Mundu **SELECT** tho same WHERE check: `SELECT * FROM students WHERE name = 'Sita';`
2. Correct rows vasthe, appudu **UPDATE** with same WHERE
3. Tarvatha SELECT tho verify


### 4. DELETE Statement — Rows Teeseyadam

**Syntax:**

```sql
DELETE FROM table_name
WHERE condition;
```

**Examples:**

```sql
-- Single row delete
DELETE FROM students
WHERE student_id = 104;

-- Condition match ayye anni rows
DELETE FROM students
WHERE age < 21;

SELECT * FROM students;
```

> **Warning:** `DELETE FROM students;` (WHERE lekunda) → **anni rows** delete! Same safe habit: mundu SELECT, tarvatha DELETE.

**DELETE vs TRUNCATE:**

| | DELETE | TRUNCATE |
|---|---|---|
| WHERE | ✅ Selected rows | ❌ Anni rows |
| Speed | Slow (row by row) | Very fast |
| Rollback (transaction lo) | ✅ Possible | ❌ (MySQL lo) |
| Auto-increment counter | Continue avuthundi | Reset (1 nunchi) |
| Triggers fire | ✅ | ❌ |


### 5. Common Mistakes (Day 5)

| Mistake | Result | Prevention |
|---|---|---|
| UPDATE/DELETE without WHERE | Anni rows maaripothayi | SELECT first habit |
| `WHERE name = 'sita'` (case) | MySQL lo usually match (case-insensitive), vere DBs lo kaadu | IDs tho update cheyandi (unique) |
| Name tho update — iddaru same peru | Rendu rows maaripothayi | Primary key tho WHERE |
| Text ki quotes marchipovadam `name = Sita` | Column ga artham, error | `'Sita'` |


### Day 5 Homework

1. `products_hw` table create cheyandi (`product_id`, `name`, `price`, `stock`)
2. 8 rows insert cheyandi (konni stock = 0)
3. Anni prices **10% increase** cheyandi
4. Stock zero unna products delete cheyandi

**Solution:**

```sql
CREATE TABLE products_hw (
  product_id INT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  price      DECIMAL(10,2),
  stock      INT
);

INSERT INTO products_hw VALUES
  (1, 'Pen', 10, 100), (2, 'Notebook', 50, 0), (3, 'Bag', 800, 15),
  (4, 'Calculator', 650, 5), (5, 'Ruler', 15, 0), (6, 'Eraser', 5, 200),
  (7, 'Water Bottle', 250, 30), (8, 'Lunch Box', 300, 0);

-- 10% increase: price = price * 1.10
UPDATE products_hw SET price = price * 1.10;

-- Stock zero products delete
DELETE FROM products_hw WHERE stock = 0;

SELECT * FROM products_hw;
```

5 products migilayi, anni prices 10% perigayi (Pen 10 → 11).


### Summary

| Command | Purpose | Golden rule |
|---|---|---|
| INSERT | New rows add | Column list eppudu rayandi |
| UPDATE | Existing values maarchu | WHERE mandatory; SELECT first |
| DELETE | Rows remove | WHERE mandatory; SELECT first |
| `SET col = col + 1` | Current value meeda calculation | |

> **Next Day (Day 6):** SELECT statement, WHERE clause & Operators — data chadavadam start!


## Day 6 — DML: Querying Data (SELECT Statement)

Today real magic start — **Data Querying!** Database lo data pettadam okati, kani **correct questions adigi answers teesukovadam** ide SQL lo most important skill. Data Analyst job lo 80% pani SELECT!

Ee day nunchi mana **practice database** lo unna `students` & `employees` tables vadatham (10 rows each).


### 1. SELECT Statement Basics

**All Columns Select:**

```sql
SELECT * FROM students;   -- * ante "all columns"
```

**Specific Columns:**

```sql
SELECT name, age, department
FROM students;
```

**Line by line:**
- `SELECT name, age, department` — **ee columns** matrame kavali (order lo)
- `FROM students` — **ee table** nunchi

**Column aliases (AS) — output lo column peru maarchadam:**

```sql
SELECT
  name       AS student_name,
  marks      AS total_marks,
  marks / 10.0 AS cgpa_approx
FROM students;
```

`AS` tho **readable report headings**. Calculations (`marks / 10.0`) kuda SELECT lo cheyochu — original data maaradu, output lo matrame. (`10.0` enduku? `10` tho divide chesthe konni databases decimal part (8.5 → 8) teesesthayi. `.0` pedithe decimal result guarantee.)

> **Tip:** `SELECT *` testing ki ok. Real apps lo **kavalasina columns matrame** — fast, safe (salary laanti sensitive columns accidentally chupinchakunda).


### 2. WHERE Clause — Filtering

**WHERE** = "ee condition TRUE ayye rows matrame ivvu". Filter laaga.

```sql
SELECT * FROM table_name
WHERE condition;
```

**Database WHERE ni ela process chesthundi:**
1. Table lo prathi row teesukuntundi
2. Condition check chesthundi — TRUE aa?
3. TRUE aithe result lo pedthundi, FALSE aithe skip

**SQL Operators:**

| Operator | Meaning | Example |
|---|---|---|
| `=` | Equal | `age = 20` |
| `!=` or `<>` | Not Equal | `department <> 'CSE'` |
| `>` / `<` | Greater / Less | `marks > 80` |
| `>=` / `<=` | Greater or Equal / Less or Equal | `age >= 18` |
| `AND` | Rendu conditions TRUE | `age > 19 AND department = 'CSE'` |
| `OR` | Kanisam okati TRUE | `department = 'CSE' OR department = 'IT'` |
| `NOT` | Condition reverse | `NOT department = 'MECH'` |
| `LIKE` | Pattern matching | `name LIKE 'R%'` |
| `IN` | List lo okati | `department IN ('CSE', 'IT')` |
| `BETWEEN` | Range (both ends included) | `marks BETWEEN 70 AND 90` |
| `IS NULL` | Value ledu | `marks IS NULL` |


### 3. Examples — Okkokati Run Cheyandi

**Single condition:**

```sql
SELECT name, age FROM students WHERE age > 20;
```

**AND — rendu conditions:**

```sql
SELECT name, age, department
FROM students
WHERE age >= 20 AND department = 'CSE';
```

**OR — edaina okati:**

```sql
SELECT name, department
FROM students
WHERE department = 'CSE' OR department = 'IT';
```

**IN — OR ki short form:**

```sql
-- Pai query laage, kani clean ga
SELECT name, department
FROM students
WHERE department IN ('CSE', 'IT');
```

**BETWEEN — range:**

```sql
SELECT name, marks
FROM students
WHERE marks BETWEEN 75 AND 90;    -- 75 & 90 kuda include
```

**LIKE — patterns:**

| Pattern | Meaning | Matches |
|---|---|---|
| `'R%'` | R tho start | Ravi Kumar, Ramesh |
| `'%a'` | a tho end | Priya Sharma, Divya Teja |
| `'%Reddy%'` | Ekkada aina Reddy | Sita Reddy |
| `'_a%'` | 2nd letter 'a' | Ravi, Ramesh, Lakshmi... |

`%` = enni characters aina (0 or more), `_` = exactly **okka** character.

```sql
SELECT name FROM students WHERE name LIKE 'R%';
```

```sql
SELECT name FROM students WHERE name LIKE '_a%';
```

**IS NULL — value lenivi:**

```sql
-- Exam raayani students (marks ledu)
SELECT name, marks FROM students WHERE marks IS NULL;
```

> **Warning:** `WHERE marks = NULL` **eppudu 0 rows** isthundi! NULL ante "teliyadu" — teliyani dhanni deenitho compare cheyalemu. Eppudu `IS NULL` / `IS NOT NULL` vadandi.


### 4. AND + OR kalipi — Brackets Important!

**Question:** CSE or IT students lo, marks 80 kanna ekkuva unnavallu.

```sql
-- ❌ Tappu: AND first execute avuthundi
SELECT name, department, marks
FROM students
WHERE department = 'CSE' OR department = 'IT' AND marks > 80;
```

SQL lo **AND ki priority ekkuva** (maths lo × laaga). So idi ila artham avuthundi: `CSE` (marks emaina) **OR** (`IT` AND marks > 80). CSE students andaru vachesaru!

```sql
-- ✅ Correct: brackets tho
SELECT name, department, marks
FROM students
WHERE (department = 'CSE' OR department = 'IT') AND marks > 80;
```

> **Rule:** AND & OR kalipi vadithe **eppudu brackets** pettandi — confusion undadu.


### 5. Common Mistakes (Day 6)

| Mistake | Problem | Fix |
|---|---|---|
| `WHERE marks = NULL` | 0 rows | `IS NULL` |
| AND/OR without brackets | Tappu rows | Brackets |
| `WHERE name = Ravi` (no quotes) | Error | `'Ravi'` |
| `BETWEEN 90 AND 75` (reverse) | 0 rows | Small value first |
| `LIKE 'R'` (no %) | Exact 'R' matrame | `'R%'` |


### Day 6 Homework

1. `students` lo age 21 & above unna students complete details
2. 'CSE' or 'ECE' students names & marks
3. Email unna students (`email IS NOT NULL`)
4. Marks 60–80 range lo unna, peru lo 'a' unna students
5. `employees` lo Hyderabad lo unna, salary 50000 kanna ekkuva unna employees

**Solutions:**

```sql
-- 1
SELECT * FROM students WHERE age >= 21;

-- 2
SELECT name, marks FROM students WHERE department IN ('CSE', 'ECE');

-- 3
SELECT name, email FROM students WHERE email IS NOT NULL;

-- 4
SELECT name, marks FROM students
WHERE marks BETWEEN 60 AND 80 AND name LIKE '%a%';

-- 5
SELECT name, city, salary FROM employees
WHERE city = 'Hyderabad' AND salary > 50000;
```


### Summary

| Concept | Details |
|---|---|
| SELECT | Data chadavadam — columns choose |
| `*` | All columns (testing ki) |
| AS | Column alias (readable output) |
| WHERE | Condition TRUE ayye rows matrame |
| Operators | =, <>, >, <, AND, OR, IN, BETWEEN, LIKE, IS NULL |
| Brackets | AND + OR kalipi vadithe compulsory |

> **Next Day (Day 7):** ORDER BY, DISTINCT, LIMIT & Week 1 Review!


## Day 7 — Sorting & Formatting Data + Week 1 Review

**Week 1 complete!** 🎉 Ivvala results ni **sort** cheyadam, **duplicates** teeseyadam, **top N** rows teesukovadam — tarvatha Week 1 complete review.


### 1. ORDER BY Clause — Sorting

Database rows ni **e order lo isthundo guarantee ledu**. Specific order kavali ante **ORDER BY** compulsory.

```sql
SELECT columns
FROM table_name
WHERE condition
ORDER BY column_name ASC | DESC;
```

- `ASC` = ascending (chinna → pedda, A → Z, old → new) — **default**
- `DESC` = descending (pedda → chinna, Z → A, new → old)

**Examples:**

```sql
-- Age ascending (chinna nunchi pedda)
SELECT name, age, department
FROM students
ORDER BY age ASC;
```

```sql
-- Marks descending — toppers first
SELECT name, marks
FROM students
ORDER BY marks DESC;
```

**Multiple columns sort:**

```sql
-- Mundu department A-Z, same department lo marks high → low
SELECT name, department, marks
FROM students
ORDER BY department ASC, marks DESC;
```

**Ela pani chesthundi:** First column tho sort. First column lo **tie** (same value) unte, appudu second column tho sort. Phone contacts lo surname tarvatha first name laaga.

> **Note:** `ORDER BY marks DESC` lo NULL marks (Suresh) MySQL lo **chivarlo** vasthundi (DESC lo). ASC lo NULLs **mundu** vasthayi.


### 2. LIMIT — Top N Rows

```sql
-- Top 3 toppers
SELECT name, marks
FROM students
ORDER BY marks DESC
LIMIT 3;
```

**LIMIT + OFFSET — Pagination (pages):**

```sql
-- Page 2: 4th nunchi 6th rank varaku (first 3 skip)
SELECT name, marks
FROM students
ORDER BY marks DESC
LIMIT 3 OFFSET 3;
```

Amazon lo "Page 1, 2, 3" products — ide concept!

> **Warning:** `LIMIT` ni `ORDER BY` lekunda vadithe "random 3 rows" vasthayi — "top 3" kaadu!


### 3. DISTINCT — Duplicates Teeseyadam

```sql
SELECT DISTINCT column_name
FROM table_name;
```

```sql
-- Students unna unique departments
SELECT DISTINCT department FROM students;
```

```sql
-- Unique combinations (department + age pair unique)
SELECT DISTINCT department, age
FROM students
ORDER BY department, age;
```

**Gurthu pettukondi:** Multiple columns tho DISTINCT ante **combination** unique — okkokka column kaadu.


### 4. Week 1 Complete Review

| Day | Topic | Key Command |
|---|---|---|
| Day 1 | Databases, RDBMS, SQL vs NoSQL | — |
| Day 2 | DDL, Data Types, CREATE TABLE | `CREATE TABLE`, `DROP TABLE` |
| Day 3 | ALTER TABLE, TRUNCATE, Constraints | `ALTER`, `TRUNCATE`, `CHECK`, `UNIQUE` |
| Day 4 | Primary & Foreign Keys | `PRIMARY KEY`, `FOREIGN KEY` |
| Day 5 | INSERT, UPDATE, DELETE | `INSERT`, `UPDATE ... WHERE` |
| Day 6 | SELECT, WHERE, Operators | `SELECT ... WHERE` |
| Day 7 | ORDER BY, LIMIT, DISTINCT | `ORDER BY`, `LIMIT`, `DISTINCT` |

**Full query structure (ippati varaku):**

```text
SELECT DISTINCT columns       -- 4. em columns chupinchali
FROM table                    -- 1. e table
WHERE condition               -- 2. e rows
ORDER BY column DESC          -- 5. e order lo
LIMIT n;                      -- 6. enni rows
```

**Week 1 Challenge Query — anni kalipi:**

```sql
-- CSE, ECE, IT students lo marks unna vallu, marks high to low, top 5
SELECT DISTINCT
  name,
  department,
  marks
FROM students
WHERE department IN ('CSE', 'ECE', 'IT')
  AND marks IS NOT NULL
ORDER BY marks DESC
LIMIT 5;
```

**Important Concepts to Remember:**
- Constraints → **table level rules** (data save ayyetappudu check). WHERE → **query level filter** (data chadivetappudu)
- UPDATE & DELETE ki **eppudu WHERE** — mundu SELECT tho check
- Primary Key & Foreign Key = relationships backbone
- Order kavali ante **ORDER BY** compulsory


### Day 7 Homework

1. `employees` lo salary high to low, top 3
2. `employees` lo unique cities, alphabetical order lo
3. `students` lo marks 3rd, 4th highest (LIMIT + OFFSET)
4. Mini project: **Library System** — books, members tables create chesi, 5 rows each insert chesi, 3 queries rayandi

**Solutions (1–3):**

```sql
-- 1
SELECT name, salary FROM employees ORDER BY salary DESC LIMIT 3;

-- 2
SELECT DISTINCT city FROM employees ORDER BY city;

-- 3
SELECT name, marks FROM students
WHERE marks IS NOT NULL
ORDER BY marks DESC
LIMIT 2 OFFSET 2;
```


### Summary

| Concept | Details |
|---|---|
| ORDER BY | Sort — ASC (default) / DESC; multiple columns |
| LIMIT / OFFSET | Top N, pagination |
| DISTINCT | Unique rows/combinations |
| Week 1 | Strong foundation ready! |

> **Next Week (Phase 2):** Aggregation (SUM, COUNT, AVG) & JOINs start!



# PHASE 2 — Aggregation, JOINs & Functions


## Day 8 — Aggregate Functions (SUM, COUNT, AVG, MIN, MAX)

Phase 2 start! Ippati varaku SELECT tho **rows** chusam. Kani manager "employees list ivvu" ani adagaru — "**total salary entha? average entha? highest evaru?**" ani adugutharu. Ee summary answers ki **Aggregate Functions**.


### 1. Aggregate Functions ante Emi?

**Many rows → One value.** Class lo 60 mandi marks unnayi; teacher ki "class average" okka number kavali — ade aggregation.

```text
salary
------
150000  ┐
 95000  │
 60000  │   SUM()  →  733000
  ...   │   AVG()  →   73300
 20000  ┘   MAX()  →  150000
```

| Function | Purpose | NULLs ni |
|---|---|---|
| `COUNT(*)` | Rows count | Count chesthundi |
| `COUNT(column)` | Aa column lo values unna rows count | **Ignore** |
| `SUM(column)` | Total | Ignore |
| `AVG(column)` | Average = SUM / count of non-NULL | Ignore |
| `MIN(column)` | Smallest | Ignore |
| `MAX(column)` | Largest | Ignore |


### 2. Examples — Okkokati Run Cheyandi

**COUNT — enni rows?**

```sql
SELECT COUNT(*) AS total_students
FROM students;
```

**SUM — total:**

```sql
SELECT SUM(salary) AS total_salary
FROM employees;
```

Company prathi nela salaries ki entha kharchu chesthundo — 733000.

**AVG — average:**

```sql
SELECT AVG(age) AS average_age
FROM students;
```

**MIN / MAX:**

```sql
SELECT
  MIN(salary) AS lowest_salary,
  MAX(salary) AS highest_salary,
  MAX(salary) - MIN(salary) AS salary_gap
FROM employees;
```

**Multiple aggregates okesari (one-line report):**

```sql
SELECT
  COUNT(*)   AS total_students,
  AVG(age)   AS avg_age,
  MIN(age)   AS youngest,
  MAX(age)   AS oldest
FROM students;
```

**WHERE tho kalipi — filter chesi, tarvatha aggregate:**

```sql
-- CSE students matrame: count & average marks
SELECT
  COUNT(*)   AS cse_students,
  AVG(marks) AS cse_avg_marks
FROM students
WHERE department = 'CSE';
```

**Execution order:** Mundu WHERE (CSE rows matrame teesukuntundi), tarvatha COUNT/AVG aa rows meeda.


### 3. NULL & Aggregates — Important Trap!

`students` lo **Suresh Goud** ki marks `NULL` (exam raayaledu).

```sql
SELECT
  COUNT(*)     AS all_students,     -- 10
  COUNT(marks) AS students_with_marks,  -- 9 (NULL skip)
  SUM(marks)   AS total_marks,
  AVG(marks)   AS avg_marks         -- total / 9 (10 kaadu!)
FROM students;
```

- `COUNT(*)` → 10 (anni rows)
- `COUNT(marks)` → 9 (NULL count avvadu)
- `AVG(marks)` → SUM / **9** — absent student ni average lo kalapadu

Absent ni **0** ga treat cheyali ante (class average for all 10):

```sql
SELECT
  AVG(marks)               AS avg_of_present,
  AVG(COALESCE(marks, 0))  AS avg_with_absent_as_zero
FROM students;
```

`COALESCE(marks, 0)` = "marks NULL aithe 0 vadu" (Day 14 lo deep ga). Edi correct o **business question** decide chesthundi.


### 4. COUNT(DISTINCT) — Unique values count

```sql
SELECT
  COUNT(department)          AS rows_with_department,
  COUNT(DISTINCT department) AS unique_departments
FROM students;
```

10 students unnaru, kani departments 5 matrame (CSE, ECE, MECH, CIVIL, IT).

**ROUND tho clean output:**

```sql
SELECT ROUND(AVG(marks), 2) AS avg_marks
FROM students;
```


### 5. Common Mistakes (Day 8)

| Mistake | Problem | Fix |
|---|---|---|
| `SELECT name, MAX(salary) FROM employees` | name random row nunchi vasthundi (MySQL strict mode lo error) | Day 9 GROUP BY / Day 15 subquery |
| `WHERE AVG(marks) > 70` | Error — WHERE lo aggregate vadalemu | HAVING (Day 9) |
| `SUM(name)` | Text meeda math — meaningless | Numbers meeda matrame SUM/AVG |
| NULLs marchipovadam | AVG expected kanna different | COUNT(*) vs COUNT(col) check |


### Day 8 Homework

`employees` table (practice database) meeda:
1. Total employees count
2. Total salary, average salary (rounded)
3. Highest & lowest salary
4. IT department lo average salary
5. Email unna employees count, email leni employees count

**Solutions:**

```sql
-- 1, 2, 3
SELECT
  COUNT(*)              AS total_employees,
  SUM(salary)           AS total_salary,
  ROUND(AVG(salary))    AS avg_salary,
  MAX(salary)           AS highest,
  MIN(salary)           AS lowest
FROM employees;
```

```sql
-- 4
SELECT ROUND(AVG(salary)) AS it_avg_salary
FROM employees
WHERE department = 'IT';
```

```sql
-- 5
SELECT
  COUNT(email)            AS with_email,
  COUNT(*) - COUNT(email) AS without_email
FROM employees;
```


### Summary

| Concept | Details |
|---|---|
| Aggregate | Many rows → one summary value |
| COUNT(*) vs COUNT(col) | All rows vs non-NULL values |
| AVG | NULLs ignore — absent ≠ 0 |
| COUNT(DISTINCT) | Unique values count |
| WHERE + aggregate | Filter first, then summarize |

> **Next Day (Day 9):** GROUP BY & HAVING — "department wise", "month wise" reports!


## Day 9 — Grouping Data (GROUP BY & HAVING)

Ninna "**company** average salary" chusam. Kani HR adigedi: "**prathi department** average salary?" — idi **GROUP BY**. Real reports lo most used clause!


### 1. GROUP BY ela pani chesthundi

**GROUP BY** = same value unna rows ni **buckets (groups)** ga vesi, prathi bucket meeda aggregate.

```text
Before (rows)                      After GROUP BY department
name          department salary
Venkat Rao    CSE    150000  ┐
Padma Priya   CSE     95000  ├─→  CSE  | count 3 | total 305000
Rahul Varma   CSE     60000  ┘
Swathi K      ECE    110000  ┐
Naveen Kumar  ECE     55000  ┘─→  ECE  | count 2 | total 165000
...
```

**Syntax:**

```sql
SELECT column1, AGGREGATE_FUNCTION(column2)
FROM table_name
WHERE condition
GROUP BY column1;
```

**Steps (database view lo):**
1. `FROM` — table teesukuntundi
2. `WHERE` — rows filter
3. `GROUP BY` — migilina rows ni groups ga
4. Prathi group ki aggregate calculate
5. `SELECT` — prathi group ki **okka row** output


### 2. Real Examples

**Department-wise student count:**

```sql
SELECT department, COUNT(*) AS student_count
FROM students
GROUP BY department;
```

**Department-wise salary report:**

```sql
SELECT
  department,
  COUNT(*)           AS emp_count,
  SUM(salary)        AS total_salary,
  ROUND(AVG(salary)) AS avg_salary,
  MAX(salary)        AS max_salary
FROM employees
GROUP BY department
ORDER BY total_salary DESC;
```

Kavya ki department NULL — **NULL kuda oka group** ga vasthundi. Report lo clean ga chupinchali ante:

```sql
SELECT
  COALESCE(department, 'Not Assigned') AS department,
  COUNT(*) AS emp_count
FROM employees
GROUP BY COALESCE(department, 'Not Assigned');
```

**Multiple columns tho GROUP BY:**

```sql
-- Prathi department lo, prathi age ki enni students
SELECT department, age, COUNT(*) AS students
FROM students
GROUP BY department, age
ORDER BY department, age;
```

Ikkada group = **(department, age) combination**.


### 3. GROUP BY Golden Rule

> **SELECT lo unna prathi column — GROUP BY lo undali, leda aggregate function lo undali.**

```sql
-- MySQL only: ❌ Error (ONLY_FULL_GROUP_BY): 'name' GROUP BY lo ledu, aggregate kaadu
SELECT department, name, COUNT(*)
FROM employees
GROUP BY department;
```

Enduku error? CSE group lo 3 names unnayi (Venkat, Padma, Rahul) — okka row lo **e name** chupinchali? Database ki teliyadu. Anduke error.

> **Note:** Playground (SQLite) ilanti query ni allow chesi random name chupisthundi — anduke ee block ki Run ledu. MySQL 5.7+ default ga error isthundi. **Eppudu golden rule follow avvandi.**


### 4. HAVING vs WHERE (Chala Important!)

| Clause | Eppudu run | Em filter chesthundi | Aggregate vadocha? |
|---|---|---|---|
| `WHERE` | **Grouping mundu** | Individual rows | ❌ No |
| `HAVING` | **Grouping tarvatha** | Groups | ✅ Yes |

**Analogy:** Exam hall lo —
- **WHERE** = gate daggara "ID card unna students matrame lopaliki" (individual check)
- **HAVING** = hall lopala "30+ students unna classrooms matrame exam conduct" (group check)

**WHERE — grouping mundu rows filter:**

```sql
SELECT department, COUNT(*) AS students_20_plus
FROM students
WHERE age >= 20            -- prathi student age check
GROUP BY department;
```

**HAVING — grouping tarvatha groups filter:**

```sql
SELECT department, COUNT(*) AS student_count
FROM students
GROUP BY department
HAVING COUNT(*) >= 2;      -- 2+ students unna departments matrame
```

CIVIL lo okkare (Mahesh) — so CIVIL group filter ayyipoyindi.

**Combined Example — rendu kalipi:**

```sql
SELECT
  department,
  ROUND(AVG(salary)) AS avg_salary
FROM employees
WHERE join_date >= '2018-01-01'    -- 1. 2018 nunchi join ayina employees matrame
GROUP BY department                -- 2. department wise groups
HAVING AVG(salary) > 50000;        -- 3. average 50000+ unna groups matrame
```

**Step by step:**
1. WHERE: 2018 tarvatha join ayina vallu migilaru (Venkat 2015, Swathi 2016 bayataki)
2. GROUP BY: migilina vallu department wise groups
3. HAVING: average 50000 kanna ekkuva unna groups matrame


### 5. Full Query Order (ippati varaku)

```text
SELECT   department, COUNT(*)      -- 5
FROM     employees                 -- 1
WHERE    salary > 30000            -- 2
GROUP BY department                -- 3
HAVING   COUNT(*) >= 2             -- 4
ORDER BY COUNT(*) DESC             -- 6
LIMIT    3;                        -- 7
```

Numbers = database execute chese order. **Rasedi order veru, run ayyedi order veru** — idi gurthu pettukunte chala errors artham avuthayi.


### 6. Common Mistakes (Day 9)

| Mistake | Fix |
|---|---|
| `WHERE COUNT(*) > 2` | `HAVING COUNT(*) > 2` |
| Non-grouped column SELECT lo | GROUP BY lo add or aggregate lo pettu |
| HAVING lo row-level filter (`HAVING age > 20`) | WHERE lo pettandi — fast |
| GROUP BY result order assume cheyadam | ORDER BY add cheyandi |


### Day 9 Homework

1. `sales` table (practice database) lo product wise total sales & number of sales
2. Product wise average sale amount (rounded)
3. Total sales 50000 kanna ekkuva unna products (HAVING)
4. `employees` lo city wise headcount, 2+ employees unna cities matrame

**Solutions:**

```sql
-- 1 & 2
SELECT
  product,
  COUNT(*)           AS sales_count,
  SUM(amount)        AS total_sales,
  ROUND(AVG(amount)) AS avg_sale
FROM sales
GROUP BY product;
```

```sql
-- 3
SELECT product, SUM(amount) AS total_sales
FROM sales
GROUP BY product
HAVING SUM(amount) > 50000;
```

```sql
-- 4
SELECT city, COUNT(*) AS headcount
FROM employees
GROUP BY city
HAVING COUNT(*) >= 2
ORDER BY headcount DESC;
```


### Summary

| Concept | Details |
|---|---|
| GROUP BY | Same values → groups; prathi group ki oka row |
| Golden rule | SELECT columns = GROUP BY columns + aggregates |
| WHERE | Before grouping — rows |
| HAVING | After grouping — groups (aggregates allowed) |
| NULL group | NULL values oka separate group |

> **Next Day (Day 10):** JOINs — rendu tables ni kalapadam!


## Day 10 — Introduction to JOINs (INNER JOIN & LEFT JOIN)

SQL lo **most powerful & most asked** concept. Day 4 lo tables ni relations tho split chesam (students lo dept_id, departments lo dept_name). Ippudu report lo **student name + department name** kalipi kavali — rendu tables nunchi. Ade **JOIN**.


### 1. JOIN Concept

```text
students                              departments
student_id | name        | dept_id    dept_id | dept_name
1          | Ravi Kumar  | 1    ───►  1       | CSE
2          | Sita Reddy  | 2    ───►  2       | ECE
10         | Divya Teja  | NULL       4       | CIVIL
```

JOIN = "**students.dept_id = departments.dept_id** ayye rows ni pakka pakkana kalupu".

**Analogy:** Wedding invitation list (names + family_id) & families list (family_id + address). Invitations pampali ante prathi name ki address kavali → family_id tho match chesi kalapali. Ade JOIN!


### 2. INNER JOIN

Rendu tables lo **match unna rows matrame**.

```sql
SELECT columns
FROM table1
INNER JOIN table2
  ON table1.common_column = table2.common_column;
```

**Example:**

```sql
SELECT
  s.student_id,
  s.name,
  s.age,
  d.dept_name
FROM students AS s
INNER JOIN departments AS d
  ON s.dept_id = d.dept_id;
```

**Line by line:**
- `FROM students AS s` — main table, short name **s** (alias)
- `INNER JOIN departments AS d` — kalapalsina table, alias **d**
- `ON s.dept_id = d.dept_id` — **match condition**: ee columns equal ayithe kalupu
- `s.name`, `d.dept_name` — e table column o alias tho cheppadam

**Result lo Divya Teja ledu!** Aame `dept_id` NULL — departments lo match ledu → INNER JOIN drop chesindi.

> **Note:** `AS` optional — `FROM students s` kuda same. Aliases lekunda `students.name` ani full ga rayali — long avuthundi.


### 3. LEFT JOIN (LEFT OUTER JOIN)

**Left table lo anni rows** + right table match unte data, lekapothe **NULL**.

```sql
SELECT
  s.name,
  s.dept_id,
  d.dept_name
FROM students AS s
LEFT JOIN departments AS d
  ON s.dept_id = d.dept_id;
```

Ippudu **Divya Teja kuda vasthundi**, `dept_name` NULL tho.

```text
INNER JOIN:  match unnavi matrame          LEFT JOIN: left anni + match data
  ┌─────┬─────┐                              ┌─────┬─────┐
  │  A  │█████│  B                           │█████│█████│  B
  └─────┴─────┘                              └─────┴─────┘
```

**Use Cases:**
- "Anni students + department (unte)" → LEFT JOIN
- "**Department assign kaani** students evaru?" → LEFT JOIN + WHERE right side NULL:

```sql
SELECT s.name
FROM students AS s
LEFT JOIN departments AS d ON s.dept_id = d.dept_id
WHERE d.dept_id IS NULL;
```

Idi chala useful pattern — "**unmatched records kanukkovadam**" (orders leni customers, students leni courses...).


### 4. JOIN + WHERE + GROUP BY kalipi

**Department name wise student count & average marks:**

```sql
SELECT
  d.dept_name,
  COUNT(s.student_id)   AS students,
  ROUND(AVG(s.marks), 1) AS avg_marks
FROM departments AS d
LEFT JOIN students AS s ON s.dept_id = d.dept_id
GROUP BY d.dept_name
ORDER BY avg_marks DESC;
```

**Order:** FROM + JOIN (tables kalisayi) → GROUP BY → aggregates → ORDER BY.

**Customers + orders (e-commerce):**

```sql
SELECT
  c.full_name,
  c.city,
  o.order_id,
  o.amount,
  o.status
FROM customers AS c
INNER JOIN orders AS o ON o.customer_id = c.customer_id
ORDER BY c.full_name;
```


### 5. Common Mistakes (Day 10)

| Mistake | Em avuthundi | Fix |
|---|---|---|
| ON condition marchipovadam | Every row × every row (huge result) | `ON a.id = b.a_id` |
| Wrong columns match (`s.student_id = d.dept_id`) | Meaningless result | FK = PK match |
| Column ambiguous (`dept_id` rendu tables lo) | "Ambiguous column" error | `s.dept_id` alias tho |
| LEFT JOIN expect chesi INNER rayadam | Unmatched rows miss | Requirement chadivi choose |


### Day 10 Homework

1. Anni orders + customer name & city (INNER JOIN)
2. Anni customers + vaalla orders (orders leni customers kuda) — LEFT JOIN
3. Okka order kuda cheyani customers
4. Customer wise total order amount

**Solutions:**

```sql
-- 1
SELECT o.order_id, c.full_name, c.city, o.amount
FROM orders AS o
INNER JOIN customers AS c ON c.customer_id = o.customer_id;
```

```sql
-- 2 & 3
SELECT c.full_name, o.order_id, o.amount
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.customer_id
ORDER BY c.full_name;

SELECT c.full_name
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.customer_id
WHERE o.order_id IS NULL;
```

```sql
-- 4
SELECT c.full_name, COUNT(o.order_id) AS orders, COALESCE(SUM(o.amount), 0) AS total_amount
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.customer_id
GROUP BY c.full_name
ORDER BY total_amount DESC;
```


### Summary

| JOIN | Result |
|---|---|
| INNER JOIN | Rendu tables lo match unnavi matrame |
| LEFT JOIN | Left anni + right match (lekapothe NULL) |
| LEFT JOIN + IS NULL | Unmatched rows kanukkovadam |
| Aliases | `s`, `d` — short & clear |

> **Next Day (Day 11):** RIGHT JOIN & FULL OUTER JOIN!


## Day 11 — Advanced JOINs (RIGHT JOIN & FULL OUTER JOIN)

Ninna INNER & LEFT. Ivvala **RIGHT** & **FULL OUTER** — JOIN family complete!

Ee day `employees` & `departments` vadatham:
- **Kavya N** ki department ledu (dept_id NULL) — left side unmatched
- **CIVIL** department lo employees levu — right side unmatched


### 1. RIGHT JOIN (RIGHT OUTER JOIN)

**Right table lo anni rows** + left match unte data, lekapothe NULL. LEFT JOIN ki **mirror**.

```sql
SELECT
  e.name,
  d.dept_name
FROM employees AS e
RIGHT JOIN departments AS d
  ON e.dept_id = d.dept_id;
```

Result lo **CIVIL** vasthundi `name` NULL tho — employees leni department. Kavya raadu (aame left side, match ledu).

**Use Case:** "Anni departments chupinchu, employees leni departments kuda" (empty departments close cheyala decide cheyadaniki).

> **Tip:** RIGHT JOIN ni tables order maarchi LEFT JOIN ga rayochu — same result:
> `FROM departments d LEFT JOIN employees e ON ...`
> Industry lo chala mandi **LEFT JOIN matrame** vadatharu — readability kosam (main table eppudu left).

```sql
-- Same result, LEFT JOIN tho
SELECT e.name, d.dept_name
FROM departments AS d
LEFT JOIN employees AS e ON e.dept_id = d.dept_id;
```


### 2. FULL OUTER JOIN (FULL JOIN)

**Rendu tables lo anni rows** — match unte kalipi, lekapothe NULLs.

```sql
SELECT
  e.name,
  d.dept_name
FROM employees AS e
FULL OUTER JOIN departments AS d
  ON e.dept_id = d.dept_id;
```

Result lo **Kavya** (dept_name NULL) **& CIVIL** (name NULL) rendu untayi.

> **Note:** **MySQL lo FULL OUTER JOIN ledu!** PostgreSQL, SQL Server, SQLite (playground) lo undi. MySQL lo LEFT + RIGHT ni **UNION** tho simulate chestharu:

```sql
-- MySQL lo FULL JOIN simulation
SELECT e.name, d.dept_name
FROM employees AS e
LEFT JOIN departments AS d ON e.dept_id = d.dept_id
UNION
SELECT e.name, d.dept_name
FROM employees AS e
RIGHT JOIN departments AS d ON e.dept_id = d.dept_id;
```

**Ela pani chesthundi:**
1. LEFT JOIN → anni employees (Kavya with NULL)
2. RIGHT JOIN → anni departments (CIVIL with NULL)
3. UNION → rendu results kalipi, **duplicates teesesthundi** (matched rows rendu lo unnayi kabatti)


### 3. Quick Comparison — All JOINs

| JOIN Type | Left unmatched | Right unmatched | Matched | When to use |
|---|---|---|---|---|
| INNER JOIN | ❌ | ❌ | ✅ | Common data matrame |
| LEFT JOIN | ✅ (NULLs) | ❌ | ✅ | Main table anni + extra info |
| RIGHT JOIN | ❌ | ✅ (NULLs) | ✅ | Right table anni |
| FULL OUTER JOIN | ✅ | ✅ | ✅ | Rendu sides complete (data reconciliation) |

**Counts compare cheddam — difference spashtam ga kanipisthundi:**

```sql
SELECT 'INNER' AS join_type, COUNT(*) AS rows_returned
FROM employees e INNER JOIN departments d ON e.dept_id = d.dept_id
UNION ALL
SELECT 'LEFT', COUNT(*)
FROM employees e LEFT JOIN departments d ON e.dept_id = d.dept_id
UNION ALL
SELECT 'RIGHT', COUNT(*)
FROM employees e RIGHT JOIN departments d ON e.dept_id = d.dept_id
UNION ALL
SELECT 'FULL', COUNT(*)
FROM employees e FULL OUTER JOIN departments d ON e.dept_id = d.dept_id;
```

INNER 9 (Kavya ledu, CIVIL ledu), LEFT 10 (+Kavya), RIGHT 10 (+CIVIL), FULL 11 (rendu).


### 4. Real Use Case — Data Reconciliation

Finance team: "**Orders table & Payments table match avvuthunnaya?**" Payment leni orders, order leni payments — rendu kanukkovali:

```sql
SELECT
  o.order_id AS order_side,
  p.order_id AS payment_side,
  CASE
    WHEN p.order_id IS NULL THEN 'Order without payment'
    WHEN o.order_id IS NULL THEN 'Payment without order'
    ELSE 'Matched'
  END AS status
FROM orders AS o
FULL OUTER JOIN payments AS p ON p.order_id = o.order_id
ORDER BY status;
```


### 5. Common Mistakes (Day 11)

| Mistake | Fix |
|---|---|
| MySQL lo FULL OUTER JOIN rayadam | LEFT + UNION + RIGHT |
| UNION ALL vadithe matched rows duplicate | FULL simulation ki UNION |
| RIGHT JOIN confusion | Tables order maarchi LEFT JOIN rayandi |


### Day 11 Homework

1. `customers` & `orders` tho RIGHT JOIN rasi, LEFT JOIN result tho compare cheyandi
2. `products` & `categories` — products leni categories unnaya check cheyandi
3. `students` & `departments` FULL OUTER JOIN — unmatched rows enni?

**Solutions:**

```sql
-- 2: Categories with product count (0 aina chupinchu)
SELECT c.category_name, COUNT(p.product_id) AS products
FROM categories AS c
LEFT JOIN products AS p ON p.category_id = c.category_id
GROUP BY c.category_name;
```

```sql
-- 3
SELECT s.name, d.dept_name
FROM students AS s
FULL OUTER JOIN departments AS d ON s.dept_id = d.dept_id
WHERE s.student_id IS NULL OR d.dept_id IS NULL;
```


### Summary

| JOIN | Behavior |
|---|---|
| RIGHT JOIN | Right table anni (LEFT ki mirror) |
| FULL OUTER JOIN | Rendu tables anni |
| MySQL FULL | LEFT UNION RIGHT |
| Reconciliation | FULL JOIN + CASE status |

> **Next Day (Day 12):** Special JOINs — Self Join & Cross Join!


## Day 12 — Special JOINs (Self Join & Cross Join)

JOINs lo chivari rendu special types. Konni interview questions (manager kanna ekkuva salary!) ivi lekunda solve avvavu.


### 1. Self Join — Table tho tane JOIN

**Same table ni rendu copies ga** (different aliases) treat chesi join cheyadam.

**Enduku?** `employees` table lo `manager_id` undi — manager kuda **same table lo** employee. Employee name pakkana manager **name** kavali ante, same table ni malli join cheyali.

```text
employees AS e (employee copy)          employees AS m (manager copy)
emp_id | name        | manager_id        emp_id | name
3      | Rahul Varma | 2          ───►   2      | Padma Priya
2      | Padma Priya | 1          ───►   1      | Venkat Rao
1      | Venkat Rao  | NULL              (manager ledu — top boss)
```

```sql
SELECT
  e.name AS employee_name,
  m.name AS manager_name
FROM employees AS e
LEFT JOIN employees AS m
  ON e.manager_id = m.emp_id;
```

**Line by line:**
- `employees AS e` — "employee" copy
- `employees AS m` — "manager" copy (same table, different alias)
- `ON e.manager_id = m.emp_id` — employee yokka manager_id = manager yokka emp_id
- **LEFT JOIN enduku?** Venkat Rao ki manager ledu (CEO). INNER JOIN aithe Venkat result lo undadu.

**Classic interview question — manager kanna ekkuva salary:**

```sql
SELECT
  e.name   AS employee,
  e.salary AS employee_salary,
  m.name   AS manager,
  m.salary AS manager_salary
FROM employees AS e
JOIN employees AS m ON e.manager_id = m.emp_id
WHERE e.salary > m.salary;
```

**Same city lo pani chese colleagues (pairs):**

```sql
SELECT a.name AS person1, b.name AS person2, a.city
FROM employees AS a
JOIN employees AS b
  ON a.city = b.city
 AND a.emp_id < b.emp_id      -- (A,B) & (B,A) rendu raakunda, (A,A) raakunda
ORDER BY a.city;
```

`a.emp_id < b.emp_id` trick: lekapothe prathi pair **rendu sarlu** (A-B, B-A) mariyu prathi person **tanatho tane** (A-A) vasthadu.

**Real life self join examples:** Org chart, family tree (parent_id), product categories (parent category), flight routes (city → city), referral programs (referred_by).


### 2. Cross Join (Cartesian Product)

**Every row × every row** — ON condition ledu. Table A lo m rows, B lo n rows → result **m × n** rows.

```sql
SELECT
  c.color,
  s.size
FROM colors AS c
CROSS JOIN sizes AS s
ORDER BY c.color, s.size;
```

**Result:** 3 colors × 3 sizes = **9 combinations** (Red-S, Red-M, Red-L, Blue-S...).

**Real use cases:**
- T-shirt shop: prathi color + size combination ki SKU (product code) generate
- Report grid: anni months × anni products (sales leni combinations ki 0 chupinchadaniki)
- Test data generation

```sql
-- Prathi combination ki SKU code generate
SELECT
  CONCAT('TSHIRT-', UPPER(c.color), '-', s.size) AS sku
FROM colors AS c
CROSS JOIN sizes AS s;
```

> **Caution:** 10,000 rows × 10,000 rows = **10 crore rows!** Server hang avuthundi. Cross join ni chinna tables ke vadandi. JOIN lo ON marchipothe kuda accidental ga cross join avuthundi!


### 3. All JOINs — Final Summary Table

| JOIN | Rule | Common use |
|---|---|---|
| INNER | Match unnavi | Orders with customer details |
| LEFT | Left anni | All customers + orders (if any) |
| RIGHT | Right anni | All departments + employees |
| FULL OUTER | Rendu anni | Data reconciliation |
| SELF | Same table rendu aliases | Manager, hierarchy |
| CROSS | Anni combinations | Grids, SKUs |


### Day 12 Homework

1. Prathi employee ki manager & manager yokka manager (2 levels) chupinchandi
2. Direct reports (team members) enni unnaro prathi manager ki count
3. `colors` × `sizes` cross join lo 'Red' combinations matrame

**Solutions:**

```sql
-- 1: Rendu self joins
SELECT
  e.name  AS employee,
  m.name  AS manager,
  gm.name AS managers_manager
FROM employees AS e
LEFT JOIN employees AS m  ON e.manager_id = m.emp_id
LEFT JOIN employees AS gm ON m.manager_id = gm.emp_id;
```

```sql
-- 2
SELECT m.name AS manager, COUNT(e.emp_id) AS direct_reports
FROM employees AS m
JOIN employees AS e ON e.manager_id = m.emp_id
GROUP BY m.name
ORDER BY direct_reports DESC;
```

```sql
-- 3
SELECT c.color, s.size
FROM colors AS c CROSS JOIN sizes AS s
WHERE c.color = 'Red';
```


### Summary

| JOIN | Use Case |
|---|---|
| Self Join | Same table tho JOIN — hierarchies, comparisons |
| `a.id < b.id` | Duplicate pairs avoid |
| Cross Join | All combinations (m × n rows) — careful! |

> **Next Day (Day 13):** Built-in Functions — String & Numeric!


## Day 13 — Built-in Functions (String & Numeric Functions)

Database lo data eppudu **mana report ki kavalasina format lo undadu**: names CAPITALS lo, extra spaces, full name kavali kani first/last separate... **Built-in functions** tho SQL lone clean & format cheyochu.


### 1. String Functions (Text Handling)

| Function | Purpose | Example | Result |
|---|---|---|---|
| `UPPER(s)` | Capital letters | `UPPER('ravi')` | RAVI |
| `LOWER(s)` | Small letters | `LOWER('RAVI')` | ravi |
| `LENGTH(s)` | Characters count | `LENGTH('Ravi')` | 4 |
| `CONCAT(a, b, ...)` | Join strings | `CONCAT('Ravi', ' ', 'Kumar')` | Ravi Kumar |
| `SUBSTRING(s, start, len)` | Part of string | `SUBSTRING('Hyderabad', 1, 3)` | Hyd |
| `REPLACE(s, old, new)` | Text replace | `REPLACE('9876-543', '-', '')` | 9876543 |
| `TRIM(s)` | Start/end spaces remove | `TRIM('  Ravi  ')` | Ravi |
| `LEFT(s, n)` / `RIGHT(s, n)` | First / last n chars | `RIGHT('9876543210', 4)` | 3210 |

> **Note:** SQL lo string positions **1 nunchi** start (Python laaga 0 kaadu).

**Examples:**

```sql
SELECT
  name,
  UPPER(name)  AS upper_name,
  LOWER(name)  AS lower_name,
  LENGTH(name) AS name_length,
  CONCAT(name, ' - ', department) AS full_info
FROM students;
```

```sql
-- SUBSTRING: peru lo first 3 letters (short code)
SELECT name, SUBSTRING(name, 1, 3) AS short_name
FROM students;
```

**Real use — Username & masked phone generate:**

```sql
SELECT
  name,
  LOWER(REPLACE(name, ' ', '.'))             AS username,      -- "Ravi Kumar" → "ravi.kumar"
  CONCAT('******', RIGHT('9876543210', 4))  AS masked_phone   -- privacy!
FROM students
LIMIT 3;
```

**Functions lopala functions (nesting):** `LOWER(REPLACE(name, ' ', '.'))` — lopali nunchi bayataki execute: mundu REPLACE (space → dot), tarvatha LOWER.

**Email domain extract (email lo @ tarvatha part):**

```sql
SELECT
  name,
  email,
  SUBSTRING(email, INSTR(email, '@') + 1) AS domain
FROM employees
WHERE email IS NOT NULL;
```

`INSTR(email, '@')` → @ position. Daaniki +1 nunchi end varaku = domain.


### 2. Numeric Functions

| Function | Purpose | Example | Result |
|---|---|---|---|
| `ROUND(x, d)` | d decimals ki round | `ROUND(78.456, 2)` | 78.46 |
| `CEILING(x)` / `CEIL(x)` | Paiki round | `CEILING(4.1)` | 5 |
| `FLOOR(x)` | Kindaki round | `FLOOR(4.9)` | 4 |
| `ABS(x)` | Positive value | `ABS(-500)` | 500 |
| `MOD(a, b)` | Remainder | `MOD(10, 3)` | 1 |
| `POWER(a, b)` | a^b | `POWER(2, 10)` | 1024 |
| `SQRT(x)` | Square root | `SQRT(144)` | 12 |

```sql
SELECT
  ROUND(78.456, 2) AS round_2,
  ROUND(78.456)    AS round_0,
  CEILING(4.1)     AS ceil_val,
  FLOOR(4.9)       AS floor_val,
  ABS(-500)        AS abs_val,
  MOD(10, 3)       AS remainder,
  POWER(2, 10)     AS power_val;
```

**Real use cases:**

```sql
-- Salary calculations: 18% bonus, monthly → per day salary
SELECT
  name,
  salary,
  ROUND(salary * 0.18)   AS bonus,
  ROUND(salary / 30.0, 2) AS per_day,
  CEILING(salary / 10000.0) * 10000 AS rounded_up_to_10k
FROM employees;
```

```sql
-- MOD use: even / odd IDs (A/B testing groups laaga)
SELECT
  emp_id,
  name,
  CASE WHEN MOD(emp_id, 2) = 0 THEN 'Group A' ELSE 'Group B' END AS test_group
FROM employees;
```

> **Tip:** Delivery boxes: 23 items, box lo 5 pattu → `CEILING(23 / 5.0)` = 5 boxes kavali. FLOOR aithe 4 vasthundi — 3 items migilipothayi! Business logic ki correct function choose cheyandi.


### 3. Common Mistakes (Day 13)

| Mistake | Fix |
|---|---|
| `SUBSTRING(s, 0, 3)` (0 position) | SQL positions 1 nunchi |
| CONCAT lo NULL → MySQL lo motham NULL | `CONCAT(COALESCE(x, ''), ...)` or `CONCAT_WS` |
| `salary / 30` integer division (konni DBs) | `salary / 30.0` |
| Money ki FLOOR/CEIL random ga | Business rule ki taggattu ROUND |


### Day 13 Homework

1. `employees` lo: name UPPER, email LOWER, email username part (@ mundu)
2. Prathi product ki 10% discount price (rounded), price 1000 kanna ekkuva products ki matrame
3. `students` lo name length 10 kanna ekkuva unna students

**Solutions:**

```sql
-- 1
SELECT
  UPPER(name) AS name_caps,
  LOWER(email) AS email_lower,
  SUBSTRING(email, 1, INSTR(email, '@') - 1) AS username
FROM employees
WHERE email IS NOT NULL;
```

```sql
-- 2
SELECT product_name, price, ROUND(price * 0.9) AS discounted_price
FROM products
WHERE price > 1000;
```

```sql
-- 3
SELECT name, LENGTH(name) AS len
FROM students
WHERE LENGTH(name) > 10;
```


### Summary

| Category | Functions |
|---|---|
| String | UPPER, LOWER, LENGTH, CONCAT, SUBSTRING, REPLACE, TRIM, LEFT, RIGHT, INSTR |
| Numeric | ROUND, CEILING, FLOOR, ABS, MOD, POWER, SQRT |
| Nesting | Lopali function first run |

> **Next Day (Day 14):** Date, Time & Conditional Functions — CASE, COALESCE!


## Day 14 — Date, Time & Conditional Functions

Real projects lo **dates everywhere**: order date, join date, due date, expiry. "Last 30 days orders", "experience in years", "overdue bills" — anni date functions tho. Plus **CASE** — SQL lo IF-ELSE.


### 1. Date and Time Functions

| Function | Purpose | Example |
|---|---|---|
| `CURDATE()` | Today date | 2025-06-13 |
| `NOW()` | Current date + time | 2025-06-13 14:30:00 |
| `DATE_ADD(d, INTERVAL n unit)` | Date ki add | `DATE_ADD('2025-01-31', INTERVAL 1 MONTH)` |
| `DATE_SUB(d, INTERVAL n unit)` | Date nunchi teeseyi | `DATE_SUB(CURDATE(), INTERVAL 7 DAY)` |
| `DATEDIFF(d1, d2)` | d1 − d2 in days | `DATEDIFF('2025-12-31', '2025-12-25')` → 6 |
| `YEAR(d)`, `MONTH(d)`, `DAY(d)` | Parts | `YEAR('2025-06-13')` → 2025 |
| `DAYNAME(d)`, `MONTHNAME(d)` | Day / month names | Friday, June |
| `DATE_FORMAT(d, fmt)` | Custom format | `DATE_FORMAT(d, '%d-%m-%Y')` → 13-06-2025 |

Units: `DAY`, `WEEK`, `MONTH`, `YEAR`, `HOUR`, `MINUTE`.

```sql
SELECT
  NOW()                                AS current_datetime,
  CURDATE()                            AS today,
  DATE_ADD(CURDATE(), INTERVAL 7 DAY)  AS after_one_week,
  DATE_SUB(CURDATE(), INTERVAL 1 MONTH) AS one_month_ago,
  DATEDIFF('2025-12-31', '2025-06-13') AS days_between;
```

**Date parts & formats:**

```sql
SELECT
  name,
  join_date,
  YEAR(join_date)      AS join_year,
  MONTHNAME(join_date) AS join_month,
  DAYNAME(join_date)   AS join_day,
  DATE_FORMAT(join_date, '%d-%m-%Y') AS indian_format
FROM employees;
```

| Format code | Meaning | Example |
|---|---|---|
| `%Y` | 4-digit year | 2025 |
| `%m` | Month number (01–12) | 06 |
| `%d` | Day (01–31) | 13 |
| `%M` | Month name | June |
| `%W` | Weekday name | Friday |


### 2. Real Date Queries

**Experience in days & years:**

```sql
SELECT
  name,
  join_date,
  DATEDIFF('2025-06-30', join_date)               AS days_worked,
  FLOOR(DATEDIFF('2025-06-30', join_date) / 365.0) AS years_worked
FROM employees
ORDER BY join_date;
```

> **Tip:** Practice lo `CURDATE()` badulu fixed date ('2025-06-30') vadam — results repu kuda same untayi. Real reports lo `CURDATE()` vadandi.

**Date range filters:**

```sql
-- 2024 lo join ayina employees
SELECT name, join_date
FROM employees
WHERE join_date >= '2024-01-01' AND join_date < '2025-01-01';
```

```sql
-- 2025-03-01 nunchi last 90 days lo vachina orders
SELECT order_id, order_date, amount
FROM orders
WHERE order_date >= DATE_SUB('2025-03-01', INTERVAL 90 DAY);
```

**Month wise grouping:**

```sql
SELECT
  DATE_FORMAT(order_date, '%Y-%m') AS month,
  COUNT(*)    AS orders,
  SUM(amount) AS revenue
FROM orders
GROUP BY DATE_FORMAT(order_date, '%Y-%m')
ORDER BY month;
```


### 3. CASE — SQL lo IF-ELSE

```sql
CASE
  WHEN condition1 THEN result1
  WHEN condition2 THEN result2
  ELSE default_result
END
```

**Ela pani chesthundi:** Top nunchi check — **first TRUE condition** result isthundi, migathavi check cheyadu. Edi TRUE kaakapothe ELSE (ELSE lekapothe NULL).

```sql
SELECT
  name,
  salary,
  CASE
    WHEN salary >= 100000 THEN 'High'
    WHEN salary >= 50000  THEN 'Medium'
    ELSE 'Low'
  END AS salary_category
FROM employees
ORDER BY salary DESC;
```

Swathi (110000) → first condition TRUE → 'High' (second condition check cheyadu). Order important: chinna condition (>= 50000) mundu pedithe andaru 'Medium' aipotharu!

**Grades (students):**

```sql
SELECT
  name,
  marks,
  CASE
    WHEN marks IS NULL THEN 'Absent'
    WHEN marks >= 90 THEN 'A+'
    WHEN marks >= 75 THEN 'A'
    WHEN marks >= 60 THEN 'B'
    ELSE 'C'
  END AS grade
FROM students
ORDER BY marks DESC;
```

**CASE tho counting (pivot preview):**

```sql
SELECT
  SUM(CASE WHEN salary >= 100000 THEN 1 ELSE 0 END) AS high_count,
  SUM(CASE WHEN salary >= 50000 AND salary < 100000 THEN 1 ELSE 0 END) AS medium_count,
  SUM(CASE WHEN salary < 50000 THEN 1 ELSE 0 END) AS low_count
FROM employees;
```


### 4. NULL Handling Functions

**COALESCE(a, b, c...)** — first non-NULL value:

```sql
SELECT
  name,
  COALESCE(email, 'No Email Provided') AS contact_email
FROM students;
```

**IFNULL(a, b)** — MySQL shortcut (2 values only): `IFNULL(email, 'N/A')`

**NULLIF(a, b)** — a = b aithe NULL. Divide by zero avoid:

```sql
SELECT
  10 / NULLIF(0, 0)  AS safe_division,     -- NULL (error raadu)
  NULLIF('', '')     AS empty_to_null;
```

**IF(condition, true_value, false_value)** — MySQL short IF:

```sql
SELECT name, IF(salary > 60000, 'Above 60K', '60K or less') AS band
FROM employees;
```


### 5. Combined Example — Date + CASE

```sql
SELECT
  name,
  join_date,
  CASE
    WHEN DATEDIFF('2025-06-30', join_date) > 5 * 365 THEN 'Senior (5+ yrs)'
    WHEN DATEDIFF('2025-06-30', join_date) > 365     THEN 'Experienced'
    ELSE 'Fresher'
  END AS experience_level
FROM employees
ORDER BY join_date;
```


### 6. Common Mistakes (Day 14)

| Mistake | Fix |
|---|---|
| Dates text lo '13-06-2025' format | Store `DATE` type, 'YYYY-MM-DD' |
| `WHERE YEAR(join_date) = 2024` (slow on big tables) | Range: `>= '2024-01-01' AND < '2025-01-01'` |
| CASE conditions wrong order | Strict / pedda conditions first |
| CASE lo END marchipovadam | `CASE ... END` |
| DATEDIFF arguments reverse | `DATEDIFF(later, earlier)` positive |


### Day 14 Homework

1. 2024 lo join ayina employees
2. Prathi employee experience in years (2025-06-30 reference)
3. Salary based CASE category (4 levels)
4. Email leni employees ki 'Update Email' message (COALESCE)
5. Prathi month lo enni employees join ayyaro (anni years kalipi)

**Solutions:**

```sql
-- 1 & 2
SELECT
  name,
  join_date,
  FLOOR(DATEDIFF('2025-06-30', join_date) / 365.0) AS years
FROM employees
WHERE join_date >= '2024-01-01' AND join_date < '2025-01-01';
```

```sql
-- 3 & 4
SELECT
  name,
  CASE
    WHEN salary >= 120000 THEN 'Leadership'
    WHEN salary >= 80000  THEN 'Senior'
    WHEN salary >= 40000  THEN 'Mid'
    ELSE 'Junior'
  END AS level,
  COALESCE(email, 'Update Email') AS email
FROM employees;
```

```sql
-- 5
SELECT MONTHNAME(join_date) AS month, COUNT(*) AS joined
FROM employees
GROUP BY MONTH(join_date), MONTHNAME(join_date)
ORDER BY MONTH(join_date);
```


### Summary

| Category | Functions |
|---|---|
| Current | NOW(), CURDATE() |
| Math | DATE_ADD, DATE_SUB, DATEDIFF |
| Parts / format | YEAR, MONTH, DAYNAME, DATE_FORMAT |
| Conditional | CASE (first TRUE wins), IF |
| NULL handling | COALESCE, IFNULL, NULLIF |

> **Next Day (Day 15):** Subqueries — query lopala query! Phase 3 start!



# PHASE 3 — Advanced Querying


## Day 15 — Introduction to Subqueries

Phase 3 start! Konni questions ki **rendu steps** kavali. Example: "**Average kanna ekkuva** salary unna employees evaru?"
- Step 1: Average entha? (oka query)
- Step 2: Aa average kanna ekkuva unnavallu (inko query)

Rendu queries ni **okati lo** rayadame **Subquery** — query lopala query.


### 1. Subquery ela pani chesthundi

```sql
SELECT name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);
```

**Execution:**
1. **Inner query** (brackets lopala) mundu run: `SELECT AVG(salary) FROM employees` → **73300**
2. Result outer query lo replace: `WHERE salary > 73300`
3. **Outer query** run → Venkat, Swathi, Deepika, Padma

**Analogy:** Teacher: "Class average kanna ekkuva marks vachina vallu nilabadandi." Mundu average calculate (inner), tarvatha prathi student compare (outer).

**Rules:**
- Subquery eppudu **brackets ( )** lo
- Inner query **independent** ga run avvali (separate ga run chesi test cheyochu!)

> **Debug Tip:** Subquery confuse chesthe, **inner query ni separate ga select chesi Run** cheyandi. Result chusi, outer query lo pettandi.

```sql
-- Inner query separate ga test:
SELECT AVG(salary) FROM employees;
```


### 2. Types of Subqueries

**A. Scalar Subquery — Single Value Return:**

```sql
-- Highest salary unna employee details
SELECT name, department, salary
FROM employees
WHERE salary = (
  SELECT MAX(salary)
  FROM employees
);
```

Inner → 150000 (oka value) → `WHERE salary = 150000` → Venkat Rao.

**Enduku subquery kavali?** `SELECT name, MAX(salary) FROM employees` rasthe name **random row** nunchi vasthundi (Day 8 mistake!). Subquery correct way.

**Scalar subquery SELECT lo kuda:**

```sql
SELECT
  name,
  salary,
  (SELECT AVG(salary) FROM employees) AS company_avg,
  salary - (SELECT AVG(salary) FROM employees) AS diff_from_avg
FROM employees
ORDER BY diff_from_avg DESC;
```

**B. Multi-row Subquery — IN tho list:**

```sql
-- Hyderabad lo unna customers chesina orders
SELECT order_id, amount, status
FROM orders
WHERE customer_id IN (
  SELECT customer_id FROM customers WHERE city = 'Hyderabad'
);
```

Inner → list (1, 4) → `WHERE customer_id IN (1, 4)`.

```sql
-- Okka order kuda cheyani customers (NOT IN)
SELECT full_name
FROM customers
WHERE customer_id NOT IN (SELECT customer_id FROM orders);
```

> **Warning:** Single value expect chese chota (`=`, `>`) subquery **multiple rows** isthe error: "Subquery returns more than 1 row". Multiple values ki `IN` vadandi.

**C. Subquery in FROM Clause (Derived Table / Inline View):**

Subquery result ni **temporary table** laaga vadadam:

```sql
SELECT department, total_students
FROM (
  SELECT department, COUNT(*) AS total_students
  FROM students
  GROUP BY department
) AS dept_summary
WHERE total_students >= 2;
```

**Steps:**
1. Inner: department wise count table create (5 rows)
2. Daaniki `dept_summary` ani peru (alias **compulsory**)
3. Outer: aa temporary table nunchi 2+ students unnavi matrame


### 3. Subquery vs JOIN

Same question tarachuga rendu vidhaluga rayochu:

```sql
-- Subquery
SELECT name FROM students
WHERE dept_id IN (SELECT dept_id FROM departments WHERE dept_name = 'CSE');

-- JOIN
SELECT s.name FROM students s
JOIN departments d ON s.dept_id = d.dept_id
WHERE d.dept_name = 'CSE';
```

| Use | Eppudu |
|---|---|
| Subquery | Filter/compare ki matrame (other table columns output lo avasaram ledu) |
| JOIN | Rendu tables columns output lo kavali |


### 4. Common Mistakes (Day 15)

| Mistake | Fix |
|---|---|
| `=` tho multi-row subquery | `IN` vadandi |
| FROM subquery ki alias ivvakapovadam | `) AS t` compulsory |
| NOT IN subquery lo NULL undi → 0 rows | `WHERE col IS NOT NULL` add or NOT EXISTS |
| Inner query test cheyakunda pedda query | Inner separate ga run |


### Day 15 Homework

1. Company average salary kanna ekkuva salary unna employees list
2. Lowest salary employee name
3. Average marks kanna takkuva marks unna students
4. 'Delivered' orders unna customers names (IN subquery)

**Solutions:**

```sql
-- 2
SELECT name, salary FROM employees
WHERE salary = (SELECT MIN(salary) FROM employees);
```

```sql
-- 3
SELECT name, marks FROM students
WHERE marks < (SELECT AVG(marks) FROM students);
```

```sql
-- 4
SELECT full_name FROM customers
WHERE customer_id IN (SELECT customer_id FROM orders WHERE status = 'Delivered');
```


### Summary

| Subquery Type | Returns | Used with |
|---|---|---|
| Scalar | Single value | `=`, `>`, SELECT list |
| Multi-row | Oka column, many rows | `IN`, `NOT IN` |
| Table (FROM) | Temporary table | FROM + alias |

> **Next Day (Day 16):** Advanced Subqueries — Nested & Correlated!


## Day 16 — Advanced Subqueries

Ninna simple subqueries — inner query **okasari** run. Ivvala **Correlated subqueries** — inner query **prathi row ki** run avuthundi. Interviews lo favourite topic!


### 1. Nested Subqueries (Multiple levels)

Subquery lopala inko subquery:

```sql
-- Highest salary unna department lo pani chese andaru
SELECT name, department, salary
FROM employees
WHERE department = (
  SELECT department
  FROM employees
  WHERE salary = (SELECT MAX(salary) FROM employees)
);
```

**Lopali nunchi bayataki execute:**
1. Innermost: `MAX(salary)` → 150000
2. Middle: 150000 salary unna department → 'CSE'
3. Outer: CSE lo andaru → Venkat, Padma, Rahul

**2nd Highest Salary (classic interview question):**

```sql
SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);
```

Logic: "Highest kanna takkuva unna vaatilo highest" = second highest → 110000.


### 2. Correlated Subqueries (Most Important & Tricky)

**Normal subquery:** inner query independent — okasari run.
**Correlated subquery:** inner query **outer row value** vadukuntundi — **prathi outer row ki malli run**.

**Question:** Tama **own department** average kanna ekkuva salary unna employees.

```sql
SELECT
  e1.name,
  e1.salary,
  e1.department
FROM employees AS e1
WHERE e1.salary > (
  SELECT AVG(e2.salary)
  FROM employees AS e2
  WHERE e2.department = e1.department     -- 🔗 Correlation: outer row department
);
```

**Row by row ela run avuthundo:**

| Outer row (e1) | Inner query calculates | Compare | Result |
|---|---|---|---|
| Venkat, CSE, 150000 | CSE avg = 101667 | 150000 > 101667 | ✅ |
| Padma, CSE, 95000 | CSE avg = 101667 | 95000 > 101667 | ❌ |
| Rahul, CSE, 60000 | CSE avg = 101667 | ❌ | ❌ |
| Swathi, ECE, 110000 | ECE avg = 82500 | ✅ | ✅ |
| ... | ... | ... | ... |

`e2.department = e1.department` — ide **correlation**. Inner query ki "**ee row department** average ivvu" ani chepthundi.

> **Gurthupettukondi:** Inner query lo outer table alias (`e1`) kanipisthe → correlated. Inner query ni separate ga run cheyalemu (e1 teliyadu).

**Department wise highest paid employee (correlated):**

```sql
SELECT e1.name, e1.department, e1.salary
FROM employees AS e1
WHERE e1.salary = (
  SELECT MAX(e2.salary)
  FROM employees AS e2
  WHERE e2.department = e1.department
)
ORDER BY e1.department;
```


### 3. EXISTS — "Kanisam okati unda?"

`EXISTS (subquery)` → subquery **oka row aina** isthe TRUE. Values kaadu, **existence** check.

```sql
-- Kanisam oka order chesina customers
SELECT c.full_name
FROM customers AS c
WHERE EXISTS (
  SELECT 1 FROM orders AS o
  WHERE o.customer_id = c.customer_id
);
```

```sql
-- Okka order kuda cheyani customers
SELECT c.full_name
FROM customers AS c
WHERE NOT EXISTS (
  SELECT 1 FROM orders AS o
  WHERE o.customer_id = c.customer_id
);
```

`SELECT 1` enduku? EXISTS ki column values avasaram ledu — row unda leda matrame. First match dorakagane aagipothundi → **fast**.


### 4. Table Subqueries (Subquery in FROM)

```sql
SELECT
  department,
  total_emp,
  ROUND(avg_salary) AS avg_salary
FROM (
  SELECT
    department,
    COUNT(*)    AS total_emp,
    AVG(salary) AS avg_salary
  FROM employees
  GROUP BY department
) AS dept_summary
WHERE avg_salary > 50000
ORDER BY avg_salary DESC;
```

Ide `HAVING AVG(salary) > 50000` tho kuda cheyochu — kani FROM subquery tho **multiple steps** chain cheyochu (Day 18 CTEs ki foundation).


### 5. Performance Note

Correlated subquery **10 rows ki fast**, kani 10 lakh rows ki **10 lakh sarlu** inner query! Alternatives:
- JOIN with derived table (aggregate once):

```sql
SELECT e.name, e.department, e.salary, d.avg_salary
FROM employees AS e
JOIN (
  SELECT department, AVG(salary) AS avg_salary
  FROM employees
  GROUP BY department
) AS d ON d.department = e.department
WHERE e.salary > d.avg_salary;
```

- Window functions (Day 19) — inka clean


### 6. Common Mistakes (Day 16)

| Mistake | Fix |
|---|---|
| Correlation condition marchipovadam | Inner query lo `= outer.column` |
| Same alias inner & outer (`e` & `e`) | Different aliases: e1, e2 |
| Big tables meeda correlated in SELECT | JOIN / window function |


### Day 16 Homework

1. Department wise highest salary employee (correlated) — Kavya (NULL department) enduku raaledu explain cheyandi
2. 3rd highest salary (nested subqueries)
3. Tama department average marks kanna ekkuva marks unna students

**Solutions:**

```sql
-- 2: 3rd highest
SELECT MAX(salary) AS third_highest
FROM employees
WHERE salary < (
  SELECT MAX(salary) FROM employees
  WHERE salary < (SELECT MAX(salary) FROM employees)
);
```

```sql
-- 3
SELECT s1.name, s1.department, s1.marks
FROM students AS s1
WHERE s1.marks > (
  SELECT AVG(s2.marks) FROM students AS s2
  WHERE s2.department = s1.department
);
```

**Q1 answer:** Kavya department NULL. `e2.department = NULL` eppudu TRUE kaadu → inner query NULL isthundi → `salary = NULL` FALSE. NULL comparisons gurthunnaya?


### Summary

| Type | Behavior |
|---|---|
| Nested | Subquery lo subquery — lopali nunchi execute |
| Correlated | Inner query outer row ki depend — prathi row ki run |
| EXISTS | Row unda leda — fast existence check |
| Performance | Big data ki JOIN / window functions better |

> **Next Day (Day 17):** Database Views — saved queries!


## Day 17 — Database Views

Mee manager prathi roju oka complex report adugutharu — 15 lines JOIN query. Prathi sari copy-paste? **View** create chesthe, `SELECT * FROM report_view` chalu!


### 1. View ante Emi?

- View = **saved SELECT query** ki peru — **virtual table**
- Table laaga SELECT cheyochu, kani **data store cheyadu** — prathi sari underlying query run avuthundi
- Original table data maarithe, view result **automatic ga** update

**Analogy:** View = **window (kitiki)** — room (table) lo unnavi chupisthundi, kani window lo vasthuvulu undavu. Room lo furniture maaristhe window lo kuda maaruthundi.

**Advantages:**

| Benefit | Example |
|---|---|
| Simplicity | 15-line JOIN → `SELECT * FROM v` |
| Security | Salary column lekunda view — HR kaani vallaki ade ivvochu |
| Consistency | "Active customer" definition okka chota — andaru same logic |
| Reusability | Many reports same view vadochu |


### 2. Creating Views

```sql
CREATE VIEW student_details AS
SELECT
  s.student_id,
  s.name,
  s.age,
  s.marks,
  d.dept_name
FROM students AS s
LEFT JOIN departments AS d ON s.dept_id = d.dept_id;
```

**View use cheyadam — table laaga:**

```sql
SELECT * FROM student_details;
```

```sql
SELECT name, dept_name, marks
FROM student_details
WHERE age > 20
ORDER BY marks DESC;
```

**Behind the scenes:** Database `student_details` ni chusi, saved query ni run chesi, mee WHERE apply chesthundi.

**Live update proof:**

```sql
UPDATE students SET marks = 99 WHERE student_id = 1;

SELECT name, marks FROM student_details WHERE student_id = 1;   -- 99 vasthundi
```

View ni malli create cheyaledu — underlying table maarindi, view automatic ga kotha data chupinchindi.


### 3. Security View Example

```sql
-- HR kaani teams ki: salary lekunda employee directory
CREATE VIEW employee_directory AS
SELECT
  e.name,
  COALESCE(e.department, 'Unassigned') AS department,
  e.city,
  e.email
FROM employees AS e;

SELECT * FROM employee_directory;
```

Ee view ki matrame permission isthe (Day 25), salary evariki kanipinchadu.


### 4. Modifying & Dropping Views

```sql
-- Modify: exam raasina students matrame
CREATE OR REPLACE VIEW student_details AS
SELECT s.student_id, s.name, s.marks, d.dept_name
FROM students AS s
LEFT JOIN departments AS d ON s.dept_id = d.dept_id
WHERE s.marks IS NOT NULL;

SELECT * FROM student_details;
```

```sql
-- Drop
DROP VIEW IF EXISTS student_details;
```

**View vs Table:**

| | Table | View |
|---|---|---|
| Data store | ✅ Physically | ❌ Query matrame |
| Speed | Direct | Prathi sari query run |
| Always fresh data | ✅ | ✅ |
| INSERT/UPDATE | ✅ | Simple views ki matrame (single table, no GROUP BY) |


### 5. Common Mistakes (Day 17)

| Mistake | Fix |
|---|---|
| View lo data store avuthundi anukovadam | Virtual — prathi sari run |
| Views meeda views meeda views | Slow & debugging kashtam — max 1-2 levels |
| View lo `SELECT *` | Table ki column add aithe confusion — columns explicit |


### Day 17 Homework

1. `customer_orders_summary` view: customer name, total orders, total amount
2. `expensive_products` view: price 5000 kanna ekkuva products
3. View vs Table difference 3 points

**Solutions:**

```sql
CREATE VIEW customer_orders_summary AS
SELECT
  c.full_name,
  COUNT(o.order_id)          AS total_orders,
  COALESCE(SUM(o.amount), 0) AS total_amount
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.customer_id
GROUP BY c.full_name;

SELECT * FROM customer_orders_summary ORDER BY total_amount DESC;
```

```sql
CREATE VIEW expensive_products AS
SELECT product_name, price FROM products WHERE price > 5000;

SELECT * FROM expensive_products;
```


### Summary

| Command | Purpose |
|---|---|
| CREATE VIEW | Saved query (virtual table) |
| CREATE OR REPLACE VIEW | Modify |
| DROP VIEW | Delete (data safe — tables untayi) |
| Benefits | Simplicity, security, consistency |

> **Next Day (Day 18):** Common Table Expressions (CTEs)!


## Day 18 — Common Table Expressions (CTEs)

Subqueries nested ayithe chadavadam kashtam — brackets lopala brackets. **CTE** = query ni **steps ga, top to bottom** rayadam. Modern SQL lo most popular style!


### 1. CTE ante Emi?

- `WITH name AS (query)` — query result ki **temporary peru**
- Aa peru ni main query lo **table laaga** vadochu
- Ee **okka query** varake untundi (view laaga save avvadu)

**Analogy:** Cooking recipe — "Step 1: onions cut. Step 2: fry. Step 3: masala add." CTEs = steps. Nested subqueries = annitini okesari cheppadam — confusing!


### 2. Syntax

```sql
WITH cte_name AS (
  SELECT columns
  FROM table
  WHERE condition
)
SELECT * FROM cte_name;
```

**Simple example:**

```sql
WITH cse_students AS (
  SELECT name, marks
  FROM students
  WHERE department = 'CSE'
)
SELECT * FROM cse_students
ORDER BY marks DESC;
```

**Real Example — department average kanna ekkuva salary (Day 16 problem, CTE tho):**

```sql
WITH dept_avg AS (
  SELECT
    department,
    AVG(salary) AS avg_salary,
    COUNT(*)    AS emp_count
  FROM employees
  GROUP BY department
)
SELECT
  e.name,
  e.department,
  e.salary,
  ROUND(d.avg_salary) AS dept_avg
FROM employees AS e
JOIN dept_avg AS d ON e.department = d.department
WHERE e.salary > d.avg_salary;
```

**Read top to bottom:**
1. `dept_avg` = department wise average (step 1)
2. Main query: employees ni dept_avg tho join (step 2)
3. Filter: average kanna ekkuva (step 3)

Correlated subquery kanna **chadavadaniki easy**, mariyu average **okasari matrame** calculate avuthundi.


### 3. Multiple CTEs in One Query

```sql
WITH
  dept_summary AS (                       -- step 1
    SELECT department, AVG(salary) AS avg_salary
    FROM employees
    GROUP BY department
  ),
  high_earners AS (                       -- step 2
    SELECT *
    FROM employees
    WHERE salary > 60000
  )
SELECT                                    -- step 3
  h.name,
  h.department,
  h.salary,
  ROUND(d.avg_salary) AS dept_avg
FROM high_earners AS h
JOIN dept_summary AS d ON h.department = d.department;
```

**Rules:**
- `WITH` **okkasari** matrame, CTEs madhya **comma**
- Tarvatha CTE mundu CTE ni vadochu (chain)

**Chained CTEs example:**

```sql
WITH
  order_totals AS (
    SELECT customer_id, SUM(amount) AS total
    FROM orders
    GROUP BY customer_id
  ),
  vip AS (
    SELECT customer_id, total
    FROM order_totals               -- previous CTE vadindi!
    WHERE total > 10000
  )
SELECT c.full_name, c.city, v.total
FROM vip AS v
JOIN customers AS c ON c.customer_id = v.customer_id;
```


### 4. CTE vs Subquery vs View

| Feature | Subquery | CTE | View |
|---|---|---|---|
| Readability | Nested aithe low | High (top-to-bottom) | High |
| Same query lo reuse | Repeat rayali | ✅ Peru tho malli vadochu | ✅ |
| Lifetime | Okka query | Okka query | Permanent (DB lo save) |
| Recursive queries | ❌ | ✅ (WITH RECURSIVE) | ❌ |
| Best for | Chinna filters | Multi-step analysis | Shared, reused logic |

> **Debug Tip:** CTE query lo problem unte, final SELECT ni `SELECT * FROM cte_name` ga maarchi prathi step check cheyandi.


### 5. Common Mistakes (Day 18)

| Mistake | Fix |
|---|---|
| Prathi CTE ki `WITH` rayadam | `WITH a AS (...), b AS (...)` |
| CTE tarvatha main SELECT marchipovadam | CTE alone query kaadu |
| Last CTE tarvatha comma | Last CTE tarvatha comma vaddu |


### Day 18 Homework

1. `sales` table meeda: `monthly_sales_cte` (month-wise total) & highest month
2. `top_products` CTE — total sales batti top 2 products
3. Two CTEs: customers wise total + city wise average of those totals

**Solutions:**

```sql
-- 1
WITH monthly AS (
  SELECT DATE_FORMAT(sale_date, '%Y-%m') AS month, SUM(amount) AS total
  FROM sales
  GROUP BY DATE_FORMAT(sale_date, '%Y-%m')
)
SELECT * FROM monthly
ORDER BY total DESC
LIMIT 1;
```

```sql
-- 3
WITH customer_totals AS (
  SELECT c.customer_id, c.city, SUM(o.amount) AS total
  FROM customers AS c
  JOIN orders AS o ON o.customer_id = c.customer_id
  GROUP BY c.customer_id, c.city
),
city_avg AS (
  SELECT city, ROUND(AVG(total)) AS avg_customer_total
  FROM customer_totals
  GROUP BY city
)
SELECT * FROM city_avg ORDER BY avg_customer_total DESC;
```


### Summary

| Concept | Details |
|---|---|
| CTE | `WITH name AS (...)` — temporary named result |
| Multiple CTEs | Comma separated, chain cheyochu |
| Vs subquery | Readable, reusable in same query |
| Debugging | Prathi CTE separate ga SELECT |

> **Next Day (Day 19):** Window Functions Part 1 — interviews lo most asked!


## Day 19 — Window Functions: Part 1 (ROW_NUMBER, RANK, DENSE_RANK)

**Window Functions** — SQL lo most powerful features lo okati. Data Analyst interviews lo **pakka** adugutharu.


### 1. Window Function Concept

**Problem:** Prathi employee row tho paatu, **aa department average** kuda kavali.
- `GROUP BY` → rows collapse (department ki okka row) — names pothayi ❌
- **Window function** → rows **alage untayi** + group calculation pakkana ✅

```sql
SELECT
  name,
  department,
  salary,
  ROUND(AVG(salary) OVER (PARTITION BY department)) AS dept_avg
FROM employees
WHERE department IS NOT NULL;
```

**Analogy:** Class photo lo prathi student undi (rows alage) — prathi student pakkana "mee section average: 78" ani sticker (window calculation).

**Basic Syntax:**

```text
FUNCTION() OVER (
  PARTITION BY column    -- groups (GROUP BY laaga, kani collapse cheyadu)
  ORDER BY column        -- group lopala order (ranking ki)
)
```

| Part | Meaning |
|---|---|
| `OVER ()` | "Idi window function" — empty aithe motham table oka window |
| `PARTITION BY` | Window ni groups ga divide (optional) |
| `ORDER BY` | Window lopala rows order (ranking ki compulsory) |


### 2. ROW_NUMBER() — Serial Numbers

Prathi row ki **1, 2, 3...** unique number.

```sql
SELECT
  name,
  salary,
  ROW_NUMBER() OVER (ORDER BY salary DESC) AS overall_rank
FROM employees;
```

**PARTITION BY tho — prathi department lo separate numbering:**

```sql
SELECT
  name,
  department,
  salary,
  ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rank_in_dept
FROM employees
WHERE department IS NOT NULL
ORDER BY department, rank_in_dept;
```

Prathi department lo **1 nunchi restart** — CSE lo Venkat 1, Padma 2, Rahul 3; ECE lo Swathi 1...


### 3. RANK() & DENSE_RANK() — Ties Handling

Same value (tie) unte em cheyali? `students` ages lo ties unnayi (20 three times, 21 twice):

```sql
SELECT
  name,
  age,
  ROW_NUMBER() OVER (ORDER BY age DESC) AS row_num,
  RANK()       OVER (ORDER BY age DESC) AS rnk,
  DENSE_RANK() OVER (ORDER BY age DESC) AS dense_rnk
FROM students;
```

Result chudandi:

| age | ROW_NUMBER | RANK | DENSE_RANK |
|---|---|---|---|
| 23 | 1 | 1 | 1 |
| 22 | 2 | 2 | 2 |
| 21 | 3 | 3 | 3 |
| 21 | 4 | 3 | 3 |
| 20 | 5 | **5** | **4** |
| 20 | 6 | 5 | 4 |

| Function | Ties ki | Next number |
|---|---|---|
| `ROW_NUMBER()` | Different numbers (tie lo order random) | Continue |
| `RANK()` | **Same rank** | **Gap** (3, 3, then 5) |
| `DENSE_RANK()` | **Same rank** | **No gap** (3, 3, then 4) |

**Sports analogy:** Race lo iddaru 2nd place lo tie — RANK: next person **4th** (Olympics style). DENSE_RANK: next person **3rd**.

**Eppudu edi?**
- Exactly N rows / unique numbering → `ROW_NUMBER`
- Competition ranks → `RANK`
- "Nth highest **distinct** value" → `DENSE_RANK`


### 4. Top-N per Group — Most Asked Question!

**"Prathi department lo top 2 salaries."** Window functions WHERE lo direct ga vadalemu — CTE lo rank chesi, bayata filter:

```sql
WITH ranked AS (
  SELECT
    name,
    department,
    salary,
    DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS rnk
  FROM employees
  WHERE department IS NOT NULL
)
SELECT department, name, salary
FROM ranked
WHERE rnk <= 2
ORDER BY department, rnk;
```

**Enduku WHERE lo direct ga vadalemu?** Execution order: WHERE (step 2) → window functions (SELECT step lo). WHERE run ayyetappatiki rank inka calculate avvaledu!


### 5. Common Mistakes (Day 19)

| Mistake | Fix |
|---|---|
| `WHERE ROW_NUMBER() OVER(...) = 1` | CTE / subquery lo calculate, bayata filter |
| Ranking ki ORDER BY marchipovadam | `OVER (ORDER BY col)` |
| ROW_NUMBER ties lo stable order expect | Tie-breaker: `ORDER BY salary DESC, emp_id` |
| PARTITION BY vs GROUP BY confusion | PARTITION rows ni collapse cheyadu |


### Day 19 Homework

1. `employees` department wise salary rank (RANK & DENSE_RANK)
2. Company overall salary ranking
3. Prathi department lo **lowest** paid employee (ROW_NUMBER)
4. `students` lo marks batti top 3

**Solutions:**

```sql
-- 3
WITH r AS (
  SELECT name, department, salary,
         ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary ASC) AS rn
  FROM employees
  WHERE department IS NOT NULL
)
SELECT department, name, salary FROM r WHERE rn = 1;
```

```sql
-- 4
WITH r AS (
  SELECT name, marks, DENSE_RANK() OVER (ORDER BY marks DESC) AS rnk
  FROM students
  WHERE marks IS NOT NULL
)
SELECT * FROM r WHERE rnk <= 3;
```


### Summary

| Function | Behavior |
|---|---|
| OVER() | Window function — rows collapse avvavu |
| PARTITION BY | Groups (numbering restart) |
| ROW_NUMBER() | Unique 1, 2, 3 |
| RANK() | Ties same, gaps (1,2,2,4) |
| DENSE_RANK() | Ties same, no gaps (1,2,2,3) |
| Top-N per group | CTE + rank + WHERE rnk <= N |

> **Next Day (Day 20):** Window Functions Part 2 — LAG & LEAD!


## Day 20 — Window Functions: Part 2 (LEAD & LAG)

Business lo common question: "**Last month tho compare chesthe** sales perigaya, taggaya?" Previous row value kavali — **LAG**. Next row — **LEAD**.


### 1. LAG() — Previous Row Value

```text
LAG(column, offset, default_value) OVER (PARTITION BY ... ORDER BY ...)
```

| Parameter | Meaning | Default |
|---|---|---|
| `column` | E column value kavali | — |
| `offset` | Enni rows venaka | 1 |
| `default_value` | Previous row lekapothe | NULL |

```sql
SELECT
  month,
  total_sales,
  LAG(total_sales) OVER (ORDER BY month) AS prev_month_sales
FROM monthly_sales;
```

**Ela pani chesthundi:**

| month | total_sales | LAG (prev) |
|---|---|---|
| 2025-01 | 120000 | NULL (mundu month ledu) |
| 2025-02 | 135000 | 120000 |
| 2025-03 | 128000 | 135000 |

Prathi row "**naa mundu row value enti?**" ani adugutundi.


### 2. Sales Growth — Real Report

```sql
SELECT
  month,
  total_sales,
  LAG(total_sales) OVER (ORDER BY month) AS prev_month,
  total_sales - LAG(total_sales) OVER (ORDER BY month) AS growth,
  ROUND(100.0 * (total_sales - LAG(total_sales) OVER (ORDER BY month))
        / LAG(total_sales) OVER (ORDER BY month), 1) AS growth_pct
FROM monthly_sales;
```

- `growth` = ee month − last month
- `growth_pct` = growth / last month × 100
- March lo −7000 (taggindi), April lo +22000 (perigindi)


### 3. LEAD() — Next Row Value

```sql
SELECT
  order_id,
  order_date,
  amount,
  LEAD(order_date) OVER (ORDER BY order_date) AS next_order_date,
  LEAD(amount)     OVER (ORDER BY order_date) AS next_order_amount
FROM orders;
```

Last row ki LEAD → NULL (tarvatha row ledu).

**Days between orders (DATEDIFF + LEAD):**

```sql
SELECT
  order_id,
  order_date,
  LEAD(order_date) OVER (ORDER BY order_date) AS next_order,
  DATEDIFF(LEAD(order_date) OVER (ORDER BY order_date), order_date) AS days_gap
FROM orders;
```


### 4. LAG with PARTITION BY — Per Group Comparison

```sql
-- Prathi customer ki: previous order amount tho compare
SELECT
  customer_id,
  order_date,
  amount,
  LAG(amount) OVER (PARTITION BY customer_id ORDER BY order_date) AS prev_amount
FROM orders
ORDER BY customer_id, order_date;
```

Prathi customer lo **first order ki prev NULL** — customer maarithe LAG restart (PARTITION valla).

**Offset & default tho:**

```sql
SELECT
  month,
  total_sales,
  LAG(total_sales, 2, 0) OVER (ORDER BY month) AS two_months_ago   -- 2 rows venaka, lekapothe 0
FROM monthly_sales;
```


### 5. Common Mistakes (Day 20)

| Mistake | Fix |
|---|---|
| ORDER BY lekunda LAG | "Previous" ki meaning ledu — ORDER BY compulsory |
| First row NULL ni 0 anukovadam | `LAG(x, 1, 0)` default or COALESCE |
| PARTITION marchipovadam (customer wise) | Customer A last order ni Customer B tho compare avuthundi |
| Growth % lo divide by zero | `NULLIF(prev, 0)` |


### Day 20 Homework

1. `monthly_sales` lo growth % & trend label ('Up' / 'Down')
2. `sales` table lo prathi product ki next sale amount (LEAD + PARTITION BY product)
3. `employees` lo department wise salary order lo previous employee salary tho difference

**Solutions:**

```sql
-- 1
SELECT
  month,
  total_sales,
  CASE
    WHEN LAG(total_sales) OVER (ORDER BY month) IS NULL THEN 'First'
    WHEN total_sales > LAG(total_sales) OVER (ORDER BY month) THEN 'Up'
    ELSE 'Down'
  END AS trend
FROM monthly_sales;
```

```sql
-- 2
SELECT product, sale_date, amount,
       LEAD(amount) OVER (PARTITION BY product ORDER BY sale_date) AS next_amount
FROM sales;
```


### Summary

| Function | Behavior |
|---|---|
| LAG(col, n, default) | n rows venaka value |
| LEAD(col, n, default) | n rows mundu value |
| PARTITION BY | Group lopala matrame compare |
| Use cases | Growth %, time gaps, trend detection |

> **Next Day (Day 21):** Pivot & Unpivot — Excel pivot tables SQL lo!


## Day 21 — Data Transformation (Pivot & Unpivot Operations)

Phase 3 chivari day! Excel lo **Pivot Table** vadara? SQL lo kuda data ni **rows ↔ columns** maarchochu. Reports & dashboards ki chala useful.


### 1. Pivot — Rows → Columns

**Problem:** `sales` table lo prathi sale oka row. Manager ki ilaa kavali:

| product | Jan | Feb | Mar |
|---|---|---|---|
| Laptop | ... | ... | ... |

**Before (rows):**

```sql
SELECT product, sale_date, amount FROM sales ORDER BY product, sale_date;
```

**After (pivot) — CASE + SUM:**

```sql
SELECT
  product,
  SUM(CASE WHEN MONTH(sale_date) = 1 THEN amount ELSE 0 END) AS jan_sales,
  SUM(CASE WHEN MONTH(sale_date) = 2 THEN amount ELSE 0 END) AS feb_sales,
  SUM(CASE WHEN MONTH(sale_date) = 3 THEN amount ELSE 0 END) AS mar_sales,
  SUM(amount) AS total
FROM sales
GROUP BY product;
```

**Ela pani chesthundi (Laptop row kosam):**
1. `GROUP BY product` → Laptop rows anni oka group
2. `jan_sales` column: prathi Laptop row ki — January aithe amount, lekapothe 0 — anni add
3. Feb, Mar same logic → prathi month oka column

**Pivot formula gurthupettukondi:**

```text
AGGREGATE(CASE WHEN category_column = 'value' THEN measure ELSE 0 END) AS value_column
```

**Count pivot — department × age group:**

```sql
SELECT
  department,
  COUNT(CASE WHEN age < 20 THEN 1 END)           AS teen,
  COUNT(CASE WHEN age BETWEEN 20 AND 21 THEN 1 END) AS age_20_21,
  COUNT(CASE WHEN age >= 22 THEN 1 END)          AS age_22_plus
FROM students
GROUP BY department;
```

> **Note:** MySQL lo `PIVOT` keyword ledu (SQL Server lo undi). CASE + aggregate method **anni databases lo** work avuthundi.


### 2. Unpivot — Columns → Rows

**Opposite problem:** `students` table lo marks **3 columns** lo (`maths_marks`, `physics_marks`, `chemistry_marks`). Analysis ki **(student, subject, marks)** rows kavali:

```sql
SELECT student_id, 'Maths' AS subject, maths_marks AS marks FROM students
UNION ALL
SELECT student_id, 'Physics', physics_marks FROM students
UNION ALL
SELECT student_id, 'Chemistry', chemistry_marks FROM students
ORDER BY student_id, subject;
```

**Ela pani chesthundi:**
- Prathi SELECT oka subject column ni rows ga teesukuntundi, subject name **text constant** ga
- `UNION ALL` mudu results ni okkati kinda okati pedthundi
- 10 students × 3 subjects = **30 rows**

**Unpivot tarvatha analysis easy:**

```sql
WITH subject_marks AS (
  SELECT 'Maths' AS subject, maths_marks AS marks FROM students
  UNION ALL
  SELECT 'Physics', physics_marks FROM students
  UNION ALL
  SELECT 'Chemistry', chemistry_marks FROM students
)
SELECT subject, ROUND(AVG(marks), 1) AS avg_marks, MAX(marks) AS top_marks
FROM subject_marks
GROUP BY subject
ORDER BY avg_marks DESC;
```

Subject-wise average — unpivot lekunda 3 separate queries kavali.

**UNION vs UNION ALL:**

| | UNION | UNION ALL |
|---|---|---|
| Duplicates | Remove | Keep |
| Speed | Slow (duplicate check) | Fast |
| Unpivot ki | ❌ (same marks unte rows pothayi!) | ✅ |


### 3. Common Mistakes (Day 21)

| Mistake | Fix |
|---|---|
| Pivot lo GROUP BY marchipovadam | Product wise group compulsory |
| `ELSE 0` vs NULL confusion | SUM ki 0; COUNT ki ELSE vaddu (NULL) |
| Unpivot lo UNION | UNION ALL |
| Columns order/types mismatch in UNION | Same count & compatible types |


### Day 21 Homework

1. `app_orders` (practice DB) — status wise columns (Delivered, Cancelled, Returned) prathi user ki count
2. Students marks unpivot chesi, prathi student **best subject** kanukkondi
3. Month × status pivot for `orders`

**Solutions:**

```sql
-- 1
SELECT
  user_id,
  COUNT(CASE WHEN status = 'Delivered' THEN 1 END) AS delivered,
  COUNT(CASE WHEN status = 'Cancelled' THEN 1 END) AS cancelled,
  COUNT(CASE WHEN status = 'Returned'  THEN 1 END) AS returned
FROM app_orders
GROUP BY user_id;
```

```sql
-- 2
WITH long_marks AS (
  SELECT student_id, 'Maths' AS subject, maths_marks AS marks FROM students
  UNION ALL SELECT student_id, 'Physics', physics_marks FROM students
  UNION ALL SELECT student_id, 'Chemistry', chemistry_marks FROM students
),
ranked AS (
  SELECT l.*, ROW_NUMBER() OVER (PARTITION BY student_id ORDER BY marks DESC) AS rn
  FROM long_marks AS l
  WHERE marks IS NOT NULL
)
SELECT s.name, r.subject, r.marks
FROM ranked AS r
JOIN students AS s ON s.student_id = r.student_id
WHERE r.rn = 1;
```


### Summary

| Operation | Description | Technique |
|---|---|---|
| Pivot | Rows → Columns | `SUM/COUNT(CASE WHEN ...)` + GROUP BY |
| Unpivot | Columns → Rows | SELECT per column + UNION ALL |

> **Phase 3 Complete!** 🎉
> **Next Day (Day 22):** Indexes — Phase 4 Architecture & Optimization start!



# PHASE 4 — Architecture, Optimization & Security


## Day 22 — Indexes

Phase 4 start! Ippati varaku "**correct answer**" ela teesukovalo nerchukunnam. Ippudu "**fast ga**" ela teesukovalo. 100 rows ki emi theda ledu — kani real companies lo **crores of rows**. Index lekapothe query minutes, index unte milliseconds!


### 1. Index ante Emi?

**Book index analogy:** 500-page SQL book lo "JOIN" topic kavali.
- **Index page lekapothe:** page 1 nunchi 500 varaku prathi page chudali → **Full Table Scan**
- **Index page unte:** "JOIN ... page 210" → direct ga page 210 ki → **Index Seek**

Database index kuda ade: column values ni **sorted order lo** (B-Tree structure lo) separate ga store chesi, prathi value ekkada undo pointer pettukuntundi.

```text
Without index:  Row1? Row2? Row3? ... Row 10,00,000?   (prathi row check)
With index:     Sorted tree → 3-4 steps lo exact row   (phone contacts lo name search laaga)
```

| | Advantages | Disadvantages |
|---|---|---|
| Reads | SELECT, WHERE, JOIN, ORDER BY fast | — |
| Writes | — | INSERT / UPDATE / DELETE slow (index kuda update avvali) |
| Storage | — | Extra disk space |


### 2. Index ni Action lo Chuddam

Practice kosam **20,000 rows** table create cheddam (ee syntax Day 29 lo nerchukuntam — ippudu just run cheyandi):

```sql
CREATE TABLE big_students AS
WITH RECURSIVE n AS (SELECT 1 AS id UNION ALL SELECT id + 1 FROM n WHERE id < 20000)
SELECT
  id AS student_id,
  CONCAT('Student_', id) AS name,
  18 + (id % 6) AS age,
  CASE id % 5 WHEN 0 THEN 'CSE' WHEN 1 THEN 'ECE' WHEN 2 THEN 'MECH' WHEN 3 THEN 'CIVIL' ELSE 'IT' END AS department
FROM n;

SELECT COUNT(*) FROM big_students;
```

**Index lekunda search — plan chudandi:**

```sql
EXPLAIN SELECT * FROM big_students WHERE name = 'Student_15000';
```

`SCAN big_students` = **full table scan** — 20,000 rows anni check chesindi (okka row kosam!).

**Index create cheyandi:**

```sql
CREATE INDEX idx_big_students_name ON big_students (name);

EXPLAIN SELECT * FROM big_students WHERE name = 'Student_15000';
```

Ippudu `SEARCH big_students USING INDEX idx_big_students_name (name=?)` — index lo direct ga vethikindi!

```sql
SELECT * FROM big_students WHERE name = 'Student_15000';
```

Block footer lo **ms (time)** chudandi. Index ki mundu & tarvatha compare cheyandi — data perigekoddi difference chala pedda avuthundi.


### 3. Creating Indexes — Types

```sql
-- Simple Index (okka column)
CREATE INDEX idx_employees_city ON employees (city);

-- Unique Index (duplicates allow cheyadu — constraint + speed)
CREATE UNIQUE INDEX idx_customers_email ON customers (email);

-- Composite Index (multiple columns)
CREATE INDEX idx_emp_dept_salary ON employees (department, salary);
```

**Composite index — order chala important (phone directory rule):**

Phone directory **surname** tho sort, tarvatha **first name**. "Reddy" surname vethakadam easy. Kani "Sita" first name matrame (surname teliyakunda) vethakali ante — motham directory chudali!

`(department, salary)` index:

| Query | Index use? |
|---|---|
| `WHERE department = 'CSE'` | ✅ (first column) |
| `WHERE department = 'CSE' AND salary > 50000` | ✅ (both) |
| `WHERE salary > 50000` | ❌ (first column skip) |

```sql
EXPLAIN SELECT * FROM employees WHERE department = 'CSE' AND salary > 50000;
```

```sql
EXPLAIN SELECT * FROM employees WHERE salary > 50000;
```


### 4. Dropping & Listing Indexes

```sql
DROP INDEX IF EXISTS idx_employees_city;   -- SQLite / PostgreSQL style
```

```sql
-- MySQL only
DROP INDEX idx_employees_city ON employees;   -- MySQL lo table name kuda
SHOW INDEX FROM employees;                    -- table indexes list
```


### 5. When to Index — Best Practices

**Index pettandi:**
- `WHERE` lo frequently vache columns (email, phone, order_date)
- `JOIN` columns — **Foreign Keys** (orders.customer_id)
- `ORDER BY` / `GROUP BY` lo frequently vache columns
- High **selectivity** columns (chala different values — email ✅, gender ❌)

**Index vaddu:**
- Chinna tables (100s of rows) — full scan ye fast
- Prathi column ki — **over-indexing** writes ni slow chesthundi
- Low selectivity (Yes/No, gender) columns ki single index
- Frequently update ayye columns (prathi update ki index kuda update)

**Index use avvani queries (common traps):**

```sql
-- ❌ Leading wildcard: index use avvadu (start teliyadu kabatti)
EXPLAIN SELECT * FROM big_students WHERE name LIKE '%1500%';
```

```sql
-- ❌ Column meeda function: index use avvadu
EXPLAIN SELECT * FROM big_students WHERE UPPER(name) = 'STUDENT_15000';
```

```sql
-- ✅ Exact match / prefix: index use avuthundi
EXPLAIN SELECT * FROM big_students WHERE name = 'Student_15000';
```


### 6. Common Mistakes (Day 22)

| Mistake | Fix |
|---|---|
| Prathi column ki index | Query patterns batti matrame |
| Composite index wrong order | Equality / most-used column first |
| `WHERE YEAR(date) = 2025` | Range: `date >= '2025-01-01' AND date < '2026-01-01'` |
| Index create chesi verify cheyakapovadam | EXPLAIN tho check |


### Day 22 Homework

1. `big_students` lo `department` meeda index create chesi, `WHERE department = 'CSE'` plan chudandi
2. `(department, age)` composite index — e queries use chesthayi? EXPLAIN tho test
3. Index advantages & disadvantages 3 each rayandi

**Solution (1, 2):**

```sql
CREATE INDEX idx_bs_dept_age ON big_students (department, age);

EXPLAIN SELECT * FROM big_students WHERE department = 'CSE' AND age = 20;   -- uses index
```

```sql
EXPLAIN SELECT * FROM big_students WHERE age = 20;                          -- first column ledu → scan
```


### Summary

| Concept | Details |
|---|---|
| Index | Sorted lookup structure (B-Tree) — book index laaga |
| Full scan vs index seek | Anni rows vs direct jump |
| Composite index | Leftmost column rule |
| EXPLAIN | Index use avuthunda verify |
| Trade-off | Fast reads, slower writes, extra space |

> **Next Day (Day 23):** Transactions & ACID Properties!


## Day 23 — Transactions & ACID Properties

Bank transfer: **Ravi** nunchi **Sita** ki ₹5000. Rendu steps:
1. Ravi account nunchi −5000
2. Sita account ki +5000

Step 1 ayyaka **server crash** aithe? Ravi dabbulu poyayi, Sita ki raaledu — ₹5000 **maayam**! 😱 Ee problem solve chesedi **Transaction**.


### 1. Transaction ante Emi?

Transaction = multiple SQL statements ni **okka unit** ga treat cheyadam:
- **Anni success** → `COMMIT` — changes permanent
- **Edaina fail** → `ROLLBACK` — anni changes cancel, mundu state ki

**"All or Nothing"** — half transfer eppudu jaragadu.

```text
BEGIN
  ├─ UPDATE Ravi  −5000   ✅
  ├─ UPDATE Sita  +5000   ✅
COMMIT  → rendu permanent

BEGIN
  ├─ UPDATE Ravi  −5000   ✅
  ├─ UPDATE Sita  +5000   ❌ (error)
ROLLBACK → Ravi −5000 kuda undo → evari dabbulu pogaledu
```


### 2. ACID Properties

| Property | Meaning | Bank example |
|---|---|---|
| **A**tomicity | All or Nothing | Transfer complete or asalu jaragaledu |
| **C**onsistency | Rules eppudu valid | Balance negative avvakudadu (CHECK) |
| **I**solation | Okesari jarige transactions okadanni okati disturb cheyavu | Iddaru same account nunchi okesari withdraw — safe |
| **D**urability | COMMIT ayyaka permanent | Power cut aina transfer record pothundi kaadu |


### 3. Transaction Commands — Practice

Practice database lo `accounts` table undi (balance CHECK >= 0 tho):

```sql
SELECT * FROM accounts;
```

**COMMIT — successful transfer:**

```sql
BEGIN;   -- MySQL lo: START TRANSACTION;

UPDATE accounts SET balance = balance - 5000 WHERE id = 101;   -- Ravi −5000
UPDATE accounts SET balance = balance + 5000 WHERE id = 102;   -- Sita +5000

COMMIT;  -- rendu changes permanent

SELECT * FROM accounts;
```

**ROLLBACK — mind maarchukunnam, cancel:**

```sql
BEGIN;

UPDATE accounts SET balance = 0 WHERE id = 103;   -- oops! tappu update
SELECT id, balance FROM accounts WHERE id = 103;  -- transaction lopala: 0

ROLLBACK;  -- cancel!

SELECT id, balance FROM accounts WHERE id = 103;  -- original balance malli vachindi
```

**Atomicity in action — error vasthe:**

```sql
-- ❌ Error: Ramesh (103) daggara 10000 levu → CHECK (balance >= 0) fail
BEGIN;
UPDATE accounts SET balance = balance + 10000 WHERE id = 101;   -- ✅ run ayyindi
UPDATE accounts SET balance = balance - 10000 WHERE id = 103;   -- ❌ negative avuthundi
COMMIT;
```

```sql
SELECT * FROM accounts;   -- 101 ki +10000 raaledu — first update kuda rollback ayyindi!
```

Real applications lo (Java, Python) code error catch chesi `ROLLBACK` chesthundi. Playground kuda ade chesindi — anduke Ravi ki free 10000 raaledu. **Atomicity!**


### 4. SAVEPOINT — Partial Rollback

Long transaction lo **konni steps matrame** undo cheyali ante:

```sql
BEGIN;

UPDATE accounts SET balance = balance - 1000 WHERE id = 101;   -- step 1
SAVEPOINT after_debit;                                         -- 📍 checkpoint

UPDATE accounts SET balance = balance + 1000 WHERE id = 999;   -- step 2: tappu account (0 rows)
ROLLBACK TO after_debit;                                       -- step 2 matrame undo

UPDATE accounts SET balance = balance + 1000 WHERE id = 102;   -- correct account
COMMIT;

SELECT * FROM accounts;
```

**Analogy:** Video game checkpoint — die aithe motham game restart kaadu, last checkpoint nunchi.


### 5. Autocommit

MySQL lo default ga **autocommit ON** — prathi single statement automatic ga commit. `BEGIN` / `START TRANSACTION` rasthe, COMMIT/ROLLBACK varaku autocommit off.

> **Warning:** Transaction start chesi COMMIT marchipothe — locks hold avuthayi, vere users wait chestharu, connection close aithe changes pothayi. **Transactions short ga unchandi.**


### 6. Common Mistakes (Day 23)

| Mistake | Fix |
|---|---|
| Related updates separate ga (no transaction) | BEGIN ... COMMIT lo |
| Error vachina ROLLBACK cheyakapovadam | Application lo try/catch → ROLLBACK |
| Transaction lo user input wait / API calls | Transactions seconds lo complete avvali |
| DDL (CREATE/DROP) rollback avuthundi anukovadam | MySQL lo DDL auto-commit chesthundi |


### Day 23 Homework

1. 102 nunchi 103 ki 3000 transfer (transaction tho)
2. 101 balance ni 0 chesi, SELECT chesi, ROLLBACK chesi verify
3. 3 steps transaction with SAVEPOINT — middle step undo

**Solution (1):**

```sql
BEGIN;
UPDATE accounts SET balance = balance - 3000 WHERE id = 102;
UPDATE accounts SET balance = balance + 3000 WHERE id = 103;
COMMIT;

SELECT * FROM accounts;
```


### Summary

| Command | Purpose |
|---|---|
| BEGIN / START TRANSACTION | Transaction start |
| COMMIT | Anni changes save |
| ROLLBACK | Anni changes cancel |
| SAVEPOINT / ROLLBACK TO | Partial undo |
| ACID | Atomicity, Consistency, Isolation, Durability |

> **Next Day (Day 24):** Isolation Levels — multiple users okesari!


## Day 24 — Advanced Transactions: Isolation Levels

IRCTC Tatkal 10 AM — **lakhs of users okesari**. Same seat ni iddaru book cheyakudadu. Okesari jarige transactions okadanni okati ela "chusukovali" — adi **Isolation Level** decide chesthundi.

> **Note:** Isolation levels ki **rendu sessions okesari** kavali — playground lo okka session matrame, anduke ee day examples MySQL lo try cheyandi (rendu MySQL Workbench tabs open chesi). Concepts timelines tho clear ga explain chestham.


### 1. Concurrency Problems (Anomalies)

**A. Dirty Read** — inkokari **commit kaani** data chadavadam:

| Time | Session A (Ravi) | Session B (Report) |
|---|---|---|
| T1 | `BEGIN; UPDATE balance = 0 WHERE id=101` | |
| T2 | | `SELECT balance` → **0** 😱 (uncommitted!) |
| T3 | `ROLLBACK` (balance malli 45000) | Report lo tappu 0 vachindi |

**B. Non-Repeatable Read** — same row rendu sarlu chadivithe different value:

| Time | Session A | Session B |
|---|---|---|
| T1 | `SELECT balance` → 45000 | |
| T2 | | `UPDATE balance = 30000; COMMIT` |
| T3 | `SELECT balance` → **30000** (same transaction lo maarindi!) | |

**C. Phantom Read** — same query malli run chesthe **kotha rows**:

| Time | Session A | Session B |
|---|---|---|
| T1 | `SELECT COUNT(*) WHERE balance > 10000` → 2 | |
| T2 | | `INSERT` new account (50000); `COMMIT` |
| T3 | Same query → **3** (phantom row!) | |


### 2. Four Isolation Levels

| Isolation Level | Dirty Read | Non-Repeatable Read | Phantom Read | Speed |
|---|---|---|---|---|
| READ UNCOMMITTED | ❌ Possible | ❌ Possible | ❌ Possible | Fastest |
| READ COMMITTED | ✅ Prevented | ❌ Possible | ❌ Possible | Fast |
| REPEATABLE READ (**MySQL default**) | ✅ | ✅ | ✅ Mostly (InnoDB) | Medium |
| SERIALIZABLE | ✅ | ✅ | ✅ | Slowest |

**Ekkuva safety = takkuva speed.** Prathi level oka trade-off.

```sql
-- MySQL only: session ki isolation level set cheyadam
SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;

-- Current level check
SELECT @@transaction_isolation;
```


### 3. Prathi Level — Simple ga

**READ UNCOMMITTED:** Inkokari draft (commit kaani) kuda chusthundi. Dirty reads. **Almost eppudu vadaru** — rough estimates ki matrame.

**READ COMMITTED:** Commit ayina data matrame. Kani transaction lopala same query rendu sarlu different results ivvochu. **PostgreSQL, Oracle, SQL Server default.**

**REPEATABLE READ:** Transaction start ayina appudu "**snapshot**" teesukuntundi — transaction antha same data chusthundi. **MySQL default.** Reports ki consistent view.

**SERIALIZABLE:** Transactions **okadani tarvatha okati** run ayinattu behave. Full safety, kani locks ekkuva → slow, deadlocks ekkuva.


### 4. Eppudu edi?

| Use case | Level | Enduku |
|---|---|---|
| Dashboard approximate counts | READ COMMITTED | Speed, small inconsistency ok |
| Normal web app (orders, profiles) | READ COMMITTED / REPEATABLE READ | Balance |
| Financial reports (month-end) | REPEATABLE READ | Report antha same snapshot |
| Seat booking, bank transfers (critical) | SERIALIZABLE **or** row locks (`SELECT ... FOR UPDATE`) | Double booking zero tolerance |

> **Real world tip:** Chala companies default level (READ COMMITTED / REPEATABLE READ) vadi, critical places lo **specific row locks** (`SELECT ... FOR UPDATE`) or **atomic updates** vadatharu — motham system SERIALIZABLE kanna fast.

**Atomic update — isolation problems avoid cheyadaniki simple trick (playground lo run cheyochu):**

```sql
-- Seat booking: seat free unte matrame book — check & update OKE statement lo
CREATE TABLE seats (seat_no VARCHAR(5) PRIMARY KEY, booked_by VARCHAR(50));
INSERT INTO seats VALUES ('S1', NULL);

UPDATE seats SET booked_by = 'Ravi' WHERE seat_no = 'S1' AND booked_by IS NULL;   -- 1 row ✅
UPDATE seats SET booked_by = 'Sita' WHERE seat_no = 'S1' AND booked_by IS NULL;   -- 0 rows (already booked)

SELECT * FROM seats;
```

Sita update **0 rows affected** — application "Seat already booked" chupisthundi. Double booking impossible!


### Day 24 Homework

1. Banking ki best level enti? E-commerce product listing ki enti? Enduku?
2. Dirty read / non-repeatable read / phantom read — mee own examples (exam results / hostel rooms)
3. MySQL lo rendu sessions open chesi non-repeatable read reproduce cheyandi (READ COMMITTED lo)

**Sample answer (1):** Banking transfers → SERIALIZABLE or row-level locks (money accuracy critical). Product listing → READ COMMITTED (speed important, 1-second old stock count ok).


### Summary

| Level | Safety | Performance | Use Case |
|---|---|---|---|
| READ UNCOMMITTED | Lowest | Fastest | Almost never |
| READ COMMITTED | Medium | High | Most apps (Postgres default) |
| REPEATABLE READ | High | Medium | MySQL default, reports |
| SERIALIZABLE | Highest | Slowest | Critical (or use row locks) |

> **Next Day (Day 25):** Data Security — GRANT, REVOKE & Best Practices!


## Day 25 — Data Security & Integrity

Data = company yokka **most valuable asset**. Customer phone numbers, Aadhaar, salaries leak aithe — legal cases, reputation loss. Ivvala database security nerchukundam.

> **Note:** Users & permissions (GRANT/REVOKE) database **server** features — playground lo run avvavu. Code MySQL lo try cheyandi. Views tho security (section 4) playground lo run cheyochu.


### 1. Users & Authentication

Prathi person / application ki **separate database user**:

```sql
-- MySQL only
CREATE USER 'report_user'@'localhost' IDENTIFIED BY 'Str0ng#Pass2025';
CREATE USER 'app_user'@'%' IDENTIFIED BY 'An0ther#Pass2025';
```

- `'report_user'@'localhost'` — user name @ ekkada nunchi connect avvochu (`%` = any host)
- Strong passwords — 12+ characters, mix


### 2. GRANT — Permissions Ivvadam

```sql
GRANT privileges
ON database_name.table_name
TO 'username'@'host';
```

```sql
-- MySQL only
-- Read only (analyst)
GRANT SELECT ON company.employees TO 'report_user'@'localhost';

-- Specific permissions (teacher: marks enter & update, delete kaadu)
GRANT SELECT, INSERT, UPDATE ON company.students TO 'app_user'@'%';

-- Full permissions on one database (admin)
GRANT ALL PRIVILEGES ON company.* TO 'admin_user'@'localhost';
```

| Privilege | Allows |
|---|---|
| SELECT | Data chadavadam |
| INSERT / UPDATE / DELETE | Data maarchadam |
| CREATE / ALTER / DROP | Structure maarchadam |
| ALL PRIVILEGES | Anni (careful!) |


### 3. REVOKE — Permissions Teesukovadam

```sql
-- MySQL only
REVOKE INSERT, UPDATE ON company.students FROM 'app_user'@'%';
REVOKE ALL PRIVILEGES ON company.* FROM 'temp_user'@'localhost';

SHOW GRANTS FOR 'report_user'@'localhost';   -- current permissions chudadam
```

Employee company vadilipothe → user **DROP / lock** cheyandi: `DROP USER 'temp_user'@'localhost';`


### 4. Views tho Column-Level Security (Run cheyochu!)

`employees` lo salary sensitive. HR team ki full table, migatha teams ki **salary lekunda view**:

```sql
CREATE VIEW employee_public AS
SELECT emp_id, name, department, city
FROM employees;

SELECT * FROM employee_public;
```

Tarvatha: `GRANT SELECT ON company.employee_public TO 'report_user'` — table ki kaadu, **view ki** matrame permission. Salary column chudalemu!

**Data masking (partial hide):**

```sql
SELECT
  name,
  CONCAT(LEFT(email, 2), '****', SUBSTRING(email, INSTR(email, '@'))) AS masked_email
FROM employees
WHERE email IS NOT NULL;
```


### 5. SQL Injection — #1 Security Threat

Application user input ni **direct ga query lo kalipithe**:

```text
Login form:  username = ' OR '1'='1

Query:  SELECT * FROM users WHERE username = '' OR '1'='1' AND ...
        → '1'='1' eppudu TRUE → password lekunda login! 😱
```

**Fix: Prepared statements / parameterized queries** (Day 29 lo chuddam) — user input eppudu **data** ga treat avuthundi, SQL code ga kaadu.


### 6. Security Best Practices

1. **Least Privilege** — kavalasina permissions matrame (analyst ki DELETE avasaram ledu)
2. **Separate users** — admin, developer, analyst, application — okkokkariki okati
3. **Application ki root user vaddu** — app hack aithe motham database pothundi
4. **Encryption** — passwords **hash** cheyandi (plain text eppudu kaadu), sensitive columns (Aadhaar) encrypt
5. **Regular backups** + restore test
6. **Audit logs** — evaru, eppudu, em maarcharo record
7. **Views** — sensitive columns hide
8. **Parameterized queries** — SQL injection block


### Day 25 Homework

1. MySQL lo users create: `admin_user` (full), `read_only_user` (SELECT), `data_entry_user` (INSERT, UPDATE)
2. `data_entry_user` nunchi UPDATE revoke
3. `customers` ki email mask chese view (playground lo)

**Solution (3):**

```sql
CREATE VIEW customers_masked AS
SELECT
  customer_id,
  full_name,
  city,
  CONCAT(LEFT(email, 3), '***@***') AS email_hint
FROM customers;

SELECT * FROM customers_masked;
```


### Summary

| Command / Concept | Purpose |
|---|---|
| CREATE USER | Separate login |
| GRANT | Permissions ivvadam |
| REVOKE | Permissions teesukovadam |
| Views | Column-level security & masking |
| Least privilege | Kavalasindi matrame |
| SQL injection | Parameterized queries tho block |

> **Next Day (Day 26):** Stored Procedures & User-Defined Functions!


## Day 26 — Database Programming (Stored Procedures & UDFs)

Ippati varaku prathi query separate. Kani "**order place cheyadam**" = stock check + order insert + items insert + stock reduce — 4 steps. Prathi sari 4 queries app nunchi pampadam kanna, **database lone oka program** ga save cheyochu — **Stored Procedure**.

> **Note:** Stored procedures & functions MySQL server features — playground (SQLite) lo run avvavu. Prathi example ki equivalent **plain SQL** kuda ichanu, adi run cheyandi.


### 1. Stored Procedure ante Emi?

- Database lo **saved program** — name tho call cheyochu: `CALL procedure_name(...)`
- Parameters teesukuntundi (IN, OUT)
- Variables, IF/ELSE, loops, transactions — anni use cheyochu

**Benefits:**
- **Reusability** — logic okka chota, anni apps (web, mobile) same procedure call
- **Performance** — network lo okka call (4 queries kaadu)
- **Security** — users ki table access ivvakunda, procedure execute permission matrame


### 2. Syntax Explained

```sql
-- MySQL only
DELIMITER //

CREATE PROCEDURE procedure_name (IN param1 INT, OUT param2 INT)
BEGIN
  -- SQL statements
END //

DELIMITER ;
```

**`DELIMITER //` enduku?** Procedure lopala chala statements `;` tho end avuthayi. MySQL client `;` chudagane "query aipoyindi" anukuntundi. So temporary ga delimiter ni `//` ga maarchi, procedure complete ayyaka malli `;` ki maarchuthamu.

| Parameter type | Meaning |
|---|---|
| `IN` | Procedure loki value (input) |
| `OUT` | Procedure nunchi value bayataki (output) |
| `INOUT` | Rendu |


### 3. Examples

**Simple procedure — student details by ID:**

```sql
-- MySQL only
DELIMITER //

CREATE PROCEDURE GetStudentDetails(IN stud_id INT)
BEGIN
  SELECT name, age, department
  FROM students
  WHERE student_id = stud_id;
END //

DELIMITER ;

CALL GetStudentDetails(3);
```

Equivalent query (playground lo run cheyandi):

```sql
SELECT name, age, department FROM students WHERE student_id = 3;
```

**OUT parameter — department student count:**

```sql
-- MySQL only
DELIMITER //

CREATE PROCEDURE CountByDept(IN p_dept VARCHAR(50), OUT p_count INT)
BEGIN
  SELECT COUNT(*) INTO p_count
  FROM students
  WHERE department = p_dept;
END //

DELIMITER ;

CALL CountByDept('CSE', @cse_count);
SELECT @cse_count;   -- 3
```

`SELECT ... INTO variable` — query result ni variable lo store. `@cse_count` = session variable.

**Procedure with transaction & validation — safe money transfer:**

```sql
-- MySQL only
DELIMITER //

CREATE PROCEDURE TransferMoney(
  IN from_acc INT,
  IN to_acc   INT,
  IN amount   DECIMAL(10,2)
)
BEGIN
  DECLARE current_balance DECIMAL(10,2);

  -- Error vasthe automatic rollback
  DECLARE EXIT HANDLER FOR SQLEXCEPTION
  BEGIN
    ROLLBACK;
    SELECT 'Transfer failed — rolled back' AS result;
  END;

  START TRANSACTION;

  SELECT balance INTO current_balance FROM accounts WHERE id = from_acc FOR UPDATE;

  IF current_balance < amount THEN
    ROLLBACK;
    SELECT 'Insufficient balance' AS result;
  ELSE
    UPDATE accounts SET balance = balance - amount WHERE id = from_acc;
    UPDATE accounts SET balance = balance + amount WHERE id = to_acc;
    COMMIT;
    SELECT 'Transfer successful' AS result;
  END IF;
END //

DELIMITER ;

CALL TransferMoney(101, 102, 2500);
```

**Line by line highlights:**
- `DECLARE current_balance` — local variable
- `DECLARE EXIT HANDLER FOR SQLEXCEPTION` — try/catch laaga: edaina SQL error vasthe ROLLBACK
- `FOR UPDATE` — ee row ni lock (transfer madhyalo inkokaru touch cheyakunda)
- `IF ... ELSE ... END IF` — balance check


### 4. User-Defined Functions (UDF)

Function = **okka value return** chesthundi, SELECT lo vadochu (UPPER() laaga mana own function).

```sql
-- MySQL only
DELIMITER //

CREATE FUNCTION GetAgeCategory(age INT)
RETURNS VARCHAR(20)
DETERMINISTIC
BEGIN
  IF age < 18 THEN
    RETURN 'Minor';
  ELSEIF age BETWEEN 18 AND 21 THEN
    RETURN 'Young';
  ELSE
    RETURN 'Adult';
  END IF;
END //

DELIMITER ;

SELECT name, age, GetAgeCategory(age) AS category FROM students;
```

`DETERMINISTIC` = same input ki eppudu same output (MySQL optimization ki cheppali).

Equivalent with CASE (playground lo run cheyandi):

```sql
SELECT
  name,
  age,
  CASE
    WHEN age < 18 THEN 'Minor'
    WHEN age BETWEEN 18 AND 21 THEN 'Young'
    ELSE 'Adult'
  END AS category
FROM students;
```


### 5. Procedure vs Function

| | Stored Procedure | Function |
|---|---|---|
| Call | `CALL proc()` | `SELECT func()` |
| Return | Result sets, OUT params (0 or many) | **Okka value** compulsory |
| SELECT lo vadocha | ❌ | ✅ |
| Transactions | ✅ | ❌ (MySQL) |
| Use for | Business workflows (order, transfer) | Calculations (tax, category) |


### 6. Pros & Cons (Real Industry View)

| Pros | Cons |
|---|---|
| Fast (less network) | Version control / testing kashtam |
| Centralized logic | Database ki lock-in (MySQL procedure Postgres lo pani cheyadu) |
| Security | Debugging tools takkuva |

Modern companies lo business logic ekkuva **application code** lo (Java/Python), procedures performance-critical / data-heavy tasks ki.


### Day 26 Homework

1. `GetEmployeeInfo(emp_id)` procedure (MySQL)
2. `CalculateBonus(salary)` function — salary × 10%
3. Bonus equivalent ni playground lo plain SQL tho

**Solution (3):**

```sql
SELECT name, salary, ROUND(salary * 0.10) AS bonus
FROM employees
ORDER BY bonus DESC;
```


### Summary

| Concept | Purpose |
|---|---|
| Stored Procedure | Saved multi-step program — `CALL` |
| IN / OUT params | Input / output values |
| DELIMITER | Procedure lopala `;` kosam |
| EXIT HANDLER | Error → rollback (try/catch) |
| Function | Single value, SELECT lo use |

> **Next Day (Day 27):** Performance Optimization Part 1 — EXPLAIN & Query Tuning!


## Day 27 — Performance Optimization: Part 1

App slow ga undi ani users complaint. 90% cases lo karanam — **slow SQL queries**. Ivvala slow queries ni ela **find, analyse, fix** cheyalo nerchukundam.

Practice kosam **30,000 rows** orders table create cheddam (mundu ee block run cheyandi — migatha examples deeni meeda):

```sql
CREATE TABLE big_orders AS
WITH RECURSIVE n AS (SELECT 1 AS id UNION ALL SELECT id + 1 FROM n WHERE id < 30000)
SELECT
  id AS order_id,
  (id % 3000) + 1 AS customer_id,
  DATE_ADD('2024-01-01', INTERVAL (id % 540) DAY) AS order_date,
  (id * 37) % 9000 + 100 AS amount,
  CASE id % 3 WHEN 0 THEN 'Delivered' WHEN 1 THEN 'Pending' ELSE 'Cancelled' END AS status
FROM n;

CREATE INDEX idx_bo_date ON big_orders (order_date);
CREATE INDEX idx_bo_customer ON big_orders (customer_id);
```


### 1. EXPLAIN — Query Plan Chudadam

`EXPLAIN` query ni **run cheyakunda**, database **ela run cheyalanukuntundo** (plan) chupisthundi. Doctor X-ray laaga!

```sql
EXPLAIN SELECT * FROM big_orders WHERE customer_id = 500;
```

**Playground plan words:**
- `SCAN table` = full table scan (slow on big tables)
- `SEARCH table USING INDEX` = index use (fast)
- `USING COVERING INDEX` = table ki vellakunda index nunchi ne answer (fastest)
- `USE TEMP B-TREE FOR ORDER BY` = extra sorting (cost)

**MySQL EXPLAIN important columns:**

| Column | Meaning | Good | Bad |
|---|---|---|---|
| `type` | Access method | `const`, `eq_ref`, `ref`, `range` | `ALL` (full scan) |
| `key` | Use chesina index | Index name | NULL |
| `rows` | Estimated rows to check | Small | Huge |
| `Extra` | Extra work | `Using index` | `Using filesort`, `Using temporary` |


### 2. Technique 1 — Column meeda Function Vaddu

```sql
-- ❌ Slow: YEAR() prathi row ki calculate → index range use avvadu
EXPLAIN SELECT COUNT(*) FROM big_orders WHERE YEAR(order_date) = 2025;
```

```sql
-- ✅ Fast: range condition → index lo 2025-01-01 ki direct jump
EXPLAIN SELECT COUNT(*) FROM big_orders
WHERE order_date >= '2025-01-01' AND order_date < '2026-01-01';
```

Rendu queries **same answer** isthayi, kani rendodi index ni correct ga vadukuntundi.

| ❌ Slow | ✅ Fast |
|---|---|
| `WHERE YEAR(d) = 2025` | `WHERE d >= '2025-01-01' AND d < '2026-01-01'` |
| `WHERE MONTH(d) = 6` (oka year lo) | `WHERE d >= '2025-06-01' AND d < '2025-07-01'` |
| `WHERE amount + 100 > 5000` | `WHERE amount > 4900` |
| `WHERE UPPER(name) = 'RAVI'` | Data consistent case lo store |


### 3. Technique 2 — Kavalasina Columns & Rows Matrame

```sql
-- ❌ Anni columns, anni rows (app lo 20 chupinchadaniki 30000 rows!)
SELECT * FROM big_orders;
```

```sql
-- ✅ Kavalasina columns + LIMIT
SELECT order_id, order_date, amount
FROM big_orders
WHERE status = 'Delivered'
ORDER BY order_date DESC
LIMIT 20;
```

- `SELECT *` → unnecessary data network lo, memory waste, covering index benefit pothundi
- `LIMIT` → screen ki kavalasinanni matrame


### 4. Technique 3 — Filter Early (WHERE before GROUP BY)

```sql
-- ✅ WHERE tho mundu rows taggisthe, GROUP BY ki takkuva pani
SELECT customer_id, SUM(amount) AS total
FROM big_orders
WHERE order_date >= '2025-06-01'
GROUP BY customer_id
ORDER BY total DESC
LIMIT 5;
```

Filter ni HAVING lo pedithe (anni rows group chesi tarvatha filter) — slow. **Row-level filters eppudu WHERE lo.**


### 5. Slow Query Debugging Steps

1. **Find:** MySQL **slow query log** enable — 1 second kanna ekkuva teesukune queries record
2. **Analyse:** `EXPLAIN` / `EXPLAIN ANALYZE` (MySQL 8)
3. **Look for:** full scans on big tables, huge `rows`, filesort, temporary tables
4. **Fix:** index add / query rewrite (sargable, fewer columns, filter early)
5. **Verify:** malli EXPLAIN + timing compare


### 6. Common Mistakes (Day 27)

| Mistake | Fix |
|---|---|
| Index create chesi test cheyakapovadam | EXPLAIN tho verify |
| Functions on indexed columns | Range conditions |
| `SELECT *` in apps | Specific columns |
| Pagination without LIMIT | LIMIT always |


### Day 27 Homework

1. `SELECT * FROM big_orders WHERE MONTH(order_date) = 6 AND YEAR(order_date) = 2025` optimize cheyandi
2. Top 10 customers by total amount (Delivered only) — efficient query
3. EXPLAIN lo em em chudali — 4 points

**Solutions:**

```sql
-- 1
EXPLAIN SELECT * FROM big_orders
WHERE order_date >= '2025-06-01' AND order_date < '2025-07-01';
```

```sql
-- 2
SELECT customer_id, SUM(amount) AS total
FROM big_orders
WHERE status = 'Delivered'
GROUP BY customer_id
ORDER BY total DESC
LIMIT 10;
```


### Summary

| Tool / Technique | Purpose |
|---|---|
| EXPLAIN | Query plan — scan vs index |
| Sargable conditions | Index use avvadaniki |
| Specific columns + LIMIT | Less data |
| Filter early | WHERE before GROUP BY |
| Slow query log | Problem queries find |

> **Next Day (Day 28):** Performance Optimization Part 2 — JOINs & Subqueries optimize!


## Day 28 — Performance Optimization: Part 2

Ninna single-table queries. Ivvala **JOINs & subqueries** — real apps lo slow queries ki most common reason.


### 1. Optimizing JOINs — Index JOIN Columns

JOIN = "prathi left row ki right lo match vethakadam". Right side join column meeda **index lekapothe** — prathi row ki full scan!

```sql
-- Foreign key columns meeda index (join columns)
CREATE INDEX idx_students_dept ON students (dept_id);
CREATE INDEX idx_orders_customer ON orders (customer_id);
```

> **Note:** Primary keys ki already index untundi. **Foreign key columns** ki index manam create cheyali (MySQL InnoDB FK ki automatic ga create chesthundi kani konni databases cheyavu).

```sql
EXPLAIN
SELECT s.name, d.dept_name
FROM students AS s
JOIN departments AS d ON s.dept_id = d.dept_id;
```

**Kavalasina columns matrame:**

```sql
-- ❌ Rendu tables anni columns
SELECT * FROM students s JOIN departments d ON s.dept_id = d.dept_id;
```

```sql
-- ✅ Kavalasinavi matrame
SELECT s.name, s.age, d.dept_name
FROM students AS s
JOIN departments AS d ON s.dept_id = d.dept_id;
```


### 2. Correlated Subquery → JOIN / CTE

**❌ Correlated (prathi employee ki average malli calculate):**

```sql
SELECT name, salary
FROM employees AS e1
WHERE salary > (
  SELECT AVG(salary) FROM employees AS e2
  WHERE e2.department = e1.department
);
```

10 employees → 10 sarlu inner query. 10 lakh employees → 10 lakh sarlu!

**✅ CTE + JOIN (average okasari calculate):**

```sql
WITH dept_avg AS (
  SELECT department, AVG(salary) AS avg_salary
  FROM employees
  GROUP BY department
)
SELECT e.name, e.salary, ROUND(d.avg_salary) AS dept_avg
FROM employees AS e
JOIN dept_avg AS d ON e.department = d.department
WHERE e.salary > d.avg_salary;
```

Same answer — department averages **okka sari** (5 groups) calculate, tarvatha join.


### 3. EXISTS vs IN vs JOIN

```sql
-- "Kanisam oka order unna customers" — 3 ways

-- 1. EXISTS (first match daggara aagipothundi)
SELECT full_name FROM customers c
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id);
```

```sql
-- 2. IN
SELECT full_name FROM customers
WHERE customer_id IN (SELECT customer_id FROM orders);
```

```sql
-- 3. JOIN + DISTINCT (❌ duplicates create chesi malli teeseyadam — waste)
SELECT DISTINCT c.full_name
FROM customers c JOIN orders o ON o.customer_id = c.customer_id;
```

| Method | Eppudu |
|---|---|
| EXISTS | Existence check — usually best |
| IN | Subquery result chinnadi |
| JOIN | Other table columns output lo kavali |
| JOIN + DISTINCT | Avoid — duplicates ki root cause fix cheyandi |


### 4. Pagination — OFFSET vs Keyset

```sql
-- ❌ OFFSET: page 1000 ki 20,000 rows read chesi padesthundi
SELECT order_id, amount FROM big_orders
ORDER BY order_id
LIMIT 20 OFFSET 20000;
```

```sql
-- ✅ Keyset: previous page last order_id gurthupettukoni continue
SELECT order_id, amount FROM big_orders
WHERE order_id > 20000
ORDER BY order_id
LIMIT 20;
```

Same 20 rows, kani keyset index lo **direct ga 20000 ki jump**. Instagram feed "load more" idhe technique.


### 5. Additional Tips

- **DISTINCT unnecessary ga vaddu** — sort/dedupe cost
- **UNION ALL** (duplicates avvavu ani teliste) > UNION
- **Same data types** join columns ki (INT = INT, VARCHAR = VARCHAR) — conversion valla index waste
- **Batch operations** — 10,000 single INSERTs kanna oka multi-row INSERT


### 6. Common Mistakes (Day 28)

| Mistake | Fix |
|---|---|
| FK columns ki index ledu | `CREATE INDEX` on join columns |
| Correlated subquery on big tables | CTE / JOIN / window |
| Deep OFFSET pagination | Keyset pagination |
| JOIN + DISTINCT to hide duplicates | EXISTS / fix join logic |


### Day 28 Homework

1. `orders` + `customers` JOIN query ki EXPLAIN — index add chesi compare
2. Correlated subquery (students marks above department average) ni CTE tho rewrite
3. `big_orders` page 3 (keyset, page size 50)

**Solutions:**

```sql
-- 2
WITH dept_avg AS (
  SELECT department, AVG(marks) AS avg_marks FROM students GROUP BY department
)
SELECT s.name, s.department, s.marks
FROM students AS s
JOIN dept_avg AS d ON d.department = s.department
WHERE s.marks > d.avg_marks;
```

```sql
-- 3: page 1 → ids 1-50, page 2 → 51-100, page 3 → 101-150
SELECT order_id, amount FROM big_orders
WHERE order_id > 100
ORDER BY order_id
LIMIT 50;
```


### Summary

| Technique | Benefit |
|---|---|
| Index join (FK) columns | Fast JOINs |
| Specific columns | Less data |
| Correlated → CTE/JOIN | Aggregate once |
| EXISTS | Fast existence check |
| Keyset pagination | Deep pages fast |

> **Next Day (Day 29):** Recursive CTEs & Dynamic SQL!


## Day 29 — Advanced SQL Techniques

Chivari learning day! Rendu advanced topics: **Recursive queries** (hierarchies — org charts, folders) & **Dynamic SQL** (runtime lo queries build cheyadam).


### 1. Recursive CTE — Concept

Konni data **tree** laaga: CEO → Managers → Employees → Interns. **Enni levels** untayo teliyadu. Normal JOIN tho fixed levels matrame (Day 12 lo 2 levels ki 2 self joins). Recursive CTE tho **unlimited levels**!

**Real Life Use Cases:**
- Employee hierarchy (Manager → Employee)
- Folder structure (Drive lo folders lopala folders)
- Product categories (Electronics → Mobiles → Android)
- Comments & replies (Reddit / YouTube threads)


### 2. Syntax & How it Works

```sql
WITH RECURSIVE cte_name AS (
  -- 1. Anchor Member: starting rows (okkasari run)
  SELECT columns FROM table WHERE condition

  UNION ALL

  -- 2. Recursive Member: cte_name ni tane reference chesthundi
  SELECT columns
  FROM table t
  JOIN cte_name c ON t.parent_id = c.id
)
SELECT * FROM cte_name;
```

**Execution:**
1. **Anchor** run → first set of rows (e.g. CEO)
2. **Recursive part** — previous step rows ki children vethukuthundi
3. Kotha rows vasthe → malli step 2 (vaati children)
4. **Kotha rows raakapothe** → stop
5. Final = anni steps results kalipi

**Simplest example — 1 to 10 numbers:**

```sql
WITH RECURSIVE numbers AS (
  SELECT 1 AS n              -- anchor: 1 tho start
  UNION ALL
  SELECT n + 1               -- recursive: previous + 1
  FROM numbers
  WHERE n < 10               -- stop condition!
)
SELECT n FROM numbers;
```

| Iteration | Rows produced |
|---|---|
| Anchor | 1 |
| Step 1 | 2 (1+1) |
| Step 2 | 3 |
| ... | ... |
| Step 9 | 10 |
| Step 10 | `WHERE 10 < 10` FALSE → no rows → **STOP** |

> **Warning:** Stop condition (`WHERE n < 10`) marchipothe **infinite loop!** MySQL 1000 iterations tarvatha error isthundi (`cte_max_recursion_depth`).


### 3. Employee Hierarchy

```sql
WITH RECURSIVE employee_hierarchy AS (
  -- Anchor: top boss (manager ledu)
  SELECT emp_id, name, manager_id, 1 AS level
  FROM employees
  WHERE manager_id IS NULL

  UNION ALL

  -- Recursive: previous level employees ki report chese vallu
  SELECT e.emp_id, e.name, e.manager_id, h.level + 1
  FROM employees AS e
  JOIN employee_hierarchy AS h ON e.manager_id = h.emp_id
)
SELECT level, name
FROM employee_hierarchy
ORDER BY level, name;
```

**Step by step:**
- **Anchor:** Venkat Rao (level 1)
- **Iteration 1:** manager_id = Venkat → Padma, Swathi, Harika (level 2)
- **Iteration 2:** manager_id in (Padma, Swathi, Harika) → Rahul, Deepika, Naveen, Srinivas (level 3)
- **Iteration 3:** → Kavya, Ramesh Babu (level 4)
- **Iteration 4:** Kavya, Ramesh ki reports levu → **stop**

**Oka manager kinda andaru (direct + indirect):**

```sql
WITH RECURSIVE team AS (
  SELECT emp_id, name FROM employees WHERE name = 'Padma Priya'
  UNION ALL
  SELECT e.emp_id, e.name
  FROM employees AS e
  JOIN team AS t ON e.manager_id = t.emp_id
)
SELECT name FROM team WHERE name <> 'Padma Priya';
```

**Path / chain chupinchadam:**

```sql
WITH RECURSIVE chain AS (
  SELECT emp_id, name, CAST(name AS CHAR(300)) AS path
  FROM employees
  WHERE manager_id IS NULL
  UNION ALL
  SELECT e.emp_id, e.name, CONCAT(c.path, ' → ', e.name)
  FROM employees AS e
  JOIN chain AS c ON e.manager_id = c.emp_id
)
SELECT path FROM chain ORDER BY path;
```

`CAST(... AS CHAR(300))` — MySQL lo recursive column size anchor nunchi fix avuthundi; path pedda avvadaniki space ivvali.


### 4. Dynamic SQL (Prepared Statements)

Konni sarlu query **runtime lo** decide avvali (user e filter select chesthe aa filter). MySQL lo **prepared statements**:

```sql
-- MySQL only
SET @sql = 'SELECT name, salary FROM employees WHERE department = ?';
PREPARE stmt FROM @sql;          -- 1. query compile (? = placeholder)
SET @dept = 'CSE';
EXECUTE stmt USING @dept;        -- 2. value tho run
DEALLOCATE PREPARE stmt;         -- 3. memory free
```

**`?` placeholder enduku important?** Value **data ga** pass avuthundi — SQL code ga kaadu. User `' OR '1'='1` type chesina, adi just text — **SQL injection impossible**.

**❌ Dangerous dynamic SQL (string concat):**

```sql
-- MySQL only: ❌ SQL Injection risk — DONT do this!
DELIMITER //
CREATE PROCEDURE SearchEmployees(IN search_term VARCHAR(100))
BEGIN
  SET @sql = CONCAT('SELECT * FROM employees WHERE name LIKE ''%', search_term, '%''');
  PREPARE stmt FROM @sql;
  EXECUTE stmt;
  DEALLOCATE PREPARE stmt;
END //
DELIMITER ;
```

User `search_term` lo `%' OR '1'='1` pampithe — query structure maaripothundi!

**✅ Safe version — placeholder:**

```sql
-- MySQL only
DELIMITER //
CREATE PROCEDURE SearchEmployeesSafe(IN search_term VARCHAR(100))
BEGIN
  SET @pattern = CONCAT('%', search_term, '%');
  SET @sql = 'SELECT * FROM employees WHERE name LIKE ?';
  PREPARE stmt FROM @sql;
  EXECUTE stmt USING @pattern;
  DEALLOCATE PREPARE stmt;
END //
DELIMITER ;

CALL SearchEmployeesSafe('Ram');
```

> **Rule:** User input eppudu **placeholder (?)** tho. Table/column names dynamic aithe **allow-list** (fixed options) tho validate.


### Day 29 Homework

1. Recursive CTE: 1 to 20 even numbers
2. Employee hierarchy with level — level 3 lo enni employees?
3. Swathi K team members (recursive)
4. Dynamic SQL procedure (MySQL) — city based employee search (safe version)

**Solutions:**

```sql
-- 1
WITH RECURSIVE evens AS (
  SELECT 2 AS n
  UNION ALL
  SELECT n + 2 FROM evens WHERE n < 20
)
SELECT n FROM evens;
```

```sql
-- 2
WITH RECURSIVE h AS (
  SELECT emp_id, 1 AS level FROM employees WHERE manager_id IS NULL
  UNION ALL
  SELECT e.emp_id, h.level + 1 FROM employees e JOIN h ON e.manager_id = h.emp_id
)
SELECT level, COUNT(*) AS employees FROM h GROUP BY level;
```


### Summary

| Concept | Use Case |
|---|---|
| Recursive CTE | Trees & hierarchies — unlimited levels |
| Anchor + Recursive + Stop | 3 parts gurthupettukondi |
| Prepared statements | Runtime queries, safe with `?` |
| String concat SQL | ❌ SQL injection risk |

> **Next Day (Day 30):** Final Review & Capstone Project! 🎉



# FINAL DAY — Day 30: Capstone Project & Complete Review

**Congratulations! 30 Days of SQL complete!** 🎉

Ivvala entire journey recap + **Real-World Capstone Project** — 30 days lo nerchukunnavi anni oka project lo. Idi mee **resume & GitHub portfolio** lo pettukondi — interviews lo "SQL project chupinchandi" ante idi chupinchandi!


## Complete 30 Days Recap

| Phase | Days | Topics Covered | Most important takeaway |
|---|---|---|---|
| **Phase 1** | Days 1–7 | Database basics, DDL, DML, SELECT, Constraints, Keys | UPDATE/DELETE ki eppudu WHERE; PK & FK = relationships |
| **Phase 2** | Days 8–14 | Aggregates, GROUP BY, HAVING, All JOINs, Functions | WHERE vs HAVING; INNER vs LEFT JOIN |
| **Phase 3** | Days 15–21 | Subqueries, Views, CTEs, Window Functions, Pivot | CTEs tho step-by-step; window functions rows collapse cheyavu |
| **Phase 4** | Days 22–29 | Indexes, Transactions, Isolation, Security, Procedures, Optimization, Recursive CTEs | EXPLAIN tho verify; transactions all-or-nothing |


## Capstone Project — E-Commerce Database System

### Project Overview

Oka **complete E-commerce Database** build cheddam — categories, products, customers, orders, order items, payments. Tarvatha business team adige **9 real reports** rasthamu.

**Database design (ER overview):**

```text
categories ──< products ──< order_items >── orders >── customers
                                              │
                                              └──── payments (1 per order)

──<  = one-to-many  (oka category ki many products)
```

| Table | Stores | Key relationships |
|---|---|---|
| categories | Product categories | — |
| products | Items for sale | category_id → categories |
| customers | Buyers | — |
| orders | Order header (who, when, status) | customer_id → customers |
| order_items | Order lo prathi product line | order_id → orders, product_id → products |
| payments | Payment per order | order_id → orders (UNIQUE: oka order ki oka payment) |

**Design decisions explain cheyandi (interviews lo adugutharu):**
- `order_items` separate table enduku? Oka order lo **multiple products** — many-to-many (orders ↔ products) ki junction table.
- `order_items.unit_price` enduku? Product price repu maarina, **order time price** history lo undali.
- `payments.order_id UNIQUE` — oka order ki double payment raakunda database level lo guarantee.


### Step 1 — Database Setup (DDL)

> **Note:** Ee block practice database lo unna `categories, products, customers, orders, order_items, payments` tables ni **kotha capstone tables tho replace** chesthundi. Original practice data kavali ante tarvatha **Reset data** click cheyandi.

```sql
-- 1. Categories Table
CREATE TABLE categories (
  category_id   INT PRIMARY KEY AUTO_INCREMENT,
  category_name VARCHAR(100) NOT NULL,
  description   TEXT
);

-- 2. Products Table
CREATE TABLE products (
  product_id   INT PRIMARY KEY AUTO_INCREMENT,
  product_name VARCHAR(200) NOT NULL,
  category_id  INT,
  price        DECIMAL(10,2) CHECK (price > 0),
  stock        INT DEFAULT 0,
  created_at   DATETIME DEFAULT NOW(),
  FOREIGN KEY (category_id) REFERENCES categories(category_id)
);

-- 3. Customers Table
CREATE TABLE customers (
  customer_id INT PRIMARY KEY AUTO_INCREMENT,
  full_name   VARCHAR(150) NOT NULL,
  email       VARCHAR(100) UNIQUE NOT NULL,
  city        VARCHAR(100),
  join_date   DATE DEFAULT (CURDATE()),
  active      BOOLEAN DEFAULT TRUE
);

-- 4. Orders Table
CREATE TABLE orders (
  order_id    INT PRIMARY KEY AUTO_INCREMENT,
  customer_id INT NOT NULL,
  order_date  DATETIME DEFAULT NOW(),
  status      VARCHAR(50) DEFAULT 'Pending',
  FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);

-- 5. Order Items Table
CREATE TABLE order_items (
  item_id    INT PRIMARY KEY AUTO_INCREMENT,
  order_id   INT NOT NULL,
  product_id INT NOT NULL,
  quantity   INT CHECK (quantity > 0),
  unit_price DECIMAL(10,2),
  FOREIGN KEY (order_id) REFERENCES orders(order_id),
  FOREIGN KEY (product_id) REFERENCES products(product_id)
);

-- 6. Payments Table
CREATE TABLE payments (
  payment_id   INT PRIMARY KEY AUTO_INCREMENT,
  order_id     INT UNIQUE NOT NULL,
  amount       DECIMAL(10,2),
  payment_date DATETIME DEFAULT NOW(),
  method       VARCHAR(50),
  FOREIGN KEY (order_id) REFERENCES orders(order_id)
);
```

**Create order gamaninchandi:** Parent tables (categories, customers) **mundu**, child tables (products, orders, order_items, payments) **tarvatha** — FK references ki parent mundu undali (Day 4).


### Step 2 — Sample Data (DML)

```sql
-- Categories
INSERT INTO categories (category_name, description) VALUES
('Electronics', 'Mobiles, Laptops, Gadgets'),
('Clothing', 'Fashion & Apparel'),
('Books', 'Educational & Fiction Books'),
('Food & Beverages', 'Grocery & Drinks'),
('Sports', 'Sports Equipment & Gear');

-- Products
INSERT INTO products (product_name, category_id, price, stock) VALUES
('iPhone 15', 1, 79999.00, 50),
('Samsung Galaxy S24', 1, 64999.00, 80),
('Dell Laptop Inspiron', 1, 55000.00, 30),
('Bluetooth Speaker', 1, 3999.00, 100),
('Men Formal Shirt', 2, 1299.00, 200),
('Women Casual Dress', 2, 1899.00, 150),
('Data Structures Book', 3, 499.00, 300),
('Python Programming', 3, 599.00, 250),
('Basmati Rice 5kg', 4, 399.00, 500),
('Mineral Water 20L', 4, 199.00, 1000),
('Cricket Bat', 5, 2499.00, 75),
('Football', 5, 899.00, 60);

-- Customers
INSERT INTO customers (full_name, email, city) VALUES
('Ramesh Kumar', 'ramesh@gmail.com', 'Hyderabad'),
('Sita Reddy', 'sita@gmail.com', 'Vijayawada'),
('Krishna Rao', 'krishna@gmail.com', 'Vizag'),
('Priya Singh', 'priya@gmail.com', 'Chennai'),
('Vamsi Naidu', 'vamsi@gmail.com', 'Hyderabad'),
('Anitha Lakshmi', 'anitha@gmail.com', 'Bangalore'),
('Ravi Shankar', 'ravi@gmail.com', 'Pune'),
('Deepika Mehta', 'deepika@gmail.com', 'Mumbai');

-- Orders
INSERT INTO orders (customer_id, order_date, status) VALUES
(1, '2025-01-05 10:30:00', 'Delivered'),
(2, '2025-01-10 14:00:00', 'Delivered'),
(3, '2025-02-01 09:00:00', 'Shipped'),
(1, '2025-02-15 11:00:00', 'Delivered'),
(4, '2025-03-01 16:00:00', 'Delivered'),
(5, '2025-03-10 13:00:00', 'Processing'),
(6, '2025-04-05 10:00:00', 'Delivered'),
(7, '2025-04-15 15:30:00', 'Cancelled'),
(8, '2025-05-01 12:00:00', 'Delivered'),
(2, '2025-05-20 09:30:00', 'Delivered');

-- Order Items
INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES
(1, 1, 1, 79999.00),
(1, 7, 2, 499.00),
(2, 5, 3, 1299.00),
(2, 6, 2, 1899.00),
(3, 2, 1, 64999.00),
(4, 4, 1, 3999.00),
(4, 8, 1, 599.00),
(5, 3, 1, 55000.00),
(6, 9, 2, 399.00),
(7, 11, 1, 2499.00),
(8, 12, 2, 899.00),
(9, 10, 5, 199.00),
(10, 6, 1, 1899.00),
(10, 8, 3, 599.00);

-- Payments
INSERT INTO payments (order_id, amount, payment_date, method) VALUES
(1, 80997.00, '2025-01-05 10:35:00', 'UPI'),
(2, 7695.00, '2025-01-10 14:05:00', 'Credit Card'),
(3, 64999.00, '2025-02-01 09:05:00', 'Net Banking'),
(4, 4598.00, '2025-02-15 11:05:00', 'UPI'),
(5, 55000.00, '2025-03-01 16:05:00', 'Debit Card'),
(7, 2499.00, '2025-04-15 15:35:00', 'UPI'),
(8, 1798.00, '2025-05-01 12:05:00', 'Cash on Delivery'),
(9, 995.00, '2025-05-20 09:35:00', 'UPI'),
(10, 3696.00, '2025-05-20 09:40:00', 'Credit Card');

SELECT COUNT(*) AS orders_loaded FROM orders;
```

**Data quality observation:** Order 6 (Processing) ki payment ledu — Report 8 lo idi kanipisthundi. Order 8 Cancelled kani payment undi — refund process cheyala? Real analysts ilanti **data anomalies** gamanistharu!


### Step 3 — Business Reports (Queries)

#### Report 1: Total Revenue & Order Stats (Aggregate Functions)

**Business question:** "Mana business size entha? Total revenue, average order value?"

```sql
SELECT
  COUNT(DISTINCT o.order_id)    AS total_orders,
  COUNT(DISTINCT o.customer_id) AS unique_customers,
  SUM(p.amount)                 AS total_revenue,
  ROUND(AVG(p.amount), 2)       AS avg_order_value,
  MAX(p.amount)                 AS max_order,
  MIN(p.amount)                 AS min_order
FROM orders o
JOIN payments p ON o.order_id = p.order_id
WHERE o.status != 'Cancelled';
```

**How it works:** orders + payments JOIN (payment unna orders matrame) → Cancelled teeseyi → aggregates. `COUNT(DISTINCT customer_id)` — Ramesh, Sita rendu orders chesaru, once matrame count.


#### Report 2: Category-wise Sales (GROUP BY + Multiple JOINs)

**Business question:** "E category ekkuva sell avuthundi? Marketing budget ekkada pettali?"

```sql
SELECT
  c.category_name,
  COUNT(DISTINCT oi.order_id)        AS total_orders,
  SUM(oi.quantity)                   AS units_sold,
  SUM(oi.quantity * oi.unit_price)   AS total_sales
FROM categories c
JOIN products p     ON c.category_id = p.category_id
JOIN order_items oi ON p.product_id = oi.product_id
JOIN orders o       ON oi.order_id = o.order_id
WHERE o.status != 'Cancelled'
GROUP BY c.category_name
ORDER BY total_sales DESC;
```

**How it works:** 4 tables chain JOIN: category → products → order lines → orders (status filter kosam). Line revenue = `quantity × unit_price`. Category wise group.


#### Report 3: Top 5 Customers (CTE + Window Function)

**Business question:** "Mana VIP customers evaru? Loyalty rewards evariki?"

```sql
WITH customer_spending AS (
  SELECT
    c.customer_id,
    c.full_name,
    c.city,
    COUNT(DISTINCT o.order_id) AS total_orders,
    SUM(p.amount)              AS total_spent
  FROM customers c
  JOIN orders o   ON c.customer_id = o.customer_id
  JOIN payments p ON o.order_id = p.order_id
  WHERE o.status = 'Delivered'
  GROUP BY c.customer_id, c.full_name, c.city
)
SELECT
  full_name,
  city,
  total_orders,
  total_spent,
  RANK() OVER (ORDER BY total_spent DESC) AS spending_rank
FROM customer_spending
ORDER BY spending_rank
LIMIT 5;
```

**How it works:** Step 1 (CTE) — customer wise delivered spend. Step 2 — RANK window function tho ranking, top 5.


#### Report 4: Month-wise Revenue Trend (Date Functions)

**Business question:** "E months lo sales ekkuva? Festival season planning ki."

```sql
SELECT
  YEAR(o.order_date)         AS year,
  MONTH(o.order_date)        AS month,
  COUNT(DISTINCT o.order_id) AS orders_count,
  SUM(p.amount)              AS monthly_revenue
FROM orders o
JOIN payments p ON o.order_id = p.order_id
WHERE o.status != 'Cancelled'
GROUP BY YEAR(o.order_date), MONTH(o.order_date)
ORDER BY year, month;
```


#### Report 5: Product Stock Status (CASE)

**Business question:** "E products restock cheyali?"

```sql
SELECT
  p.product_name,
  c.category_name,
  p.price,
  p.stock,
  CASE
    WHEN p.stock = 0 THEN 'Out of Stock'
    WHEN p.stock < 20 THEN 'Low Stock'
    WHEN p.stock BETWEEN 20 AND 100 THEN 'Available'
    ELSE 'Well Stocked'
  END AS stock_status
FROM products p
JOIN categories c ON p.category_id = c.category_id
ORDER BY p.stock ASC;
```


#### Report 6: Order Value Rankings (Window Functions)

**Business question:** "Prathi order total revenue lo entha share?"

```sql
SELECT
  o.order_id,
  c.full_name,
  p.amount,
  p.method AS payment_method,
  RANK()       OVER (ORDER BY p.amount DESC) AS order_rank,
  DENSE_RANK() OVER (ORDER BY p.amount DESC) AS dense_rank,
  SUM(p.amount) OVER ()                      AS total_revenue,
  ROUND((p.amount / SUM(p.amount) OVER ()) * 100, 2) AS revenue_percentage
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
JOIN payments p  ON o.order_id = p.order_id
WHERE o.status != 'Cancelled'
ORDER BY order_rank;
```

**How it works:** `SUM(p.amount) OVER ()` — empty window = motham total, **prathi row pakkana**. Daanitho prathi order % calculate. Top 2 orders (iPhone, Samsung) revenue lo ekkuva share — business **high-value orders** meeda depend avuthundi ani insight!


#### Report 7: Month-over-Month Growth (LAG)

**Business question:** "Business perugutunda, taggutunda?"

```sql
WITH monthly_revenue AS (
  SELECT
    YEAR(o.order_date)  AS year,
    MONTH(o.order_date) AS month,
    SUM(p.amount)       AS revenue
  FROM orders o
  JOIN payments p ON o.order_id = p.order_id
  WHERE o.status != 'Cancelled'
  GROUP BY YEAR(o.order_date), MONTH(o.order_date)
)
SELECT
  year,
  month,
  revenue,
  LAG(revenue) OVER (ORDER BY year, month) AS prev_month_revenue,
  ROUND(
    ((revenue - LAG(revenue) OVER (ORDER BY year, month))
     / LAG(revenue) OVER (ORDER BY year, month)) * 100,
  2) AS growth_percentage
FROM monthly_revenue
ORDER BY year, month;
```


#### Report 8: Customer Summary View (View + LEFT JOIN + COALESCE)

**Business question:** "Prathi customer ki one-line summary — CRM team daily vadutharu."

```sql
CREATE VIEW customer_summary AS
SELECT
  c.full_name,
  c.city,
  COUNT(DISTINCT o.order_id)  AS total_orders,
  COALESCE(SUM(p.amount), 0)  AS total_spent,
  COALESCE(AVG(p.amount), 0)  AS avg_order_value,
  MAX(o.order_date)           AS last_order_date
FROM customers c
LEFT JOIN orders o   ON c.customer_id = o.customer_id
LEFT JOIN payments p ON o.order_id = p.order_id
GROUP BY c.customer_id, c.full_name, c.city;

-- Use the view
SELECT * FROM customer_summary ORDER BY total_spent DESC;
```

**How it works:** LEFT JOIN — orders/payments leni customers kuda untaru (Vamsi — order undi kani payment ledu → total_spent 0 via COALESCE). View ga save chesam — CRM team `SELECT * FROM customer_summary` chalu.


#### Report 9: Stored Procedure for Order Placement (Transaction)

**Business need:** "Order place chesetappudu stock check, order create, stock reduce — anni okesari safe ga."

```sql
-- MySQL only
DELIMITER //

CREATE PROCEDURE PlaceOrder(
  IN p_customer_id INT,
  IN p_product_id INT,
  IN p_quantity INT
)
BEGIN
  DECLARE v_price DECIMAL(10,2);
  DECLARE v_stock INT;
  DECLARE v_order_id INT;

  -- Stock check
  SELECT price, stock INTO v_price, v_stock
  FROM products WHERE product_id = p_product_id;

  IF v_stock < p_quantity THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Insufficient stock!';
  ELSE
    START TRANSACTION;

    -- Create order
    INSERT INTO orders (customer_id, status) VALUES (p_customer_id, 'Processing');
    SET v_order_id = LAST_INSERT_ID();

    -- Add order item
    INSERT INTO order_items (order_id, product_id, quantity, unit_price)
    VALUES (v_order_id, p_product_id, p_quantity, v_price);

    -- Update stock
    UPDATE products SET stock = stock - p_quantity WHERE product_id = p_product_id;

    COMMIT;
    SELECT CONCAT('Order placed successfully! Order ID: ', v_order_id) AS result;
  END IF;
END //

DELIMITER ;

-- Test
CALL PlaceOrder(1, 4, 2);
```

**How it works:**
- `SELECT ... INTO` — product price & stock variables lo
- `SIGNAL SQLSTATE '45000'` — custom error raise (stock takkuva aithe)
- `LAST_INSERT_ID()` — ippude insert ayina order_id (AUTO_INCREMENT value)
- 3 steps okka **transaction** lo — madhyalo fail aithe anni rollback (Day 23 Atomicity!)

**Same steps plain SQL tho (playground lo run cheyandi):**

```sql
BEGIN;

INSERT INTO orders (order_id, customer_id, order_date, status)
VALUES (11, 1, '2025-06-01 10:00:00', 'Processing');

INSERT INTO order_items (order_id, product_id, quantity, unit_price)
SELECT 11, product_id, 2, price FROM products WHERE product_id = 4;

UPDATE products SET stock = stock - 2 WHERE product_id = 4 AND stock >= 2;

COMMIT;

SELECT o.order_id, oi.product_id, oi.quantity, oi.unit_price
FROM orders o JOIN order_items oi ON oi.order_id = o.order_id
WHERE o.order_id = 11;
```


### Step 4 — Bonus Challenges

Try cheyandi — advanced practice (solutions kindha):

```sql
-- Challenge 1: Customer Segmentation (CASE on a View)
SELECT
  full_name,
  total_spent,
  CASE
    WHEN total_spent >= 50000 THEN 'Gold Customer'
    WHEN total_spent >= 10000 THEN 'Silver Customer'
    ELSE 'Bronze Customer'
  END AS customer_tier
FROM customer_summary
ORDER BY total_spent DESC;
```

```sql
-- Challenge 2: Products never ordered (LEFT JOIN + IS NULL)
SELECT p.product_name, p.price, p.stock
FROM products p
LEFT JOIN order_items oi ON p.product_id = oi.product_id
WHERE oi.product_id IS NULL;
```

```sql
-- Challenge 3: Running total revenue (window frame)
SELECT
  month,
  revenue,
  SUM(revenue) OVER (ORDER BY month ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total
FROM (
  SELECT
    MONTH(o.order_date) AS month,
    SUM(p.amount)       AS revenue
  FROM orders o
  JOIN payments p ON o.order_id = p.order_id
  WHERE o.status != 'Cancelled'
  GROUP BY MONTH(o.order_date)
) AS monthly;
```

```sql
-- Challenge 4: Payment method popularity
SELECT
  method,
  COUNT(*) AS payments,
  SUM(amount) AS total,
  ROUND(100.0 * COUNT(*) / SUM(COUNT(*)) OVER (), 1) AS pct_of_payments
FROM payments
GROUP BY method
ORDER BY payments DESC;
```

`SUM(COUNT(*)) OVER ()` — GROUP BY result meeda window: prathi method count ni motham count tho divide. UPI most popular ani kanipisthundi — India lo UPI power! 🇮🇳


## Concepts Used in This Project

| Concept | Where Used |
|---|---|
| DDL (CREATE TABLE, Constraints, FKs) | Step 1 — Schema design |
| DML (INSERT, UPDATE) | Step 2, Report 9 |
| Aggregate Functions | Report 1, 2 |
| JOINs (INNER, LEFT, multi-table) | All reports |
| GROUP BY | Report 2, 4 |
| CTEs | Report 3, 7 |
| Window Functions (RANK, LAG, SUM OVER) | Report 3, 6, 7, Challenges |
| Views | Report 8 |
| Stored Procedures + Transactions | Report 9 |
| CASE | Report 5, Challenge 1 |
| Date Functions | Report 4, 7 |
| COALESCE | Report 8 |


## 30 Days Achievement Unlocked! 🏆

**Foundation:** Databases, RDBMS, DDL, DML, SELECT, Constraints, Keys

**Intermediate:** Aggregate Functions, GROUP BY, HAVING, All JOINs, Built-in Functions

**Advanced:** Subqueries, Views, CTEs, Window Functions, Pivot/Unpivot

**Expert:** Indexes, Transactions, ACID, Isolation Levels, Security, Stored Procedures, Performance Optimization, Recursive CTEs


## Next Steps — What to Learn Next?

1. **Advanced SQL course (Engineerudu)** — 20 days: window frames, gaps & islands, cohort analysis, query plans, locking, interview masterclass
2. **Database Design & Normalization** (1NF, 2NF, 3NF)
3. **BI Tools** — Power BI / Tableau ki SQL connect chesi dashboards
4. **Python + SQL** — pandas tho data analysis
5. **LeetCode / HackerRank SQL** — daily 2 problems practice


## Final Message

> **30 days complete chesaru! That's a BIG deal!** 🎉
>
> Daily practice chesthe SQL interview lo, job lo, projects lo — anni places lo strong ga perform cheyochu. Capstone project mee portfolio (GitHub) lo add cheyandi — README lo prathi report ki business question & insight rayandi.
>
> Happy Querying! — **Engineerudu team**

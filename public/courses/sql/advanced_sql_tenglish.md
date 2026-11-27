# Advanced SQL — 20 Days

> **Namaskaram Students!**
> 30 Days of SQL complete chesara? Super! Ippudu manam **industry level SQL** nerchukundam.
> Ee 20 days lo window functions, recursive queries, analytics patterns, performance tuning, transactions & locking, real interview problems — anni **deep ga** chuddam.
> Prathi example ni **Run** chesi chudandi, values maarchi malli run cheyandi. Ala ne SQL vasthundi!


## Table of Contents

| Phase | Days | Topics |
|---|---|---|
| **Phase 1** | Days 1–5 | Advanced Querying Foundations (Execution order, NULLs, JOIN patterns, Subqueries, CTEs) |
| **Phase 2** | Days 6–10 | Window Functions & Analytics (Ranking, Frames, LAG/LEAD, Gaps & Islands, Business metrics) |
| **Phase 3** | Days 11–15 | Hierarchies, Data Modeling & Data Quality (Recursive CTEs, Normalization, Star schema, Data cleaning) |
| **Phase 4** | Days 16–20 | Performance, Concurrency & Production SQL (Indexes, EXPLAIN, Optimization, Locking, Interview masterclass) |


# PHASE 1 — Advanced Querying Foundations


## Day 1 — Advanced SQL Mindset & Query Execution Order

Advanced SQL ante kotha keywords nerchukovadam matrame kaadu. **Database query ni ela "think" chesthundo** artham chesukovadam. Adi artham aithe, complex queries kuda simple ga rayochu.


### 1. Ee course evariki?

- **30 Days of SQL** (or SELECT, WHERE, GROUP BY, JOINs, subqueries basics) telisina vallaki
- Data Analyst, Backend Developer, Data Engineer interviews ki prepare ayye vallaki
- Office lo already SQL rasthunna, kani **"ee query enduku slow?"**, **"window function ela?"** ani doubts unna vallaki

**Ee course complete chesaka meeru cheyagaligevi:**
- Top-N per group, running totals, month-over-month growth lanti **analytics reports**
- Org chart, category tree lanti **hierarchical data** ni recursive queries tho handle cheyadam
- **Slow queries** ni EXPLAIN tho analyse chesi fix cheyadam
- **Transactions & locking** problems (lost updates, deadlocks) ni artham chesukovadam
- Real company **SQL interview rounds** confident ga clear cheyadam


### 2. Mana Practice Database

Ee course lo anni examples okate practice database meeda run avuthayi. Prathi code block lo **Run** button undi — click chesthe result kindane vasthundi. Footer lo **Tables** click chesthe anni tables & columns kanipisthayi.

| Table | Enduku use chestham |
|---|---|
| `employees`, `departments` | Salaries, ranking, org chart (manager_id) |
| `students` | Marks analysis, NULL handling |
| `app_users`, `app_orders` | Revenue, cohorts, retention, RFM analysis |
| `logins` | Streaks, gaps & islands |
| `page_views`, `funnel_events` | Sessionization, conversion funnels |
| `bank_txns`, `accounts` | Running balance, transactions |
| `routes`, `category_tree` | Recursive queries (graphs & trees) |
| `customers`, `orders`, `products`, `order_items` | E-commerce queries |

Mundu oka sari data chuddam:

```sql
SELECT * FROM employees;
```

```sql
SELECT * FROM app_orders
ORDER BY order_date
LIMIT 10;
```

> **Note:** Playground lo meeru data ni change chesthe (INSERT/UPDATE/DELETE), aa changes ee page lo unnantha sepu untayi. **Reset data** button tho original data malli vasthundi.


### 3. Logical Query Processing Order (Chala Important!)

Manam SQL ni ee order lo **rastham**:

```text
SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT
```

Kani database ee order lo **execute** chesthundi:

| Step | Clause | Em jaruguthundi |
|---|---|---|
| 1 | `FROM` / `JOIN` | Tables ni teesukuni join chesthundi |
| 2 | `WHERE` | Rows ni filter chesthundi (group cheyaka mundu) |
| 3 | `GROUP BY` | Rows ni groups ga chesthundi |
| 4 | `HAVING` | Groups ni filter chesthundi |
| 5 | `SELECT` | Columns, expressions, aliases calculate chesthundi |
| 6 | Window functions | `OVER()` calculations (SELECT lone, kani GROUP BY tarvatha) |
| 7 | `DISTINCT` | Duplicate rows teesesthundi |
| 8 | `ORDER BY` | Sort chesthundi |
| 9 | `LIMIT` / `OFFSET` | Kavalasina rows matrame isthundi |

**Ee order telisthe chala errors ki reason artham avuthundi.** Example: `SELECT` lo pettina alias ni `WHERE` lo vadalemu — endukante WHERE (step 2) SELECT (step 5) kanna mundu run avuthundi.

```sql
-- MySQL only: ❌ Error — Unknown column 'annual' in 'where clause'
SELECT name, salary * 12 AS annual
FROM employees
WHERE annual > 1000000;
```

> **Note:** Playground engine (SQLite) ee alias ni allow chesthundi — adi SQLite special feature. **MySQL, PostgreSQL, SQL Server** lo idi error. Anduke ee block ki Run button ledu. Interviews & office lo MySQL rules follow avvandi.

**Fix 1:** Expression ni WHERE lo malli rayandi:

```sql
SELECT name, salary * 12 AS annual
FROM employees
WHERE salary * 12 > 1000000;
```

**Fix 2:** Derived table / CTE vadandi (Day 5 lo deep ga chuddam):

```sql
WITH emp AS (
  SELECT name, salary * 12 AS annual
  FROM employees
)
SELECT * FROM emp
WHERE annual > 1000000;
```

> **Tip:** `ORDER BY` step 8 lo run avuthundi, anduke ORDER BY lo alias vadochu. Example: `ORDER BY annual DESC` work avuthundi.

```sql
SELECT name, salary * 12 AS annual
FROM employees
ORDER BY annual DESC
LIMIT 3;
```


### 4. WHERE vs HAVING — Execution order tho artham chesukundam

- `WHERE` → individual **rows** ni filter (aggregate functions vadalemu)
- `HAVING` → **groups** ni filter (aggregate functions vadochu)

```sql
-- 2018 nunchi join ayina employees lo, average salary 60000 kanna ekkuva unna departments
SELECT department, COUNT(*) AS emp_count, AVG(salary) AS avg_salary
FROM employees
WHERE join_date >= '2018-01-01'        -- step 2: rows filter
GROUP BY department                    -- step 3
HAVING AVG(salary) > 60000;            -- step 4: groups filter
```

> **Performance Tip:** Filter cheyyagaligina condition ni **WHERE lo pettandi, HAVING lo kaadu**. WHERE mundu rows ni taggisthe, GROUP BY ki takkuva pani untundi.


### 5. NULL & Three-Valued Logic

SQL lo condition result **TRUE, FALSE, or UNKNOWN** — moodu values. `NULL` tho edaina compare chesthe result **UNKNOWN**. WHERE clause **TRUE** rows ni matrame isthundi.

| Expression | Result |
|---|---|
| `NULL = NULL` | UNKNOWN (TRUE kaadu!) |
| `NULL <> 'CSE'` | UNKNOWN |
| `5 + NULL` | NULL |
| `NULL IS NULL` | TRUE |
| `TRUE AND UNKNOWN` | UNKNOWN |
| `TRUE OR UNKNOWN` | TRUE |

Mana `employees` table lo **Kavya N** ki department `NULL`. Ippudu chudandi:

```sql
-- CSE kaani employees andaru vasthara?
SELECT name, department
FROM employees
WHERE department <> 'CSE';
```

Kavya ee result lo **raadu**! `NULL <> 'CSE'` → UNKNOWN → row filter avuthundi. Correct ga rayali ante:

```sql
SELECT name, department
FROM employees
WHERE department <> 'CSE' OR department IS NULL;
```

MySQL lo **NULL-safe equality operator** `<=>` undi — `NULL <=> NULL` is TRUE:

```sql
SELECT name, department
FROM employees
WHERE NOT (department <=> 'CSE');
```

> **Warning:** `WHERE column = NULL` eppudu **0 rows** isthundi. Eppudu `IS NULL` / `IS NOT NULL` vadandi.


### 6. Readable SQL rayadam — Professional Habits

Company lo mee query ni vere vallu kuda chaduvutharu. Ee rules follow avvandi:

1. **Keywords UPPERCASE**, table/column names lowercase
2. Prathi major clause **kotha line** lo
3. **Meaningful aliases** — `e`, `d` kanna `emp`, `dept` better (chinna queries lo short aliases ok)
4. Complex logic ki **CTEs** vadandi — nested subqueries kanna chala readable
5. **Comments** tho "enduku" explain cheyandi, "em" kaadu
6. `SELECT *` production code lo avoid cheyandi — kavalasina columns matrame

```sql
-- Department wise: employees count & total salary cost (only departments with 2+ people)
SELECT
  dept.dept_name,
  COUNT(emp.emp_id) AS headcount,
  SUM(emp.salary)   AS salary_cost
FROM departments AS dept
JOIN employees   AS emp ON emp.dept_id = dept.dept_id
GROUP BY dept.dept_name
HAVING COUNT(emp.emp_id) >= 2
ORDER BY salary_cost DESC;
```


### 7. Playground vs MySQL — Gurthu pettukovalsinavi

Playground lo SQL mee browser lone **SQLite** engine tho run avuthundi. Course lo MySQL syntax rasthunnam — common MySQL functions (DATE_ADD, DATEDIFF, DATE_FORMAT, GROUP_CONCAT, IF, LEFT...) automatically work avuthayi. Konni differences:

| Topic | MySQL | Playground (SQLite) |
|---|---|---|
| Integer division `5 / 2` | 2.5000 | 2 |
| Stored procedures, triggers, users, GRANT | Support undi | Run avvavu (code chupistham, Copy chesi MySQL lo try cheyandi) |
| `EXPLAIN` output | MySQL format | SQLite "query plan" format |
| `SELECT ... FOR UPDATE`, isolation levels | Support undi | Run avvavu (concept explain chestham) |

Integer division problem avoid cheyadaniki **eppudu `100.0` or `1.0 *`** vadandi — ee habit MySQL lo kuda safe:

```sql
SELECT
  5 / 2        AS int_division,
  5 * 1.0 / 2  AS decimal_division,
  ROUND(3 * 100.0 / 7, 2) AS percentage;
```


### Day 1 Homework

1. `employees` lo **2020 kanna mundu join ayi**, salary **90000 kanna ekkuva** unna vallanu list cheyandi — annual salary column kuda chupinchandi, annual salary descending order lo.
2. `students` lo `marks` NULL unna students tho kalipi, **80 kanna takkuva** marks unna (or marks lenivalla) list rayandi.
3. Ee query lo error enduku vasthundo execution order tho explain cheyandi: `SELECT department, COUNT(*) AS c FROM employees WHERE c > 1 GROUP BY department;` Taruvatha correct cheyandi.
4. `app_orders` lo **Cancelled kaani** orders ki status wise count & total amount kanukkondi.


### Common Mistakes (Day 1)

| Mistake | Em avuthundi | Correct way |
|---|---|---|
| SELECT alias ni WHERE lo vadadam | MySQL error: Unknown column | Expression repeat or CTE |
| Aggregate ni WHERE lo (`WHERE COUNT(*) > 1`) | "Invalid use of group function" | HAVING |
| `WHERE col = NULL` | Eppudu 0 rows | `IS NULL` |
| `col <> 'X'` NULL rows ni kuda isthundi anukovadam | NULL rows miss | `OR col IS NULL` / `NOT (col <=> 'X')` |
| `COUNT(*) / total * 100` | Integer division → 0 | `100.0 * COUNT(*) / total` |


### Interview Questions (Day 1)

**Q1. SQL query execution order cheppandi.**
FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → window functions → DISTINCT → ORDER BY → LIMIT. Anduke alias WHERE lo vadalemu, kani ORDER BY lo vadochu.

**Q2. WHERE & HAVING difference?**
WHERE rows ni grouping **mundu** filter chesthundi (aggregates vadalemu). HAVING groups ni grouping **tarvatha** filter chesthundi (aggregates vadochu). Performance kosam possible ainantha filter WHERE lo.

**Q3. `NULL = NULL` result enti?**
UNKNOWN (TRUE kaadu). WHERE UNKNOWN rows ni drop chesthundi. NULL check ki `IS NULL`, NULL-safe compare ki MySQL lo `<=>`.


### Homework Solutions (Day 1)

```sql
-- 1. 2020 mundu join + salary > 90000, annual salary tho
SELECT name, join_date, salary, salary * 12 AS annual_salary
FROM employees
WHERE join_date < '2020-01-01' AND salary > 90000
ORDER BY annual_salary DESC;
```

```sql
-- 2. Marks < 80 or marks NULL
SELECT name, marks
FROM students
WHERE marks < 80 OR marks IS NULL
ORDER BY marks;
```

**3. Explanation:** `c` alias SELECT (step 5) lo create avuthundi, WHERE (step 2) run ayyetappatiki ledu. Mariyu COUNT aggregate — WHERE lo vadalemu. Correct:

```sql
SELECT department, COUNT(*) AS c
FROM employees
GROUP BY department
HAVING COUNT(*) > 1;
```

```sql
-- 4. Cancelled kaani orders: status wise count & total
SELECT status, COUNT(*) AS orders, SUM(amount) AS total_amount
FROM app_orders
WHERE status <> 'Cancelled'
GROUP BY status;
```


### Summary

| Concept | Key Point |
|---|---|
| Logical order | FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT |
| Alias in WHERE | Vadalemu — expression repeat cheyandi or CTE vadandi |
| WHERE vs HAVING | Rows vs groups; possible ainantha varaku WHERE lo filter |
| NULL logic | Comparisons with NULL → UNKNOWN; IS NULL / `<=>` vadandi |
| Division | Percentages ki 100.0 vadandi |

> **Next Day (Day 2):** NULLs deep dive, CASE expressions & Conditional Aggregation — reports rayadaniki most used technique!


## Day 2 — NULLs, CASE & Conditional Aggregation

Real company data lo **NULLs everywhere**. Mariyu managers adige reports lo 80% "**ee category lo enni, aa category lo enni**" type questions. Ee rendu problems ki solutions ivvala chuddam.


### 1. COUNT(*) vs COUNT(column) vs COUNT(DISTINCT column)

| Function | Em count chesthundi |
|---|---|
| `COUNT(*)` | Anni rows (NULLs tho kalipi) |
| `COUNT(column)` | Aa column **NULL kaani** rows matrame |
| `COUNT(DISTINCT column)` | Unique, non-NULL values |

```sql
SELECT
  COUNT(*)                   AS total_employees,
  COUNT(email)               AS with_email,
  COUNT(*) - COUNT(email)    AS without_email,
  COUNT(department)          AS with_department,
  COUNT(DISTINCT department) AS unique_departments
FROM employees;
```

> **Interview Tip:** "COUNT(*) and COUNT(column) difference enti?" — chala common question. Answer: COUNT(column) NULLs ni ignore chesthundi.

Aggregate functions (`SUM`, `AVG`, `MIN`, `MAX`) kuda **NULLs ni ignore** chesthayi. Idi AVG lo pedda difference chesthundi:

```sql
-- Suresh Goud marks NULL (exam raayaledu)
SELECT
  AVG(marks)                 AS avg_ignoring_null,   -- 9 students meeda average
  SUM(marks) * 1.0 / COUNT(*) AS avg_treating_null_as_zero  -- 10 students meeda
FROM students;
```

Business question batti edi correct o decide cheyali — "exam raasina vallaki average" aa, or "class average (absent = 0)" aa?


### 2. COALESCE & NULLIF

**COALESCE(a, b, c, ...)** — first non-NULL value isthundi.

```sql
SELECT
  name,
  COALESCE(email, 'no-email@company.in') AS contact_email,
  COALESCE(department, 'Unassigned')     AS department
FROM employees;
```

**NULLIF(a, b)** — a = b aithe NULL, lekapothe a. **Divide by zero** avoid cheyadaniki best trick:

```sql
-- Prathi user ki: cancelled orders percentage
SELECT
  user_id,
  COUNT(*) AS total_orders,
  SUM(CASE WHEN status = 'Cancelled' THEN 1 ELSE 0 END) AS cancelled,
  ROUND(100.0 * SUM(CASE WHEN status = 'Cancelled' THEN 1 ELSE 0 END)
        / NULLIF(COUNT(*), 0), 1) AS cancel_pct
FROM app_orders
GROUP BY user_id;
```

> **Tip:** `x / NULLIF(y, 0)` — y zero aithe result NULL avuthundi, query crash avvadu. MySQL lo division by zero NULL isthundi kani strict mode lo error raavachu — NULLIF eppudu safe.


### 3. NOT IN + NULL Trap (Real Production Bug!)

Idi chala experienced developers ni kuda confuse chesthundi. Question: **Employees leni department lo unna students** evaru?

```sql
-- Employees table lo dept_id list lo LENI students
SELECT name, dept_id
FROM students
WHERE dept_id NOT IN (SELECT dept_id FROM employees);
```

Result: **0 rows!** Enduku? `employees` lo Kavya ki `dept_id` NULL. `NOT IN (1, 2, 3, 5, NULL)` ante `dept_id <> 1 AND ... AND dept_id <> NULL` — chivari part eppudu UNKNOWN, so motham condition UNKNOWN avuthundi.

**Fix 1 — NOT EXISTS (Recommended):**

```sql
SELECT s.name, s.dept_id
FROM students AS s
WHERE NOT EXISTS (
  SELECT 1
  FROM employees AS e
  WHERE e.dept_id = s.dept_id
);
```

Ippudu Mahesh Babu (CIVIL, dept 4) vasthadu. Divya Teja kuda vasthundi — aame `dept_id` NULL, so match ayye employee ledu.

**Fix 2 — Subquery lo NULLs filter cheyandi:**

```sql
SELECT name, dept_id
FROM students
WHERE dept_id NOT IN (
  SELECT dept_id FROM employees WHERE dept_id IS NOT NULL
);
```

> **Warning:** Subquery column lo NULL vachche chance unte **NOT IN vadakandi**. NOT EXISTS eppudu correct ga work chesthundi, mariyu chala databases lo fast kuda.


### 4. CASE Expressions — Full Power

**Searched CASE** (most used):

```sql
SELECT
  name,
  salary,
  CASE
    WHEN salary >= 100000 THEN 'Senior Band'
    WHEN salary >= 60000  THEN 'Mid Band'
    WHEN salary >= 30000  THEN 'Junior Band'
    ELSE 'Intern Band'
  END AS salary_band
FROM employees
ORDER BY salary DESC;
```

> **Note:** CASE **top to bottom** check chesthundi, first TRUE condition daggara aagipothundi. Anduke conditions ni **big nunchi small** order lo rayandi.

**CASE in ORDER BY — Custom sort order:**

```sql
-- Status ni business priority order lo chupinchu: Pending first, tarvatha Shipped, Delivered
SELECT order_id, status, amount
FROM orders
ORDER BY
  CASE status
    WHEN 'Pending'   THEN 1
    WHEN 'Shipped'   THEN 2
    WHEN 'Delivered' THEN 3
    ELSE 4
  END,
  amount DESC;
```

**CASE in GROUP BY — Custom buckets:**

```sql
SELECT
  CASE
    WHEN marks >= 90 THEN 'A (90+)'
    WHEN marks >= 75 THEN 'B (75-89)'
    WHEN marks >= 60 THEN 'C (60-74)'
    WHEN marks IS NULL THEN 'Absent'
    ELSE 'D (<60)'
  END AS grade,
  COUNT(*) AS students
FROM students
GROUP BY grade
ORDER BY grade;
```


### 5. Conditional Aggregation (Pivot Reports)

Idi **Day 2 lo most important technique**. Oka single query tho multiple counts/sums — oka row lo.

Pattern:

```text
SUM(CASE WHEN condition THEN value ELSE 0 END)
COUNT(CASE WHEN condition THEN 1 END)        -- ELSE ledu → NULL → count avvadu
```

**Example: Monthly order report — status wise columns:**

```sql
SELECT
  DATE_FORMAT(order_date, '%Y-%m') AS month,
  COUNT(*) AS total_orders,
  COUNT(CASE WHEN status = 'Delivered' THEN 1 END) AS delivered,
  COUNT(CASE WHEN status = 'Cancelled' THEN 1 END) AS cancelled,
  COUNT(CASE WHEN status = 'Returned'  THEN 1 END) AS returned,
  SUM(CASE WHEN status = 'Delivered' THEN amount ELSE 0 END) AS delivered_revenue
FROM app_orders
GROUP BY DATE_FORMAT(order_date, '%Y-%m')
ORDER BY month;
```

**Example: Department wise salary bands (pivot):**

```sql
SELECT
  COALESCE(department, 'Unassigned') AS department,
  SUM(CASE WHEN salary >= 100000 THEN 1 ELSE 0 END) AS senior,
  SUM(CASE WHEN salary >= 60000 AND salary < 100000 THEN 1 ELSE 0 END) AS mid,
  SUM(CASE WHEN salary < 60000 THEN 1 ELSE 0 END) AS junior
FROM employees
GROUP BY COALESCE(department, 'Unassigned');
```

**MySQL shortcut:** MySQL lo boolean expression 1 or 0 isthundi, so `SUM(status = 'Delivered')` kuda work avuthundi:

```sql
SELECT
  SUM(status = 'Delivered') AS delivered,
  SUM(status <> 'Delivered') AS not_delivered
FROM app_orders;
```

> **Tip:** Portable code (PostgreSQL, SQL Server lo kuda work avvali ante) kosam `SUM(CASE WHEN ... THEN 1 ELSE 0 END)` style vadandi.


### 6. Percentages & Ratios Correct ga

```sql
-- Prathi status ki: count & total lo percentage
SELECT
  status,
  COUNT(*) AS orders,
  ROUND(100.0 * COUNT(*) / (SELECT COUNT(*) FROM app_orders), 1) AS pct_of_total
FROM app_orders
GROUP BY status
ORDER BY orders DESC;
```

**Common mistakes:**
- `COUNT(*) / total * 100` → integer division vallana 0 raavachu. **100.0 mundu** pettandi.
- ROUND chivarlo matrame cheyandi — madhyalo round chesthe accuracy pothundi.


### Day 2 Homework

1. `students` table lo department wise: total students, exam raasinavaru (marks NOT NULL), absent count, average marks (1 decimal) — oka query lo.
2. `app_orders` nunchi user wise oka row: total orders, delivered orders, delivered revenue, **delivery success %**.
3. `customers` table lo `NOT IN` vadi "orders leni customers" query rayandi. Taruvatha adhe query ni `NOT EXISTS` tho rayandi. Rendu results compare cheyandi.
4. `employees` ni ee order lo sort cheyandi: first IT department, tarvatha CSE, tarvatha migatha anni (alphabetical), last lo department NULL vallu.


### Common Mistakes (Day 2)

| Mistake | Em avuthundi | Fix |
|---|---|---|
| `NOT IN (subquery)` subquery lo NULL | 0 rows (silent bug) | NOT EXISTS |
| AVG lo NULLs ni zero anukovadam | Expected kanna ekkuva average | `AVG(COALESCE(x, 0))` if business wants |
| `COUNT(CASE WHEN ... THEN 1 ELSE 0 END)` | ELSE 0 kuda count avuthundi — anni rows! | COUNT ki ELSE vaddu, or SUM vadandi |
| CASE conditions chinna-to-pedda order | First match wins — tappu bucket | Strict / pedda condition first |
| Divide by zero | Error / NULL | `NULLIF(denominator, 0)` |


### Interview Questions (Day 2)

**Q1. `COUNT(*)`, `COUNT(1)`, `COUNT(col)` difference?**
`COUNT(*)` & `COUNT(1)` anni rows (same performance MySQL lo). `COUNT(col)` col NULL kaani rows matrame.

**Q2. NOT IN vs NOT EXISTS — eppudu edi?**
Subquery column NULL ayye chance unte NOT IN 0 rows isthundi (three-valued logic). NOT EXISTS eppudu correct, mariyu anti-join ga optimize avuthundi. Default ga NOT EXISTS vadandi.

**Q3. Pivot report MySQL lo ela?**
`SUM(CASE WHEN category = 'X' THEN value ELSE 0 END) AS x` — conditional aggregation; MySQL lo PIVOT keyword ledu.


### Homework Solutions (Day 2)

```sql
-- 1. Department wise: total, exam raasinavaru, absent, average
SELECT
  department,
  COUNT(*)                         AS total_students,
  COUNT(marks)                     AS appeared,
  COUNT(*) - COUNT(marks)          AS absent,
  ROUND(AVG(marks), 1)             AS avg_marks
FROM students
GROUP BY department;
```

```sql
-- 2. User wise delivery success %
SELECT
  user_id,
  COUNT(*) AS total_orders,
  SUM(CASE WHEN status = 'Delivered' THEN 1 ELSE 0 END) AS delivered,
  SUM(CASE WHEN status = 'Delivered' THEN amount ELSE 0 END) AS delivered_revenue,
  ROUND(100.0 * SUM(CASE WHEN status = 'Delivered' THEN 1 ELSE 0 END) / COUNT(*), 1) AS success_pct
FROM app_orders
GROUP BY user_id
ORDER BY success_pct, user_id;
```

```sql
-- 3. NOT IN vs NOT EXISTS (orders.customer_id lo NULL ledu kabatti rendu same result)
SELECT full_name FROM customers
WHERE customer_id NOT IN (SELECT customer_id FROM orders);

SELECT c.full_name FROM customers AS c
WHERE NOT EXISTS (SELECT 1 FROM orders AS o WHERE o.customer_id = c.customer_id);
```

```sql
-- 4. IT first, CSE second, others alphabetical, NULL last
SELECT name, department
FROM employees
ORDER BY
  CASE
    WHEN department = 'IT'  THEN 1
    WHEN department = 'CSE' THEN 2
    WHEN department IS NULL THEN 4
    ELSE 3
  END,
  department,
  name;
```


### Summary

| Concept | Key Point |
|---|---|
| COUNT(col) | NULLs count avvavu |
| Aggregates | SUM/AVG/MIN/MAX NULLs ni ignore chesthayi |
| COALESCE | First non-NULL value |
| NULLIF(x, 0) | Divide-by-zero protection |
| NOT IN + NULL | 0 rows trap — NOT EXISTS vadandi |
| Conditional aggregation | `SUM(CASE WHEN ...)` — pivot reports |

> **Next Day (Day 3):** Advanced JOIN Patterns — semi joins, anti joins, non-equi joins & join fan-out trap!


## Day 3 — Advanced JOIN Patterns

INNER, LEFT JOIN basics meeku telusu. Ivvala **real projects lo vache JOIN patterns** & **silent bugs** chuddam — ivi wrong numbers isthayi kani error ivvavu, anduke danger.


### 1. Join Fan-out Trap (Wrong totals — No error!)

Question: **Prathi user ki total order amount & total logins.**

Naive query:

```sql
-- ❌ Wrong numbers ivvadaniki chance unna query (error raadu, kani totals tappu!)
SELECT
  u.user_id,
  u.name,
  SUM(o.amount)  AS total_amount,
  COUNT(l.login_date) AS total_logins
FROM app_users AS u
JOIN app_orders AS o ON o.user_id = u.user_id
JOIN logins     AS l ON l.user_id = u.user_id
GROUP BY u.user_id, u.name;
```

Run chesi chudandi — Ravi (user 1) ki 7 orders, 6 logins unnayi. Join tarvatha **7 × 6 = 42 rows** avuthayi! So prathi order amount 6 sarlu add ayyindi (real total 8440, kani 50640 vachindi), logins 7 sarlu count ayyayi (6 kaadu, 42). Kiran, Priya lanti login cheyani users asalu result lone raaledu. Idi **fan-out** (row explosion).

> **Note:** Pai block lo `❌` comment pettina examples "tappu" patterns. Vati result ni correct version tho compare cheyandi.

**Fix: Mundu aggregate chesi, tarvatha join cheyandi:**

```sql
WITH order_totals AS (
  SELECT user_id, SUM(amount) AS total_amount, COUNT(*) AS orders
  FROM app_orders
  GROUP BY user_id
),
login_totals AS (
  SELECT user_id, COUNT(*) AS total_logins
  FROM logins
  GROUP BY user_id
)
SELECT
  u.user_id,
  u.name,
  COALESCE(o.total_amount, 0) AS total_amount,
  COALESCE(o.orders, 0)       AS orders,
  COALESCE(l.total_logins, 0) AS total_logins
FROM app_users AS u
LEFT JOIN order_totals AS o ON o.user_id = u.user_id
LEFT JOIN login_totals AS l ON l.user_id = u.user_id
ORDER BY u.user_id;
```

> **Golden Rule:** Rendu "one-to-many" relationships ni okesari join chesi aggregate cheyakandi. **Prathi child table ni separate ga aggregate chesi** taruvatha join cheyandi.

**Fan-out ni ela detect cheyali?** Join mundu & tarvatha row count compare cheyandi:

```sql
SELECT
  (SELECT COUNT(*) FROM app_orders) AS orders_rows,
  (SELECT COUNT(*) FROM app_orders AS o JOIN logins AS l ON l.user_id = o.user_id) AS after_join_rows;
```


### 2. Semi Join — "Unna vallu" (EXISTS)

Question: **Kanisam oka order chesina customers.**

JOIN vadithe, ekkuva orders unna customer **repeat** avutharu:

```sql
-- Customer repeat avutharu (Ramya ki 2 orders, Sai ki 2 orders)
SELECT c.full_name
FROM customers AS c
JOIN orders AS o ON o.customer_id = c.customer_id;
```

**Semi join** — match unte row oka sari matrame vasthundi:

```sql
SELECT c.customer_id, c.full_name
FROM customers AS c
WHERE EXISTS (
  SELECT 1
  FROM orders AS o
  WHERE o.customer_id = c.customer_id
);
```

> **Tip:** `EXISTS` lo `SELECT 1`, `SELECT *` emaina parledu — database first match dorakagane aagipothundi. Anduke EXISTS chala efficient.


### 3. Anti Join — "Leni vallu" (3 Ways)

Question: **Okka order kuda cheyani customers.**

**Way 1: NOT EXISTS (Best, NULL safe):**

```sql
SELECT c.customer_id, c.full_name
FROM customers AS c
WHERE NOT EXISTS (
  SELECT 1 FROM orders AS o
  WHERE o.customer_id = c.customer_id
);
```

**Way 2: LEFT JOIN + IS NULL:**

```sql
SELECT c.customer_id, c.full_name
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.customer_id
WHERE o.order_id IS NULL;
```

**Way 3: NOT IN (NULL trap — Day 2 gurthundi kada!):**

```sql
SELECT customer_id, full_name
FROM customers
WHERE customer_id NOT IN (SELECT customer_id FROM orders);
```

| Method | NULL safe? | Readability | Performance (MySQL 8) |
|---|---|---|---|
| NOT EXISTS | Yes | Good | Excellent (anti-join optimization) |
| LEFT JOIN + IS NULL | Yes | Medium | Excellent |
| NOT IN | **No** | Good | Good |

> **Warning:** LEFT JOIN + IS NULL lo `WHERE` lo check chese column right table lo **NOT NULL column** (primary key laantidi) undali. Lekapothe wrong results.


### 4. Self Join — Same table tho compare

**Classic interview question: Manager kanna ekkuva salary teesukune employees.**

```sql
SELECT
  e.name   AS employee,
  e.salary AS emp_salary,
  m.name   AS manager,
  m.salary AS mgr_salary
FROM employees AS e
JOIN employees AS m ON m.emp_id = e.manager_id
WHERE e.salary > m.salary;
```

Deepika S (98000) manager Padma Priya (95000) kanna ekkuva teesukuntundi.

**Prathi employee tho paatu manager name (manager leni vallu kuda):**

```sql
SELECT
  e.name AS employee,
  COALESCE(m.name, '— (Top Boss)') AS manager
FROM employees AS e
LEFT JOIN employees AS m ON m.emp_id = e.manager_id
ORDER BY e.emp_id;
```

**Same department lo pairs (duplicates lekunda):**

```sql
-- e1.emp_id < e2.emp_id → (A,B) & (B,A) rendu raavu, (A,A) kuda raadu
SELECT e1.name AS colleague_1, e2.name AS colleague_2, e1.department
FROM employees AS e1
JOIN employees AS e2
  ON e1.department = e2.department
 AND e1.emp_id < e2.emp_id
ORDER BY e1.department;
```


### 5. Non-Equi Joins (= kaakunda vere conditions)

JOIN condition eppudu `=` avvalsina avasaram ledu. `BETWEEN`, `<`, `>=` kuda vadochu.

**Example: Salary grade table tho join:**

```sql
CREATE TABLE salary_grades (
  grade CHAR(1) PRIMARY KEY,
  min_salary INT,
  max_salary INT
);

INSERT INTO salary_grades VALUES
  ('E', 0, 29999),
  ('D', 30000, 59999),
  ('C', 60000, 89999),
  ('B', 90000, 119999),
  ('A', 120000, 999999);

SELECT e.name, e.salary, g.grade
FROM employees AS e
JOIN salary_grades AS g
  ON e.salary BETWEEN g.min_salary AND g.max_salary
ORDER BY e.salary DESC;
```

CASE tho kuda cheyochu kada? Cheyochu — kani **grades table lo unte**, HR team grades change chesinappudu query maarchalsina avasaram ledu. Idi **data-driven design**.

**Example: Prathi order ki aa time lo active unna "price" (date range join):**

```sql
CREATE TABLE price_history (
  product VARCHAR(50),
  price DECIMAL(10,2),
  valid_from DATE,
  valid_to DATE
);

INSERT INTO price_history VALUES
  ('Laptop', 54999, '2025-01-01', '2025-01-31'),
  ('Laptop', 53999, '2025-02-01', '2025-02-28'),
  ('Laptop', 56999, '2025-03-01', '2025-12-31');

SELECT s.sale_id, s.sale_date, s.amount AS sold_at, p.price AS list_price,
       p.price - s.amount AS discount
FROM sales AS s
JOIN price_history AS p
  ON p.product = s.product
 AND s.sale_date BETWEEN p.valid_from AND p.valid_to
WHERE s.product = 'Laptop';
```


### 6. CROSS JOIN tho Missing Data Fill cheyadam

Report lo **order leni months kuda 0 tho** chupinchali ante? Data lo leni rows ni GROUP BY create cheyaledu. Solution: **all combinations** create chesi LEFT JOIN cheyandi.

```sql
-- Users × Months grid, prathi cell lo revenue (order lekapothe 0)
WITH months AS (
  SELECT DISTINCT DATE_FORMAT(order_date, '%Y-%m') AS month FROM app_orders
),
revenue AS (
  SELECT user_id, DATE_FORMAT(order_date, '%Y-%m') AS month, SUM(amount) AS amount
  FROM app_orders
  GROUP BY user_id, DATE_FORMAT(order_date, '%Y-%m')
)
SELECT u.name, m.month, COALESCE(r.amount, 0) AS revenue
FROM app_users AS u
CROSS JOIN months AS m
LEFT JOIN revenue AS r ON r.user_id = u.user_id AND r.month = m.month
WHERE u.user_id IN (1, 2)
ORDER BY u.name, m.month;
```


### 7. LEFT JOIN lo WHERE vs ON (Silent bug!)

```sql
-- ❌ LEFT JOIN INNER JOIN laaga maaripoyindi: orders leni customers vellipoyaru
SELECT c.full_name, o.order_id, o.status
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.customer_id
WHERE o.status = 'Delivered';
```

```sql
-- Correct: right table condition ON lo pettandi → anni customers untaru
SELECT c.full_name, o.order_id, o.status
FROM customers AS c
LEFT JOIN orders AS o
  ON o.customer_id = c.customer_id
 AND o.status = 'Delivered';
```

> **Rule:** LEFT JOIN lo **right table meeda filter** → `ON` lo. **Final result filter** (left table meeda) → `WHERE` lo.


### Day 3 Homework

1. `app_users` lo **kanisam oka Delivered order** unna users ni EXISTS tho kanukkondi.
2. `app_users` lo **eppudu login avvani** users ni 2 different methods tho kanukkondi.
3. `employees` lo **same city lo unna** employee pairs (duplicates lekunda) list cheyandi.
4. Fan-out bug unna oka query rasi (`app_users` + `app_orders` + `funnel_events`), adi ela tappu chesindo explain chesi, CTE tho fix cheyandi.
5. `salary_grades` table vadi, prathi grade lo enni employees unnaro (employees leni grades kuda 0 tho) chupinchandi.


### Common Mistakes (Day 3)

| Mistake | Em avuthundi | Fix |
|---|---|---|
| Rendu one-to-many tables join chesi SUM | Fan-out — totals multiply | Separate ga aggregate, tarvatha join |
| Fan-out ni `DISTINCT` tho "fix" | `SUM(DISTINCT amount)` — same amount unna different orders kuda merge! | Pre-aggregate CTEs |
| LEFT JOIN right-table filter WHERE lo | INNER JOIN laaga maaripothundi | Condition ON lo |
| LEFT JOIN + IS NULL lo nullable column check | Tappu matches | Right table PK check |
| Self join lo `<>` vadadam | Prathi pair rendu sarlu | `a.id < b.id` |


### Interview Questions (Day 3)

**Q1. Join fan-out ante enti? Ela detect chestharu?**
One-to-many join tarvatha rows multiply avvadam — aggregates inflate avuthayi. Join mundu/tarvatha row counts compare, or grain (prathi row em represent chesthundi) check.

**Q2. Semi join vs anti join?**
Semi join = "match unna left rows" (EXISTS) — left row repeat avvadu. Anti join = "match leni left rows" (NOT EXISTS / LEFT JOIN IS NULL).

**Q3. Non-equi join example?**
Salary grades (`salary BETWEEN min AND max`), price validity periods (`date BETWEEN valid_from AND valid_to`), overlapping bookings.


### Homework Solutions (Day 3)

```sql
-- 1. Kanisam oka Delivered order unna users
SELECT u.user_id, u.name
FROM app_users AS u
WHERE EXISTS (
  SELECT 1 FROM app_orders AS o
  WHERE o.user_id = u.user_id AND o.status = 'Delivered'
);
```

```sql
-- 2. Eppudu login avvani users — 2 methods
SELECT u.user_id, u.name FROM app_users AS u
WHERE NOT EXISTS (SELECT 1 FROM logins AS l WHERE l.user_id = u.user_id);

SELECT u.user_id, u.name
FROM app_users AS u
LEFT JOIN logins AS l ON l.user_id = u.user_id
WHERE l.user_id IS NULL;
```

```sql
-- 3. Same city employee pairs
SELECT a.name AS emp1, b.name AS emp2, a.city
FROM employees AS a
JOIN employees AS b ON a.city = b.city AND a.emp_id < b.emp_id
ORDER BY a.city;
```

```sql
-- 4. Fan-out fix: orders & funnel events separate ga aggregate
WITH o AS (
  SELECT user_id, COUNT(*) AS orders, SUM(amount) AS spend
  FROM app_orders GROUP BY user_id
),
f AS (
  SELECT user_id, COUNT(*) AS events FROM funnel_events GROUP BY user_id
)
SELECT u.user_id, u.name,
       COALESCE(o.orders, 0) AS orders, COALESCE(o.spend, 0) AS spend,
       COALESCE(f.events, 0) AS funnel_events
FROM app_users AS u
LEFT JOIN o ON o.user_id = u.user_id
LEFT JOIN f ON f.user_id = u.user_id
ORDER BY u.user_id;
```

```sql
-- 5. Prathi grade lo employees (0 unna grades kuda)
SELECT g.grade, COUNT(e.emp_id) AS employees
FROM salary_grades AS g
LEFT JOIN employees AS e ON e.salary BETWEEN g.min_salary AND g.max_salary
GROUP BY g.grade
ORDER BY g.grade;
```


### Summary

| Pattern | Use case | Key syntax |
|---|---|---|
| Fan-out fix | Multiple child tables totals | Aggregate first, then join |
| Semi join | "Has at least one" | `WHERE EXISTS (...)` |
| Anti join | "Has none" | `NOT EXISTS` / `LEFT JOIN ... IS NULL` |
| Self join | Row vs row in same table | Table ni 2 aliases tho |
| Non-equi join | Ranges, bands, date validity | `ON x BETWEEN a AND b` |
| Cross join fill | Missing rows as 0 | Grid + LEFT JOIN |
| LEFT JOIN filter | Right table condition | `ON` lo pettandi |

> **Next Day (Day 4):** Subqueries Mastery & Set Operations — correlated subqueries, ANY/ALL, UNION/INTERSECT/EXCEPT!


## Day 4 — Subqueries Mastery & Set Operations

Subqueries basics telusu. Ivvala **types, performance, mariyu eppudu edi vadali** ane decision making nerchukundam.


### 1. Subquery Types — Quick Map

| Type | Ekkada | Returns | Example |
|---|---|---|---|
| Scalar | SELECT, WHERE | 1 value | `(SELECT AVG(salary) FROM employees)` |
| Row/Column list | WHERE ... IN | Oka column, many rows | `IN (SELECT dept_id ...)` |
| Table (Derived table) | FROM | Full table | `FROM (SELECT ...) AS t` |
| Correlated | SELECT, WHERE | Outer row meeda depend | `WHERE salary > (SELECT AVG ... WHERE d = outer.d)` |


### 2. Scalar Subqueries

```sql
-- Prathi employee salary vs company average
SELECT
  name,
  salary,
  (SELECT ROUND(AVG(salary)) FROM employees) AS company_avg,
  salary - (SELECT ROUND(AVG(salary)) FROM employees) AS diff_from_avg
FROM employees
ORDER BY diff_from_avg DESC;
```

> **Warning:** Scalar subquery **okati kanna ekkuva row** isthe error vasthundi ("Subquery returns more than 1 row"). `MAX()`, `LIMIT 1` or proper WHERE tho single value guarantee cheyandi.


### 3. Correlated Subqueries

Correlated subquery **outer query prathi row ki** malli run avuthundi (logically).

```sql
-- Tama department average kanna ekkuva salary unna employees
SELECT e.name, e.department, e.salary
FROM employees AS e
WHERE e.salary > (
  SELECT AVG(e2.salary)
  FROM employees AS e2
  WHERE e2.department = e.department
);
```

**Performance:** 10 rows ki parledu. 10 lakh rows unte — prathi row ki subquery! Modern optimizers (MySQL 8) chala sarlu rewrite chesthayi, kani guarantee ledu. **Same logic ni derived table JOIN tho:**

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

Day 6 lo **window function** tho inka clean ga rasthamu:

```sql
SELECT name, department, salary, dept_avg
FROM (
  SELECT name, department, salary,
         AVG(salary) OVER (PARTITION BY department) AS dept_avg
  FROM employees
) AS t
WHERE salary > dept_avg;
```


### 4. Correlated Subquery in SELECT — "Latest" per row

```sql
-- Prathi user ki: last order date & last order amount
SELECT
  u.name,
  (SELECT MAX(o.order_date) FROM app_orders AS o WHERE o.user_id = u.user_id) AS last_order_date,
  (SELECT o.amount
     FROM app_orders AS o
    WHERE o.user_id = u.user_id
    ORDER BY o.order_date DESC
    LIMIT 1) AS last_order_amount
FROM app_users AS u;
```

> **Tip:** Rendu kanna ekkuva columns "latest row" nunchi kavali ante, prathi column ki separate subquery kanna **ROW_NUMBER() window function** better (Day 6).


### 5. ANY / ALL (MySQL)

```sql
-- MySQL only: ECE lo andari kanna ekkuva salary unna employees
SELECT name, salary
FROM employees
WHERE salary > ALL (SELECT salary FROM employees WHERE department = 'ECE');
```

`> ALL (...)` ante list lo **max kanna ekkuva**. `> ANY (...)` ante list lo **min kanna ekkuva**. MAX/MIN tho rasthe anni databases lo work avuthundi, readability kuda better:

```sql
SELECT name, salary
FROM employees
WHERE salary > (SELECT MAX(salary) FROM employees WHERE department = 'ECE');
```

> **Warning:** `> ALL (empty list)` eppudu TRUE! ECE lo employees lekapothe anni rows vasthayi. MAX version lo `> NULL` → 0 rows. Rendu behaviour different — careful.


### 6. Set Operations — UNION, UNION ALL, INTERSECT, EXCEPT

Rules: Rendu queries lo **same number of columns**, compatible data types. Column names **first query** nunchi vasthayi.

| Operator | Result | Duplicates |
|---|---|---|
| `UNION` | A + B | Remove chesthundi (sort/hash — slow) |
| `UNION ALL` | A + B | Unchuthundi (fast) |
| `INTERSECT` | A ∩ B (rendu lo unnavi) | Remove |
| `EXCEPT` | A − B (A lo unnavi, B lo lenivi) | Remove |

```sql
-- Customers & employees unna anni cities (unique)
SELECT city FROM customers
UNION
SELECT city FROM employees
ORDER BY city;
```

```sql
-- Customers & employees rendu unna cities
SELECT city FROM customers
INTERSECT
SELECT city FROM employees;
```

```sql
-- Customers unnaru kani employees leni cities (expansion opportunity!)
SELECT city FROM customers
EXCEPT
SELECT city FROM employees;
```

> **Note:** INTERSECT & EXCEPT **MySQL 8.0.31** nunchi support. Paatha MySQL lo `EXISTS` / `NOT EXISTS` tho rayali.

**UNION ALL tho report rows combine cheyadam (very common):**

```sql
-- Oke list lo: department wise totals + grand total row
SELECT department, SUM(salary) AS total_salary
FROM employees
WHERE department IS NOT NULL
GROUP BY department
UNION ALL
SELECT 'GRAND TOTAL', SUM(salary)
FROM employees;
```

> **Performance Tip:** Duplicates raavu ani meeku teliste **UNION ALL** vadandi. UNION unnecessary ga duplicate check chesthundi.


### 7. Subquery vs JOIN vs CTE — Eppudu edi?

| Situation | Best choice |
|---|---|
| "Exists / not exists" check | `EXISTS` / `NOT EXISTS` |
| Other table nunchi columns kavali | `JOIN` |
| Okka value (average, max) compare | Scalar subquery |
| Multi-step logic | `CTE` |
| Same derived result 2 sarlu kavali | `CTE` |
| Group-wise comparison | Window function (Day 6) |


### Day 4 Homework

1. `app_orders` lo **overall average amount** kanna ekkuva unna orders ni, aa difference tho paatu chupinchandi.
2. Prathi `app_users` user ki **first order date** & **first order amount** correlated subqueries tho rayandi.
3. `students` lo tama department average marks kanna ekkuva unna students — correlated subquery & derived table JOIN rendu methods tho.
4. `app_users` cities & `customers` cities lo: rendu lo unnavi, app_users lo matrame unnavi kanukkondi.
5. `ALL` vadakunda: "Andari CSE employees kanna takkuva salary unna employees" query rayandi.


### Common Mistakes (Day 4)

| Mistake | Em avuthundi | Fix |
|---|---|---|
| Scalar subquery multiple rows isthundi | "Subquery returns more than 1 row" | MAX/MIN, LIMIT 1, correct WHERE |
| Big tables meeda correlated subquery in SELECT | Prathi row ki query — slow | JOIN derived table / window |
| UNION vadadam (duplicates raavu ani telisina) | Unnecessary dedupe cost | UNION ALL |
| `> ALL (empty)` | Anni rows TRUE | MAX version / empty case handle |
| Set operations lo column order mismatch | Wrong columns mix | Same order & types |


### Interview Questions (Day 4)

**Q1. Correlated subquery ante?**
Inner query outer row values vadukuntundi — logically prathi outer row ki run avuthundi. Example: "tama department average kanna ekkuva".

**Q2. UNION vs UNION ALL?**
UNION duplicates remove chesthundi (extra sort/hash). UNION ALL anni rows unchuthundi — fast. Duplicates possible kakapothe or kavali ante UNION ALL.

**Q3. EXCEPT leni paatha MySQL lo "A lo undi B lo ledu" ela?**
`NOT EXISTS` or `LEFT JOIN ... WHERE b.key IS NULL`.


### Homework Solutions (Day 4)

```sql
-- 1. Overall average kanna ekkuva orders
SELECT order_id, amount,
       amount - (SELECT ROUND(AVG(amount)) FROM app_orders) AS above_avg_by
FROM app_orders
WHERE amount > (SELECT AVG(amount) FROM app_orders)
ORDER BY amount DESC;
```

```sql
-- 2. First order date & amount per user (correlated)
SELECT
  u.name,
  (SELECT MIN(o.order_date) FROM app_orders AS o WHERE o.user_id = u.user_id) AS first_order_date,
  (SELECT o.amount FROM app_orders AS o
    WHERE o.user_id = u.user_id
    ORDER BY o.order_date, o.order_id
    LIMIT 1) AS first_order_amount
FROM app_users AS u;
```

```sql
-- 3a. Correlated
SELECT s.name, s.department, s.marks
FROM students AS s
WHERE s.marks > (SELECT AVG(s2.marks) FROM students AS s2 WHERE s2.department = s.department);

-- 3b. Derived table JOIN
SELECT s.name, s.department, s.marks
FROM students AS s
JOIN (SELECT department, AVG(marks) AS avg_marks FROM students GROUP BY department) AS d
  ON d.department = s.department
WHERE s.marks > d.avg_marks;
```

```sql
-- 4. Rendu lo unna cities & app_users lo matrame unna cities
SELECT city FROM app_users
INTERSECT
SELECT city FROM customers;

SELECT city FROM app_users
EXCEPT
SELECT city FROM customers;
```

```sql
-- 5. Andari CSE employees kanna takkuva salary (ALL lekunda)
SELECT name, salary
FROM employees
WHERE salary < (SELECT MIN(salary) FROM employees WHERE department = 'CSE');
```


### Summary

| Concept | Key Point |
|---|---|
| Scalar subquery | Exactly 1 value return cheyali |
| Correlated | Outer row ki depend; large data ki JOIN/window better |
| ANY / ALL | MIN / MAX tho rewrite cheyochu (portable) |
| UNION vs UNION ALL | Duplicates ledu ante UNION ALL (fast) |
| INTERSECT / EXCEPT | Common / difference — MySQL 8.0.31+ |

> **Next Day (Day 5):** CTEs Like a Pro — complex reports ni step-by-step building blocks tho ela rayalo!


## Day 5 — CTEs Like a Pro

**CTE (Common Table Expression)** = query lo temporary ga peru pettina result. Complex query ni **LEGO blocks** laaga chinna steps ga break cheyochu. Industry lo analytics queries 80% CTEs tho rastharu.


### 1. Syntax Recap & Multiple CTEs

```text
WITH step1 AS (...),
     step2 AS (... step1 vadochu ...),
     step3 AS (... step1, step2 vadochu ...)
SELECT ... FROM step3;
```

- Okka `WITH` keyword, CTEs madhyalo **comma**
- Prathi CTE **mundu define chesina** CTEs ni vadochu
- CTE ee **okka query** varake untundi (view laaga save avvadu)


### 2. Step-by-Step Report Building

**Business question:** "Prathi user ni segment cheyandi — total spend, order count batti. Prathi segment lo enni users, average spend entha?"

**Step 1:** User wise stats (Delivered orders matrame):

```sql
WITH user_stats AS (
  SELECT
    user_id,
    COUNT(*)    AS orders,
    SUM(amount) AS total_spend
  FROM app_orders
  WHERE status = 'Delivered'
  GROUP BY user_id
)
SELECT * FROM user_stats ORDER BY total_spend DESC;
```

**Step 2:** Segment assign cheyandi:

```sql
WITH user_stats AS (
  SELECT user_id, COUNT(*) AS orders, SUM(amount) AS total_spend
  FROM app_orders
  WHERE status = 'Delivered'
  GROUP BY user_id
),
segmented AS (
  SELECT
    user_id,
    orders,
    total_spend,
    CASE
      WHEN total_spend >= 6000 THEN 'Gold'
      WHEN total_spend >= 3000 THEN 'Silver'
      ELSE 'Bronze'
    END AS segment
  FROM user_stats
)
SELECT * FROM segmented ORDER BY total_spend DESC;
```

**Step 3:** Final summary:

```sql
WITH user_stats AS (
  SELECT user_id, COUNT(*) AS orders, SUM(amount) AS total_spend
  FROM app_orders
  WHERE status = 'Delivered'
  GROUP BY user_id
),
segmented AS (
  SELECT user_id, orders, total_spend,
    CASE
      WHEN total_spend >= 6000 THEN 'Gold'
      WHEN total_spend >= 3000 THEN 'Silver'
      ELSE 'Bronze'
    END AS segment
  FROM user_stats
)
SELECT
  segment,
  COUNT(*)                 AS users,
  ROUND(AVG(total_spend))  AS avg_spend,
  SUM(orders)              AS total_orders
FROM segmented
GROUP BY segment
ORDER BY avg_spend DESC;
```

> **Pro Tip:** Complex query rasetappudu **prathi CTE tarvatha `SELECT * FROM that_cte`** run chesi check cheyandi. Bug ekkada undo ventane telisipothundi. Idi professional debugging technique.


### 3. Same CTE ni 2 sarlu vadadam (Self-join on CTE)

Month-over-month revenue growth — LAG (Day 8) nerchukokamunde, CTE self join tho:

```sql
WITH monthly AS (
  SELECT
    DATE_FORMAT(order_date, '%Y-%m') AS month,
    SUM(amount) AS revenue
  FROM app_orders
  WHERE status = 'Delivered'
  GROUP BY DATE_FORMAT(order_date, '%Y-%m')
)
SELECT
  cur.month,
  cur.revenue,
  prev.revenue AS prev_revenue,
  ROUND(100.0 * (cur.revenue - prev.revenue) / prev.revenue, 1) AS growth_pct
FROM monthly AS cur
LEFT JOIN monthly AS prev
  ON prev.month = DATE_FORMAT(DATE_SUB(CONCAT(cur.month, '-01'), INTERVAL 1 MONTH), '%Y-%m')
ORDER BY cur.month;
```

Ikkada `CONCAT(cur.month, '-01')` tho month ni date ('2025-03-01') ga maarchi, 1 month teesesi, malli 'YYYY-MM' format chesam. Work avuthundi kani chadavadaniki koncham kashtam. **Inko trick:** months ki number ichi, `n - 1` tho join cheyandi:

```sql
WITH monthly AS (
  SELECT
    DATE_FORMAT(order_date, '%Y-%m') AS month,
    SUM(amount) AS revenue
  FROM app_orders
  WHERE status = 'Delivered'
  GROUP BY DATE_FORMAT(order_date, '%Y-%m')
),
numbered AS (
  SELECT month, revenue,
         (SELECT COUNT(*) FROM monthly AS m2 WHERE m2.month <= m1.month) AS n
  FROM monthly AS m1
)
SELECT
  cur.month,
  cur.revenue,
  prev.revenue AS prev_revenue,
  ROUND(100.0 * (cur.revenue - prev.revenue) / prev.revenue, 1) AS growth_pct
FROM numbered AS cur
LEFT JOIN numbered AS prev ON prev.n = cur.n - 1
ORDER BY cur.month;
```

> **Note:** Ee pattern work avuthundi kani clumsy ga undi kada? Anduke window functions (Day 6–8) invent chesaru. Ade result `LAG()` tho 3 lines lo vasthundi.


### 4. CTE tho Data Modify cheyadam

MySQL 8 lo `WITH` ni `UPDATE` / `DELETE` mundu kuda vadochu.

```sql
-- Returned orders ni separate table loki copy chesi, tarvatha delete cheyandi
CREATE TABLE returned_orders AS
SELECT * FROM app_orders WHERE 1 = 0;   -- same structure, empty table

INSERT INTO returned_orders
WITH to_move AS (
  SELECT * FROM app_orders WHERE status = 'Returned'
)
SELECT * FROM to_move;

DELETE FROM app_orders
WHERE order_id IN (SELECT order_id FROM returned_orders);

SELECT * FROM returned_orders;
```

> **Note:** Ee example `app_orders` nunchi Returned order ni **delete** chesindi. Migatha examples original data tho chudali ante, block kindha footer lo **Reset data** click cheyandi.

> **Tip:** `CREATE TABLE new AS SELECT * FROM old WHERE 1 = 0` — data lekunda structure copy cheyadaniki quick trick. (Indexes, constraints copy avvavu — gurthupettukondi.)


### 5. CTE vs Subquery vs View vs Temporary Table

| Feature | CTE | Derived table (subquery) | View | Temporary table |
|---|---|---|---|---|
| Scope | Okka query | Okka query | Permanent (database lo) | Session antha |
| Readability | Excellent | Nested aithe poor | Excellent | Good |
| Reuse in same query | Yes (multiple times) | No (repeat rayali) | Yes | Yes |
| Reuse across queries | No | No | Yes | Same session lo |
| Indexes | No | No | Base tables vi | **Yes, create cheyochu** |
| Best for | Multi-step analytics | Simple one-off | Shared business logic | Huge intermediate results |

**Temporary table example:**

```sql
CREATE TEMPORARY TABLE top_spenders AS
SELECT user_id, SUM(amount) AS total_spend
FROM app_orders
WHERE status = 'Delivered'
GROUP BY user_id
HAVING SUM(amount) >= 5000;

SELECT u.name, t.total_spend
FROM top_spenders AS t
JOIN app_users AS u ON u.user_id = t.user_id
ORDER BY t.total_spend DESC;
```

> **Performance Note:** MySQL lo CTE oka query lo 2+ sarlu reference chesthe, MySQL daanni **materialize** (temporary result store) cheyochu. Large data meeda 5–6 heavy CTEs chain chesthe, konni sarlu temporary table + index create cheyadam fast.


### 6. CTE Naming & Style Guide

- Names **"em undi"** ani cheppali: `monthly_revenue`, `active_users` (`cte1`, `t2` kaadu)
- Prathi CTE **oka responsibility**: filter, aggregate, join, rank — okkati
- Final `SELECT` simple ga undali — anni heavy logic CTEs lo
- Long CTE chains ki chinna comment: `-- step 2: assign segments`


### Day 5 Homework

1. CTEs tho: prathi **city** (app_users.city) ki total users, ordered users, total delivered revenue, revenue per user.
2. `app_orders` nunchi "**repeat customers**" (2+ delivered orders) & "**one-time customers**" count — 2 CTEs tho.
3. `students` nunchi: department average marks kanna ekkuva unna students count, prathi department ki — CTE tho.
4. CTE vadi `logins` table nunchi prathi user ki **first login, last login, total days logged in, active span (days)** kanukkondi. (`DATEDIFF` vadandi.)


### Common Mistakes (Day 5)

| Mistake | Fix |
|---|---|
| Prathi CTE ki separate `WITH` | Okka WITH, comma separated |
| Last CTE tarvatha comma | Remove |
| CTE ni next query lo vadadaniki try | CTE okka statement varake — view / temp table kavali |
| 10 CTEs, debug cheyakunda | Prathi step `SELECT * FROM step` tho check |
| CTE lo ORDER BY (final output ki kaadu) | Final SELECT lo ORDER BY |


### Interview Questions (Day 5)

**Q1. CTE vs subquery vs temp table?**
CTE — readable, same query lo reuse. Subquery — chinna inline logic. Temp table — session antha, index cheyochu, huge intermediate data ki.

**Q2. CTE performance subquery kanna better aa?**
Usually same — optimizer rendu ni similar ga treat chesthundi. CTE benefit readability. MySQL 8 lo multiple references unte materialize cheyochu.

**Q3. CTE tho UPDATE/DELETE cheyocha?**
MySQL 8 lo `WITH ... UPDATE/DELETE` & `INSERT ... WITH ... SELECT` support undi.


### Homework Solutions (Day 5)

```sql
-- 1. City wise users, buyers, revenue, revenue per user
WITH delivered AS (
  SELECT user_id, SUM(amount) AS revenue
  FROM app_orders WHERE status = 'Delivered'
  GROUP BY user_id
)
SELECT
  u.city,
  COUNT(*)                         AS users,
  COUNT(d.user_id)                 AS buyers,
  COALESCE(SUM(d.revenue), 0)      AS revenue,
  ROUND(COALESCE(SUM(d.revenue), 0) * 1.0 / COUNT(*)) AS revenue_per_user
FROM app_users AS u
LEFT JOIN delivered AS d ON d.user_id = u.user_id
GROUP BY u.city
ORDER BY revenue DESC;
```

```sql
-- 2. Repeat vs one-time customers
WITH per_user AS (
  SELECT user_id, COUNT(*) AS orders
  FROM app_orders WHERE status = 'Delivered'
  GROUP BY user_id
),
labelled AS (
  SELECT CASE WHEN orders >= 2 THEN 'Repeat' ELSE 'One-time' END AS customer_type
  FROM per_user
)
SELECT customer_type, COUNT(*) AS customers
FROM labelled
GROUP BY customer_type;
```

```sql
-- 3. Department average kanna ekkuva marks unna students count
WITH dept_avg AS (
  SELECT department, AVG(marks) AS avg_marks FROM students GROUP BY department
)
SELECT s.department, COUNT(*) AS above_avg_students
FROM students AS s
JOIN dept_avg AS d ON d.department = s.department
WHERE s.marks > d.avg_marks
GROUP BY s.department;
```

```sql
-- 4. Login summary per user
WITH summary AS (
  SELECT user_id,
         MIN(login_date) AS first_login,
         MAX(login_date) AS last_login,
         COUNT(*)        AS days_logged_in
  FROM logins
  GROUP BY user_id
)
SELECT *, DATEDIFF(last_login, first_login) + 1 AS active_span_days
FROM summary;
```


### Summary

| Concept | Key Point |
|---|---|
| Multiple CTEs | `WITH a AS (...), b AS (...)` — comma separated |
| Debugging | Prathi CTE ni separate ga SELECT chesi check |
| Reuse | Same CTE ni multiple sarlu join cheyochu |
| DML with CTE | `INSERT ... WITH ... SELECT`, `WITH ... DELETE` |
| When temp table | Huge intermediate data + index kavali appudu |

> **Next Day (Day 6):** Phase 2 start! Window Functions Deep Dive — PARTITION BY, ranking & Top-N per group.



# PHASE 2 — Window Functions & Analytics


## Day 6 — Window Functions Deep Dive (PARTITION BY & Ranking)

Window functions **advanced SQL ki heart**. Data Analyst interview lo kanisam oka window function question pakka vasthundi. Ivvala basics ni deep ga artham chesukundam.


### 1. GROUP BY vs Window Function — Main Difference

- `GROUP BY` → rows ni **collapse** chesthundi (10 employees → 4 department rows)
- Window function → rows **alage untayi**, prathi row pakkana group calculation vasthundi

```sql
-- GROUP BY: department ki okka row
SELECT department, AVG(salary) AS dept_avg
FROM employees
GROUP BY department;
```

```sql
-- Window: prathi employee row untundi + department average pakkane
SELECT
  name,
  department,
  salary,
  ROUND(AVG(salary) OVER (PARTITION BY department)) AS dept_avg
FROM employees;
```

**Window = "ee row ni chusthu, ee row ki sambandhinchina rows (window) meeda calculation".**


### 2. OVER() Clause — 3 Parts

```text
function_name(...) OVER (
    PARTITION BY ...   -- groups (optional)
    ORDER BY ...       -- window lo order (optional)
    ROWS/RANGE ...     -- frame (optional, Day 7)
)
```

| OVER(...) | Meaning |
|---|---|
| `OVER ()` | Motham table oka window |
| `OVER (PARTITION BY dept)` | Prathi department separate window |
| `OVER (ORDER BY date)` | Order tho → running calculations |
| `OVER (PARTITION BY dept ORDER BY salary DESC)` | Prathi dept lo order — ranking ki |

```sql
SELECT
  name,
  department,
  salary,
  SUM(salary) OVER ()                         AS company_total,
  SUM(salary) OVER (PARTITION BY department)  AS dept_total,
  ROUND(100.0 * salary / SUM(salary) OVER (PARTITION BY department), 1) AS pct_of_dept
FROM employees
WHERE department IS NOT NULL
ORDER BY department, salary DESC;
```

> **Tip:** `pct_of_dept` — "department salary budget lo ee employee share entha?" — idi GROUP BY tho rayali ante subquery + join kavali. Window tho oka line!


### 3. Ranking Functions — ROW_NUMBER vs RANK vs DENSE_RANK

Ties (same value) unnappudu difference kanipisthundi. `app_orders` lo 1500 amount rendu orders ki, 800 rendu orders ki undi:

```sql
SELECT
  order_id,
  amount,
  ROW_NUMBER() OVER (ORDER BY amount DESC) AS row_num,
  RANK()       OVER (ORDER BY amount DESC) AS rnk,
  DENSE_RANK() OVER (ORDER BY amount DESC) AS dense_rnk
FROM app_orders
ORDER BY amount DESC
LIMIT 14;
```

| Function | Ties ki | Next number | Example (100, 90, 90, 80) |
|---|---|---|---|
| `ROW_NUMBER()` | Different numbers (random order) | Continuous | 1, 2, 3, 4 |
| `RANK()` | Same rank | **Gap** vasthundi | 1, 2, 2, 4 |
| `DENSE_RANK()` | Same rank | Gap ledu | 1, 2, 2, 3 |

**Eppudu edi?**
- Exactly N rows kavali (pagination, dedup, "latest one") → `ROW_NUMBER`
- Competition / sports ranking (ties ki same rank, next skip) → `RANK`
- "Nth highest **distinct** value" → `DENSE_RANK`

> **Warning:** `ROW_NUMBER` ties ni **random** ga order chesthundi — run ki run maaravachu! Deterministic kavali ante ORDER BY lo **tie-breaker** add cheyandi: `ORDER BY amount DESC, order_id`.


### 4. Top-N per Group (Most asked interview question!)

**Question: Prathi department lo top 2 highest paid employees.**

Window functions ni **WHERE lo vadalemu** (execution order — Day 1!). So CTE lo rank calculate chesi, bayata filter cheyali:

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
SELECT department, name, salary, rnk
FROM ranked
WHERE rnk <= 2
ORDER BY department, rnk;
```

**Question: Prathi user yokka latest order (full row).**

```sql
WITH latest AS (
  SELECT
    o.*,
    ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY order_date DESC, order_id DESC) AS rn
  FROM app_orders AS o
)
SELECT user_id, order_id, order_date, amount, status
FROM latest
WHERE rn = 1
ORDER BY user_id;
```

> **Interview Tip:** "Second highest salary per department" → `DENSE_RANK() ... WHERE rnk = 2`. "Latest record per customer" → `ROW_NUMBER() ... WHERE rn = 1`. Ee rendu patterns pakka gurthupettukondi.


### 5. NTILE — Data ni Equal Buckets ga divide cheyadam

`NTILE(4)` → rows ni 4 equal groups (quartiles) ga divide chesthundi.

```sql
-- Students ni marks batti 4 groups: 1 = top 25%
SELECT
  name,
  marks,
  NTILE(4) OVER (ORDER BY marks DESC) AS quartile
FROM students
WHERE marks IS NOT NULL;
```

Use cases: customer segmentation (top 25% spenders), performance bands, A/B test groups.

> **Note:** Rows equal ga divide kaakapothe, mundu groups ki okati ekkuva vasthundi (9 rows / 4 = 3, 2, 2, 2).


### 6. Aggregate Window Functions with ORDER BY

`ORDER BY` OVER lo pedithe, aggregate **running** ga maaruthundi (current row varaku):

```sql
SELECT
  order_id,
  order_date,
  amount,
  SUM(amount) OVER (ORDER BY order_date) AS running_revenue,
  COUNT(*)    OVER (ORDER BY order_date) AS running_orders
FROM app_orders
WHERE user_id = 1;
```

Idi **running total** — Day 7 lo frames tho deep ga chuddam.


### 7. Named Windows — WINDOW Clause

Same window ni malli malli rayakunda:

```sql
SELECT
  name,
  department,
  salary,
  RANK()      OVER w AS rnk,
  MAX(salary) OVER w_all AS dept_max,
  MIN(salary) OVER w_all AS dept_min
FROM employees
WHERE department IS NOT NULL
WINDOW
  w     AS (PARTITION BY department ORDER BY salary DESC),
  w_all AS (PARTITION BY department)
ORDER BY department, rnk;
```


### Day 6 Homework

1. `students` lo prathi department lo **topper** (highest marks) — ties unte iddarini chupinchandi.
2. `app_orders` lo prathi user ki **2nd order** (date order lo) details.
3. Prathi employee ki: salary, department average, company average, mariyu "dept avg kanna entha ekkuva/takkuva" — oka query lo windows tho.
4. `app_users` ni **total delivered spend** batti 3 groups (`NTILE(3)`) ga divide cheyandi: High / Medium / Low labels tho.
5. ROW_NUMBER, RANK, DENSE_RANK difference ni mee words lo oka example table tho explain cheyandi.


### Step-by-Step: Top-N per Group ela pani chesthundi

`DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC)` ni database ila process chesthundi:

1. **Partition:** rows ni department wise buckets — CSE (3), ECE (2), IT (2), MECH (2)
2. **Order inside bucket:** prathi bucket lo salary high → low sort
3. **Number:** prathi bucket lo 1 nunchi rank isthundi — bucket maarithe restart
4. **Outer filter:** CTE bayata `WHERE rnk <= 2`

```sql
-- Step 1-3 output chudandi (filter mundu)
SELECT department, name, salary,
       DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS rnk
FROM employees
WHERE department IS NOT NULL
ORDER BY department, rnk;
```


### Common Mistakes (Day 6)

| Mistake | Fix |
|---|---|
| `WHERE ROW_NUMBER() OVER (...) = 1` | CTE / subquery lo calculate, bayata filter |
| ROW_NUMBER ties lo stable result expect | ORDER BY lo tie-breaker (id) |
| "2nd highest" ki RANK (ties valla 2 skip avvochu) | DENSE_RANK |
| PARTITION BY marchipovadam | Motham table oka group ga rank |
| GROUP BY & window kalipi confusion | Window GROUP BY result meeda run avuthundi |


### Interview Questions (Day 6)

**Q1. ROW_NUMBER, RANK, DENSE_RANK difference — (100, 90, 90, 80) ki output?**
ROW_NUMBER: 1,2,3,4. RANK: 1,2,2,4. DENSE_RANK: 1,2,2,3.

**Q2. Window function vs GROUP BY?**
GROUP BY rows collapse chesthundi; window function prathi row ni unchi, related rows meeda calculation pakkana isthundi.

**Q3. Latest record per customer ela?**
`ROW_NUMBER() OVER (PARTITION BY customer ORDER BY date DESC, id DESC)` → `WHERE rn = 1`.


### Homework Solutions (Day 6)

```sql
-- 1. Department topper (ties tho)
WITH r AS (
  SELECT name, department, marks,
         RANK() OVER (PARTITION BY department ORDER BY marks DESC) AS rnk
  FROM students
  WHERE marks IS NOT NULL
)
SELECT department, name, marks FROM r WHERE rnk = 1;
```

```sql
-- 2. Prathi user 2nd order
WITH r AS (
  SELECT o.*, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY order_date, order_id) AS rn
  FROM app_orders AS o
)
SELECT user_id, order_id, order_date, amount FROM r WHERE rn = 2;
```

```sql
-- 3. Salary vs dept avg & company avg
SELECT
  name, department, salary,
  ROUND(AVG(salary) OVER (PARTITION BY department)) AS dept_avg,
  ROUND(AVG(salary) OVER ())                        AS company_avg,
  salary - ROUND(AVG(salary) OVER (PARTITION BY department)) AS vs_dept
FROM employees
WHERE department IS NOT NULL;
```

```sql
-- 4. NTILE(3) spend groups
WITH spend AS (
  SELECT user_id, SUM(amount) AS total
  FROM app_orders WHERE status = 'Delivered'
  GROUP BY user_id
)
SELECT user_id, total,
       CASE NTILE(3) OVER (ORDER BY total DESC)
         WHEN 1 THEN 'High' WHEN 2 THEN 'Medium' ELSE 'Low'
       END AS spend_group
FROM spend;
```


### Summary

| Concept | Key Point |
|---|---|
| Window vs GROUP BY | Window rows ni collapse cheyadu |
| PARTITION BY | Window ni groups ga divide |
| ROW_NUMBER | Unique numbers — latest/dedup/top-N exactly |
| RANK / DENSE_RANK | Ties ki same rank; RANK gaps isthundi |
| Top-N per group | CTE lo rank → bayata WHERE rnk <= N |
| NTILE(n) | n equal buckets |
| WINDOW clause | Named windows reuse |

> **Next Day (Day 7):** Window Frames — running totals, moving averages, FIRST_VALUE/LAST_VALUE trap!


## Day 7 — Window Frames: Running Totals & Moving Averages

Frame ante **window lo current row ki sambandhinchina exact rows range**. Idi artham aithe running totals, moving averages, cumulative % — anni easy.


### 1. Frame Syntax

```text
ROWS BETWEEN <start> AND <end>

start/end options:
  UNBOUNDED PRECEDING   -- partition modati row
  n PRECEDING           -- current ki n rows mundu
  CURRENT ROW
  n FOLLOWING           -- current ki n rows tarvatha
  UNBOUNDED FOLLOWING   -- partition chivari row
```

| Frame | Meaning |
|---|---|
| `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` | Modati nunchi ippati varaku (running total) |
| `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` | Last 3 rows (3-period moving average) |
| `ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING` | Mundu, current, tarvatha (centered average) |
| `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` | Motham partition |


### 2. Running Total

```sql
SELECT
  month,
  total_sales,
  SUM(total_sales) OVER (
    ORDER BY month
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
  ) AS ytd_sales
FROM monthly_sales;
```

**Running balance per account (bank statement):**

```sql
SELECT
  account_id,
  txn_id,
  txn_date,
  txn_type,
  amount,
  SUM(CASE WHEN txn_type = 'credit' THEN amount ELSE -amount END) OVER (
    PARTITION BY account_id
    ORDER BY txn_date, txn_id
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
  ) AS balance
FROM bank_txns
ORDER BY account_id, txn_date, txn_id;
```

Account 101 chivari transaction tarvatha balance **−2000** ayyindi — overdraft! Banks lo ilanti running balance query tho alerts & fraud checks chestharu.

> **Tip:** Bank statement laanti reports lo `ORDER BY txn_date, txn_id` — same date lo rendu transactions unte tie-breaker (txn_id) lekapothe order random avuthundi.


### 3. ROWS vs RANGE — Default Frame Trap

`ORDER BY` OVER lo icchi frame **rayakapothe**, default frame:

```text
RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
```

`RANGE` ante **same ORDER BY value unna rows anni (peers) okesari** include avuthayi. Account 102 lo 2025-01-03 na rendu debits unnayi — chudandi:

```sql
SELECT
  txn_id,
  txn_date,
  amount,
  SUM(amount) OVER (ORDER BY txn_date) AS default_range,
  SUM(amount) OVER (ORDER BY txn_date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS rows_frame
FROM bank_txns
WHERE account_id = 102
ORDER BY txn_date, txn_id;
```

`default_range` lo 2025-01-03 rendu rows ki **same value 25000** (20000 + 2500 + 2500 — rendu peers okesari) vasthundi. `rows_frame` lo row by row perugutundi: 22500, tarvatha 25000.

> **Rule:** Running totals ki **eppudu `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` explicit ga rayandi.** Surprises undavu, MySQL lo performance kuda konchem better.


### 4. Moving Averages

**3-month moving average** (trends smooth cheyadaniki — stock charts lo 50-day MA laaga):

```sql
SELECT
  month,
  total_sales,
  ROUND(AVG(total_sales) OVER (
    ORDER BY month
    ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
  )) AS moving_avg_3m,
  COUNT(*) OVER (
    ORDER BY month
    ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
  ) AS months_in_window
FROM monthly_sales;
```

Modati 2 months lo 3 months data ledu — `months_in_window` chudandi. Report lo full window unnappude chupinchali ante:

```sql
WITH ma AS (
  SELECT
    month,
    total_sales,
    AVG(total_sales) OVER (ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS ma3,
    COUNT(*)         OVER (ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS n
  FROM monthly_sales
)
SELECT month, total_sales,
       CASE WHEN n = 3 THEN ROUND(ma3) END AS moving_avg_3m
FROM ma;
```


### 5. FIRST_VALUE, LAST_VALUE, NTH_VALUE

```sql
-- Prathi department lo highest & lowest paid person name
SELECT
  name,
  department,
  salary,
  FIRST_VALUE(name) OVER w AS top_earner,
  LAST_VALUE(name)  OVER w AS wrong_lowest_earner
FROM employees
WHERE department IS NOT NULL
WINDOW w AS (PARTITION BY department ORDER BY salary DESC);
```

`wrong_lowest_earner` prathi row ki **aa row name ne** chupisthundi! Enduku? Default frame **current row daggara aagipothundi** — so "last value" = current row.

**Fix: Frame ni partition chivari varaku penchandi:**

```sql
SELECT
  name,
  department,
  salary,
  FIRST_VALUE(name) OVER w AS top_earner,
  LAST_VALUE(name)  OVER w AS lowest_earner,
  NTH_VALUE(name, 2) OVER w AS second_earner
FROM employees
WHERE department IS NOT NULL
WINDOW w AS (
  PARTITION BY department
  ORDER BY salary DESC
  ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
);
```

> **Interview Tip:** "LAST_VALUE enduku expected result ivvatledu?" — frame question. Answer: default frame ends at CURRENT ROW; `UNBOUNDED FOLLOWING` vadali.


### 6. Cumulative Percentage (Pareto / 80-20 Analysis)

"Mana revenue lo 80% ekkuva entha mandi customers nunchi vasthundi?"

```sql
WITH user_revenue AS (
  SELECT user_id, SUM(amount) AS revenue
  FROM app_orders
  WHERE status = 'Delivered'
  GROUP BY user_id
)
SELECT
  user_id,
  revenue,
  SUM(revenue) OVER (ORDER BY revenue DESC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS cumulative_revenue,
  ROUND(100.0 * SUM(revenue) OVER (ORDER BY revenue DESC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)
        / SUM(revenue) OVER (), 1) AS cumulative_pct
FROM user_revenue
ORDER BY revenue DESC;
```

Top customers cumulative % 80 cross ayye varaku chudandi — vallu mee **VIP customers**.


### 7. Running Totals per Group & Reset

```sql
-- Prathi user ki order by order cumulative spend, mariyu aa order user total lo entha %
SELECT
  user_id,
  order_date,
  amount,
  SUM(amount) OVER (PARTITION BY user_id ORDER BY order_date
                    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS cumulative_spend,
  ROUND(100.0 * amount / SUM(amount) OVER (PARTITION BY user_id), 1) AS pct_of_user_total
FROM app_orders
WHERE status = 'Delivered' AND user_id IN (1, 2)
ORDER BY user_id, order_date;
```

`PARTITION BY user_id` valla prathi user ki running total **0 nunchi restart** avuthundi.


### Day 7 Homework

1. `sales` table lo prathi product ki date order lo **running total** amount.
2. `monthly_sales` lo **2-month centered moving average** (1 PRECEDING AND 1 FOLLOWING).
3. `bank_txns` lo prathi account ki running balance, mariyu balance **10000 kanna takkuva** ki padipoyina transactions matrame chupinchandi.
4. `students` lo prathi department lo **lowest marks** student name — `LAST_VALUE` tho (correct frame tho!) and `FIRST_VALUE` + `ORDER BY marks ASC` tho — rendu ways.
5. Products revenue (`order_items`: quantity × unit_price) ki Pareto analysis — cumulative % tho.


### Common Mistakes (Day 7)

| Mistake | Fix |
|---|---|
| Running total ki frame rayakapovadam (ties unte RANGE surprise) | `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` |
| LAST_VALUE default frame | `... AND UNBOUNDED FOLLOWING` |
| Moving average first rows (incomplete window) chupinchadam | COUNT OVER same frame check |
| Running total lo tie-breaker ledu | ORDER BY date, id |
| PARTITION marchipovadam (per account balance) | `PARTITION BY account_id` |


### Interview Questions (Day 7)

**Q1. ROWS vs RANGE?**
ROWS physical rows count chesthundi. RANGE ORDER BY value batti — same value (peers) anni okesari include. Default frame RANGE ... CURRENT ROW.

**Q2. 7-day moving average SQL lo?**
`AVG(x) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)` (daily data continuous ga unte; gaps unte calendar fill first).

**Q3. LAST_VALUE enduku current row isthundi?**
Default frame current row daggara end avuthundi. Frame ni UNBOUNDED FOLLOWING varaku penchali.


### Homework Solutions (Day 7)

```sql
-- 1. Product wise running total
SELECT product, sale_date, amount,
       SUM(amount) OVER (PARTITION BY product ORDER BY sale_date
                         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total
FROM sales
ORDER BY product, sale_date;
```

```sql
-- 2. Centered moving average
SELECT month, total_sales,
       ROUND(AVG(total_sales) OVER (ORDER BY month ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING)) AS centered_avg
FROM monthly_sales;
```

```sql
-- 3. Balance 10000 kanna takkuva ki padina transactions
WITH bal AS (
  SELECT account_id, txn_id, txn_date, txn_type, amount,
         SUM(CASE WHEN txn_type = 'credit' THEN amount ELSE -amount END)
           OVER (PARTITION BY account_id ORDER BY txn_date, txn_id
                 ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS balance
  FROM bank_txns
)
SELECT * FROM bal WHERE balance < 10000;
```

```sql
-- 4. Department lowest marks student — rendu ways
SELECT DISTINCT department,
  LAST_VALUE(name) OVER (PARTITION BY department ORDER BY marks DESC
                         ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) AS lowest_via_last,
  FIRST_VALUE(name) OVER (PARTITION BY department ORDER BY marks ASC) AS lowest_via_first
FROM students
WHERE marks IS NOT NULL;
```

```sql
-- 5. Product revenue Pareto
WITH rev AS (
  SELECT p.product_name, SUM(oi.quantity * oi.unit_price) AS revenue
  FROM order_items AS oi
  JOIN products AS p ON p.product_id = oi.product_id
  GROUP BY p.product_name
)
SELECT product_name, revenue,
       ROUND(100.0 * SUM(revenue) OVER (ORDER BY revenue DESC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)
             / SUM(revenue) OVER (), 1) AS cumulative_pct
FROM rev
ORDER BY revenue DESC;
```


### Summary

| Concept | Key Point |
|---|---|
| Running total | `SUM() OVER (ORDER BY ... ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)` |
| Default frame | RANGE ... CURRENT ROW — ties (peers) kalisi vasthayi |
| Moving average | `ROWS BETWEEN n PRECEDING AND CURRENT ROW` |
| LAST_VALUE trap | Frame ni UNBOUNDED FOLLOWING varaku penchali |
| Cumulative % | Running SUM / total SUM OVER () |
| PARTITION BY | Running calc ni prathi group ki reset |

> **Next Day (Day 8):** LAG & LEAD analytics — growth %, days between events, percentiles & median!


## Day 8 — LAG, LEAD & Analytical Functions

**LAG** = previous row value, **LEAD** = next row value. Self-join lekunda "mundu row tho compare" cheyochu. Growth reports, churn analysis, time between events — anni deenitho.


### 1. LAG / LEAD Syntax

```text
LAG(column, offset, default)  OVER (PARTITION BY ... ORDER BY ...)
LEAD(column, offset, default) OVER (PARTITION BY ... ORDER BY ...)
```

- `offset` default 1 (oka row venaka/mundu)
- `default` — previous/next row lekapothe (first/last row) ee value; ivvakapothe NULL

```sql
SELECT
  month,
  total_sales,
  LAG(total_sales)       OVER (ORDER BY month) AS prev_month,
  LEAD(total_sales)      OVER (ORDER BY month) AS next_month,
  LAG(total_sales, 2, 0) OVER (ORDER BY month) AS two_months_ago
FROM monthly_sales;
```


### 2. Month-over-Month Growth (Day 5 query ni compare cheyandi!)

```sql
WITH monthly AS (
  SELECT DATE_FORMAT(order_date, '%Y-%m') AS month, SUM(amount) AS revenue
  FROM app_orders
  WHERE status = 'Delivered'
  GROUP BY DATE_FORMAT(order_date, '%Y-%m')
)
SELECT
  month,
  revenue,
  LAG(revenue) OVER (ORDER BY month) AS prev_revenue,
  revenue - LAG(revenue) OVER (ORDER BY month) AS change_amt,
  ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))
        / LAG(revenue) OVER (ORDER BY month), 1) AS growth_pct
FROM monthly
ORDER BY month;
```

Day 5 lo self join + numbering kavalsindi. Ippudu **oka LAG**. Idi window functions power!


### 3. Time Between Events

**Prathi user ki: previous order nunchi enni days gap?** (Purchase frequency analysis)

```sql
SELECT
  user_id,
  order_date,
  LAG(order_date) OVER (PARTITION BY user_id ORDER BY order_date) AS prev_order_date,
  DATEDIFF(order_date,
           LAG(order_date) OVER (PARTITION BY user_id ORDER BY order_date)) AS days_since_prev
FROM app_orders
WHERE user_id IN (1, 4)
ORDER BY user_id, order_date;
```

**Average days between orders per user:**

```sql
WITH gaps AS (
  SELECT
    user_id,
    DATEDIFF(order_date,
             LAG(order_date) OVER (PARTITION BY user_id ORDER BY order_date)) AS gap_days
  FROM app_orders
)
SELECT
  user_id,
  COUNT(gap_days)       AS repeat_orders,
  ROUND(AVG(gap_days))  AS avg_days_between_orders
FROM gaps
GROUP BY user_id
HAVING COUNT(gap_days) > 0
ORDER BY avg_days_between_orders;
```

> **Business use:** Average gap 30 days unna customer 60 days order cheyakapothe — **churn risk!** Marketing team ki reminder pampamani cheppochu.


### 4. Change Detection — Value maarina rows matrame

```sql
-- Prathi month lo sales previous month kanna padipoyindaa? Flag cheyandi
SELECT
  month,
  total_sales,
  CASE
    WHEN LAG(total_sales) OVER (ORDER BY month) IS NULL THEN 'First month'
    WHEN total_sales > LAG(total_sales) OVER (ORDER BY month) THEN 'Up'
    WHEN total_sales < LAG(total_sales) OVER (ORDER BY month) THEN 'Down'
    ELSE 'Flat'
  END AS trend
FROM monthly_sales;
```

**Next event prediction — LEAD:**

```sql
-- Prathi funnel step tarvatha user next em chesadu, entha time lo?
SELECT
  user_id,
  event,
  LEAD(event) OVER (PARTITION BY user_id ORDER BY event_time) AS next_event,
  TIMESTAMPDIFF(MINUTE, event_time,
    LEAD(event_time) OVER (PARTITION BY user_id ORDER BY event_time)) AS minutes_to_next
FROM funnel_events
WHERE user_id IN (1, 2, 5)
ORDER BY user_id, event_time;
```


### 5. Percentiles — PERCENT_RANK & CUME_DIST

| Function | Formula | Range |
|---|---|---|
| `PERCENT_RANK()` | (rank − 1) / (rows − 1) | 0 to 1 |
| `CUME_DIST()` | (rows ≤ current value) / total rows | >0 to 1 |

```sql
SELECT
  name,
  marks,
  ROUND(PERCENT_RANK() OVER (ORDER BY marks), 2) AS pct_rank,
  ROUND(CUME_DIST()    OVER (ORDER BY marks), 2) AS cume_dist
FROM students
WHERE marks IS NOT NULL
ORDER BY marks DESC;
```

"Ee student **ninety percentile** lo unnada?" → `CUME_DIST() >= 0.9`. Competitive exams lo percentile idhe concept!


### 6. Median Calculation (MySQL lo MEDIAN function ledu!)

Median = sort chesinappudu madhyalo value. Odd count → middle one; even count → middle rendu average.

```sql
WITH ordered AS (
  SELECT
    salary,
    ROW_NUMBER() OVER (ORDER BY salary) AS rn,
    COUNT(*)     OVER ()                AS total
  FROM employees
)
SELECT AVG(salary) AS median_salary
FROM ordered
WHERE rn IN (FLOOR((total + 1) / 2.0), CEIL((total + 1) / 2.0));
```

10 employees → 5th & 6th salaries average. **Median vs Average:** Venkat Rao 150000 salary average ni paiki laagutundi; median "typical employee" ni better ga represent chesthundi.

```sql
-- Department wise median
WITH ordered AS (
  SELECT
    department,
    salary,
    ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary) AS rn,
    COUNT(*)     OVER (PARTITION BY department)                AS total
  FROM employees
  WHERE department IS NOT NULL
)
SELECT department, AVG(salary) AS median_salary
FROM ordered
WHERE rn IN (FLOOR((total + 1) / 2.0), CEIL((total + 1) / 2.0))
GROUP BY department;
```


### 7. Window Function Performance Tips

- `PARTITION BY` + `ORDER BY` columns meeda **composite index** (example: `(user_id, order_date)`) unte MySQL sort avoid cheyochu
- Same window ni multiple functions vadithe **WINDOW clause** — database okasari matrame sort chesthundi
- Window functions **WHERE tarvatha** run avuthayi — mundu WHERE tho rows taggisthe fast
- Huge tables meeda `OVER ()` (motham table) — memory ekkuva theesukuntundi


### Day 8 Homework

1. `sales` lo prathi product ki **previous sale kanna price taggindaa** (discount detect) flag.
2. `logins` lo prathi user ki consecutive logins madhya **max gap (days)**.
3. `app_orders` lo prathi user ki **first order to second order** enni days pattindi (LEAD or ROW_NUMBER tho).
4. `app_orders` delivered amounts lo **median order value** & **average** — rendu compare cheyandi.
5. `employees` lo top 30% salary percentile lo unna vallu (`CUME_DIST`).


### Common Mistakes (Day 8)

| Mistake | Fix |
|---|---|
| LAG lo ORDER BY ledu | "Previous" ki order compulsory |
| Per-entity comparison ki PARTITION marchipovadam | `PARTITION BY user_id` |
| "Previous day" ki LAG (dates lo gaps unte previous **row**) | Self-join on `date − 1 day` |
| Growth % divide by zero | `NULLIF(prev, 0)` |
| Median ki AVG vadadam | ROW_NUMBER + COUNT method |


### Interview Questions (Day 8)

**Q1. LAG lekunda previous row value ela?**
Self join on row number (`n = n - 1`) or correlated subquery (`MAX(date) WHERE date < current`). LAG simple & fast.

**Q2. MySQL lo median ela calculate chestharu?**
ROW_NUMBER() & COUNT() OVER tho middle row(s) pick chesi average. MySQL lo MEDIAN() / PERCENTILE_CONT ledu.

**Q3. CUME_DIST vs PERCENT_RANK?**
CUME_DIST = current value ki ≤ unna rows fraction (>0..1). PERCENT_RANK = (rank − 1) / (n − 1) (0..1).


### Homework Solutions (Day 8)

```sql
-- 1. Previous sale kanna price taggindaa
SELECT product, sale_date, amount,
       LAG(amount) OVER (PARTITION BY product ORDER BY sale_date) AS prev_amount,
       CASE WHEN amount < LAG(amount) OVER (PARTITION BY product ORDER BY sale_date)
            THEN 'Discount' ELSE '' END AS flag
FROM sales;
```

```sql
-- 2. Consecutive logins madhya max gap
WITH g AS (
  SELECT user_id,
         DATEDIFF(LEAD(login_date) OVER (PARTITION BY user_id ORDER BY login_date), login_date) AS gap
  FROM logins
)
SELECT user_id, MAX(gap) AS max_gap_days
FROM g
GROUP BY user_id;
```

```sql
-- 3. First to second order days
WITH r AS (
  SELECT user_id, order_date,
         ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY order_date, order_id) AS rn
  FROM app_orders
)
SELECT f.user_id, DATEDIFF(s.order_date, f.order_date) AS days_to_second_order
FROM r AS f
JOIN r AS s ON s.user_id = f.user_id AND s.rn = 2
WHERE f.rn = 1;
```

```sql
-- 4. Median vs average delivered order value
WITH d AS (
  SELECT amount,
         ROW_NUMBER() OVER (ORDER BY amount) AS rn,
         COUNT(*) OVER () AS total
  FROM app_orders WHERE status = 'Delivered'
)
SELECT
  (SELECT AVG(amount) FROM d WHERE rn IN (FLOOR((total + 1) / 2.0), CEIL((total + 1) / 2.0))) AS median_value,
  (SELECT ROUND(AVG(amount)) FROM d) AS average_value;
```

```sql
-- 5. Top 30% salaries
WITH c AS (
  SELECT name, salary, CUME_DIST() OVER (ORDER BY salary) AS cd FROM employees
)
SELECT name, salary, ROUND(cd, 2) AS cume_dist FROM c WHERE cd > 0.7 ORDER BY salary DESC;
```


### Summary

| Function | Use |
|---|---|
| `LAG(col, n, default)` | Previous row — growth, change detection |
| `LEAD(col, n, default)` | Next row — time to next event |
| `PERCENT_RANK()` | Relative rank 0–1 |
| `CUME_DIST()` | Percentile (≤ current) |
| Median | ROW_NUMBER + COUNT OVER, middle rows average |

> **Next Day (Day 9):** Gaps & Islands — login streaks, missing sequences & sessionization. Top companies favourite problem!


## Day 9 — Gaps & Islands, Streaks & Sessionization

**Gaps & Islands** ante continuous ga unna data (islands) & madhyalo missing parts (gaps) kanukkovadam. FAANG / product companies interviews lo chala famous. Ee trick okasari artham aithe, chala problems solve avuthayi.


### 1. The Problem

User 1 login dates: Jan 1, 2, 3, **(4 missing)**, 5, 6, **(7, 8, 9 missing)**, 10

Islands (streaks):
- Jan 1 – Jan 3 (3 days)
- Jan 5 – Jan 6 (2 days)
- Jan 10 (1 day)

**Question: Prathi user longest login streak entha?** (Duolingo, LeetCode streaks idhe!)


### 2. The Magic Trick: Date − Row Number

Consecutive dates nunchi consecutive row numbers teesesthe, result **constant** avuthundi:

| login_date | row_number | date − row_number |
|---|---|---|
| Jan 1 | 1 | Dec 31 |
| Jan 2 | 2 | Dec 31 |
| Jan 3 | 3 | Dec 31 |
| Jan 5 | 4 | **Jan 1** |
| Jan 6 | 5 | Jan 1 |
| Jan 10 | 6 | **Jan 4** |

Same "group key" unna rows = oka island!

```sql
SELECT
  user_id,
  login_date,
  ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) AS rn,
  DATE_SUB(login_date,
           INTERVAL ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) DAY) AS grp
FROM logins
WHERE user_id = 1;
```


### 3. Streaks Calculate cheyadam

```sql
WITH numbered AS (
  SELECT
    user_id,
    login_date,
    DATE_SUB(login_date,
             INTERVAL ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) DAY) AS grp
  FROM logins
),
streaks AS (
  SELECT
    user_id,
    MIN(login_date) AS streak_start,
    MAX(login_date) AS streak_end,
    COUNT(*)        AS streak_days
  FROM numbered
  GROUP BY user_id, grp
)
SELECT * FROM streaks
ORDER BY user_id, streak_start;
```

**Longest streak per user:**

```sql
WITH numbered AS (
  SELECT
    user_id,
    login_date,
    DATE_SUB(login_date,
             INTERVAL ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) DAY) AS grp
  FROM logins
),
streaks AS (
  SELECT user_id, grp, COUNT(*) AS streak_days,
         MIN(login_date) AS streak_start, MAX(login_date) AS streak_end
  FROM numbered
  GROUP BY user_id, grp
),
ranked AS (
  SELECT s.*,
         ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY streak_days DESC, streak_start) AS rn
  FROM streaks AS s
)
SELECT user_id, streak_days AS longest_streak, streak_start, streak_end
FROM ranked
WHERE rn = 1
ORDER BY longest_streak DESC;
```

> **Warning:** Same user same day rendu sarlu login unte (duplicates), trick break avuthundi. Mundu `SELECT DISTINCT user_id, login_date` cheyandi. Mana `logins` table lo PRIMARY KEY (user_id, login_date) undi kabatti safe.

**"3+ consecutive days login ayina users"** (common interview question):

```sql
WITH numbered AS (
  SELECT user_id, login_date,
         DATE_SUB(login_date,
                  INTERVAL ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) DAY) AS grp
  FROM logins
)
SELECT DISTINCT user_id
FROM numbered
GROUP BY user_id, grp
HAVING COUNT(*) >= 3;
```


### 4. Gaps Kanukkovadam — LEAD tho

**Missing invoice numbers** (audit lo common requirement):

```sql
CREATE TABLE invoices (
  invoice_no INT PRIMARY KEY,
  amount DECIMAL(10,2)
);

INSERT INTO invoices VALUES
  (1001, 500), (1002, 750), (1003, 300), (1006, 900),
  (1007, 120), (1010, 640), (1011, 80);

SELECT
  invoice_no + 1      AS gap_start,
  next_no - 1         AS gap_end,
  next_no - invoice_no - 1 AS missing_count
FROM (
  SELECT invoice_no,
         LEAD(invoice_no) OVER (ORDER BY invoice_no) AS next_no
  FROM invoices
) AS t
WHERE next_no - invoice_no > 1;
```

**Login gaps (inactive periods):**

```sql
SELECT
  user_id,
  login_date AS last_active,
  next_login,
  DATEDIFF(next_login, login_date) - 1 AS inactive_days
FROM (
  SELECT user_id, login_date,
         LEAD(login_date) OVER (PARTITION BY user_id ORDER BY login_date) AS next_login
  FROM logins
) AS t
WHERE DATEDIFF(next_login, login_date) > 1
ORDER BY user_id, last_active;
```


### 5. Sessionization — Clicks ni Sessions ga group cheyadam

Website analytics (Google Analytics) lo **session** ante: 30 minutes kanna ekkuva gap lekunda chesina activity. 30+ min gap → kotha session.

**Step 1:** Previous click nunchi gap & "new session" flag:

```sql
SELECT
  user_id,
  view_time,
  page,
  TIMESTAMPDIFF(MINUTE,
    LAG(view_time) OVER (PARTITION BY user_id ORDER BY view_time),
    view_time) AS gap_min,
  CASE
    WHEN LAG(view_time) OVER (PARTITION BY user_id ORDER BY view_time) IS NULL THEN 1
    WHEN TIMESTAMPDIFF(MINUTE,
           LAG(view_time) OVER (PARTITION BY user_id ORDER BY view_time),
           view_time) > 30 THEN 1
    ELSE 0
  END AS is_new_session
FROM page_views
ORDER BY user_id, view_time;
```

**Step 2:** Running SUM of flags = session number:

```sql
WITH flagged AS (
  SELECT
    user_id,
    view_time,
    page,
    CASE
      WHEN LAG(view_time) OVER (PARTITION BY user_id ORDER BY view_time) IS NULL THEN 1
      WHEN TIMESTAMPDIFF(MINUTE,
             LAG(view_time) OVER (PARTITION BY user_id ORDER BY view_time),
             view_time) > 30 THEN 1
      ELSE 0
    END AS is_new_session
  FROM page_views
),
sessions AS (
  SELECT
    f.*,
    SUM(is_new_session) OVER (PARTITION BY user_id ORDER BY view_time
                              ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS session_no
  FROM flagged AS f
)
SELECT
  user_id,
  session_no,
  MIN(view_time) AS session_start,
  MAX(view_time) AS session_end,
  COUNT(*)       AS pages_viewed,
  TIMESTAMPDIFF(MINUTE, MIN(view_time), MAX(view_time)) AS duration_min
FROM sessions
GROUP BY user_id, session_no
ORDER BY user_id, session_no;
```

User 1 ki 2 sessions (10:20 nunchi 11:30 ki 70 min gap), User 2 ki kuda 2 sessions (09:00 → 09:50 ki 50 min gap).

> **Pattern gurthupettukondi:** "Flag with LAG → running SUM of flag → GROUP BY that number". Ee **flag-and-sum** pattern tho chala problems solve avuthayi: price change periods, status change periods, shift groups...


### Day 9 Homework

1. `logins` lo prathi user ki **total streaks count** & **average streak length**.
2. User 2 ki 7-day streak undi — "**7 days continuous login**" chesina users ki badge isthunnam. Query rayandi.
3. `invoices` table lo missing invoice numbers ni **individual numbers** ga list cheyandi (1004, 1005, 1008, 1009). Hint: Day 11 recursive CTE tho easy, kani ippudu try cheyandi!
4. `page_views` lo session threshold **10 minutes** ki maarchi — enni sessions vasthayi?
5. Prathi session lo **landing page** (first page) & **exit page** (last page) kanukkondi.


### Step-by-Step: Date − Row Number trick ni manual ga check cheddam

User 4 logins: Jan 3, 4, 5, 6, 9, 10, 11

| login_date | rn | date − rn | Island |
|---|---|---|---|
| Jan 3 | 1 | Jan 2 | A |
| Jan 4 | 2 | Jan 2 | A |
| Jan 5 | 3 | Jan 2 | A |
| Jan 6 | 4 | Jan 2 | A |
| Jan 9 | 5 | **Jan 4** | B |
| Jan 10 | 6 | Jan 4 | B |
| Jan 11 | 7 | Jan 4 | B |

Gap (Jan 7, 8) vachinappudu date 3 perigindi kani rn 1 matrame → difference maarindi → kotha island. Result: 4-day streak + 3-day streak.


### Common Mistakes (Day 9)

| Mistake | Fix |
|---|---|
| Duplicate dates (same day 2 logins) | Mundu `SELECT DISTINCT user_id, login_date` |
| PARTITION BY user marchipovadam | Users streaks kalisipothayi |
| Sessionization lo first row flag | LAG NULL aithe new session = 1 |
| Running SUM frame default (ties) | ROWS frame + tie-breaker |


### Interview Questions (Day 9)

**Q1. Consecutive days login ayina users ela kanukkuntaru?**
`date − ROW_NUMBER()` group key, GROUP BY user & key, `HAVING COUNT(*) >= N`.

**Q2. Sessionization logic?**
LAG tho previous event gap → threshold kanna ekkuva aithe new-session flag 1 → flag running SUM = session id → GROUP BY session.

**Q3. Missing IDs ela kanukkuntaru?**
`LEAD(id) − id > 1` gaps ranges; individual numbers kavali ante number series (recursive CTE) + anti-join.


### Homework Solutions (Day 9)

```sql
-- 1. Streaks count & average length
WITH n AS (
  SELECT user_id, login_date,
         DATE_SUB(login_date, INTERVAL ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) DAY) AS grp
  FROM logins
),
s AS (
  SELECT user_id, grp, COUNT(*) AS len FROM n GROUP BY user_id, grp
)
SELECT user_id, COUNT(*) AS streaks, ROUND(AVG(len), 1) AS avg_streak_len
FROM s
GROUP BY user_id;
```

```sql
-- 2. 7-day streak badge
WITH n AS (
  SELECT user_id, login_date,
         DATE_SUB(login_date, INTERVAL ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) DAY) AS grp
  FROM logins
)
SELECT DISTINCT user_id
FROM n
GROUP BY user_id, grp
HAVING COUNT(*) >= 7;
```

```sql
-- 3. Missing invoice numbers individually (recursive series + anti join)
CREATE TABLE invoices (invoice_no INT PRIMARY KEY, amount DECIMAL(10,2));
INSERT INTO invoices VALUES (1001,500),(1002,750),(1003,300),(1006,900),(1007,120),(1010,640),(1011,80);

WITH RECURSIVE s AS (
  SELECT MIN(invoice_no) AS n FROM invoices
  UNION ALL
  SELECT n + 1 FROM s WHERE n < (SELECT MAX(invoice_no) FROM invoices)
)
SELECT n AS missing FROM s
WHERE n NOT IN (SELECT invoice_no FROM invoices);
```

```sql
-- 4 & 5. 10-minute sessions with landing & exit pages
WITH f AS (
  SELECT user_id, view_time, page,
         CASE WHEN LAG(view_time) OVER (PARTITION BY user_id ORDER BY view_time) IS NULL
                OR TIMESTAMPDIFF(MINUTE, LAG(view_time) OVER (PARTITION BY user_id ORDER BY view_time), view_time) > 10
              THEN 1 ELSE 0 END AS new_session
  FROM page_views
),
s AS (
  SELECT f.*, SUM(new_session) OVER (PARTITION BY user_id ORDER BY view_time
                                     ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS session_no
  FROM f
)
SELECT DISTINCT
  user_id,
  session_no,
  FIRST_VALUE(page) OVER w AS landing_page,
  LAST_VALUE(page)  OVER w AS exit_page
FROM s
WINDOW w AS (PARTITION BY user_id, session_no ORDER BY view_time
             ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)
ORDER BY user_id, session_no;
```


### Summary

| Problem | Technique |
|---|---|
| Consecutive streaks (islands) | `date − ROW_NUMBER()` → GROUP BY that key |
| Missing numbers/dates (gaps) | `LEAD(value) − value > 1` |
| Sessionization | LAG gap → new-session flag → running SUM → GROUP BY |
| Flag-and-sum pattern | State changes ni groups ga convert cheyadam |

> **Next Day (Day 10):** Business Analytics Patterns — cohort retention, funnels, RFM segmentation & dedup!


## Day 10 — Business Analytics Patterns

Product managers, growth teams, founders adige **real questions** ki SQL answers. Ee patterns Swiggy, Zomato, PhonePe, Flipkart lanti companies lo daily vadatharu.


### 1. Funnel Analysis — Conversion at Each Step

Funnel: visit → signup → add_to_cart → purchase. **Prathi step lo enni users, previous step nunchi conversion %?**

```sql
WITH user_steps AS (
  SELECT
    user_id,
    MAX(CASE WHEN event = 'visit'       THEN 1 ELSE 0 END) AS visited,
    MAX(CASE WHEN event = 'signup'      THEN 1 ELSE 0 END) AS signed_up,
    MAX(CASE WHEN event = 'add_to_cart' THEN 1 ELSE 0 END) AS added_to_cart,
    MAX(CASE WHEN event = 'purchase'    THEN 1 ELSE 0 END) AS purchased
  FROM funnel_events
  GROUP BY user_id
)
SELECT
  SUM(visited)       AS visits,
  SUM(signed_up)     AS signups,
  SUM(added_to_cart) AS carts,
  SUM(purchased)     AS purchases,
  ROUND(100.0 * SUM(signed_up)     / SUM(visited), 1)       AS visit_to_signup_pct,
  ROUND(100.0 * SUM(added_to_cart) / SUM(signed_up), 1)     AS signup_to_cart_pct,
  ROUND(100.0 * SUM(purchased)     / SUM(added_to_cart), 1) AS cart_to_purchase_pct,
  ROUND(100.0 * SUM(purchased)     / SUM(visited), 1)       AS overall_conversion_pct
FROM user_steps;
```

**Vertical format (dashboards ki):**

```sql
WITH steps AS (
  SELECT 1 AS step_no, 'visit' AS step UNION ALL
  SELECT 2, 'signup' UNION ALL
  SELECT 3, 'add_to_cart' UNION ALL
  SELECT 4, 'purchase'
),
counts AS (
  SELECT s.step_no, s.step, COUNT(DISTINCT f.user_id) AS users
  FROM steps AS s
  LEFT JOIN funnel_events AS f ON f.event = s.step
  GROUP BY s.step_no, s.step
)
SELECT
  step_no,
  step,
  users,
  ROUND(100.0 * users / FIRST_VALUE(users) OVER (ORDER BY step_no), 1) AS pct_of_top,
  ROUND(100.0 * users / LAG(users) OVER (ORDER BY step_no), 1)         AS step_conversion_pct
FROM counts
ORDER BY step_no;
```

> **Insight:** Ekkuva drop ekkada undo chudandi — aa step ni improve cheyadam valla business ki pedda benefit.


### 2. Cohort Retention Analysis

**Cohort** = same month lo join ayina users group. "January lo join ayina vallalo, 1 month tarvatha, 2 months tarvatha... enni mandi malli order chesaru?"

**Step 1:** Prathi order ki user cohort & month number:

```sql
WITH cohort AS (
  SELECT
    u.user_id,
    DATE_FORMAT(u.signup_date, '%Y-%m') AS cohort_month,
    (YEAR(o.order_date) - YEAR(u.signup_date)) * 12
      + (MONTH(o.order_date) - MONTH(u.signup_date)) AS month_number
  FROM app_users AS u
  JOIN app_orders AS o ON o.user_id = u.user_id
  WHERE o.status = 'Delivered'
)
SELECT * FROM cohort ORDER BY user_id, month_number;
```

**Step 2:** Retention table (cohort × month):

```sql
WITH cohort AS (
  SELECT
    u.user_id,
    DATE_FORMAT(u.signup_date, '%Y-%m') AS cohort_month,
    (YEAR(o.order_date) - YEAR(u.signup_date)) * 12
      + (MONTH(o.order_date) - MONTH(u.signup_date)) AS month_number
  FROM app_users AS u
  JOIN app_orders AS o ON o.user_id = u.user_id
  WHERE o.status = 'Delivered'
),
cohort_size AS (
  SELECT DATE_FORMAT(signup_date, '%Y-%m') AS cohort_month, COUNT(*) AS users
  FROM app_users
  GROUP BY DATE_FORMAT(signup_date, '%Y-%m')
)
SELECT
  c.cohort_month,
  s.users AS cohort_users,
  COUNT(DISTINCT CASE WHEN month_number = 0 THEN c.user_id END) AS m0,
  COUNT(DISTINCT CASE WHEN month_number = 1 THEN c.user_id END) AS m1,
  COUNT(DISTINCT CASE WHEN month_number = 2 THEN c.user_id END) AS m2,
  COUNT(DISTINCT CASE WHEN month_number = 3 THEN c.user_id END) AS m3,
  ROUND(100.0 * COUNT(DISTINCT CASE WHEN month_number = 1 THEN c.user_id END) / s.users) AS m1_retention_pct
FROM cohort AS c
JOIN cohort_size AS s ON s.cohort_month = c.cohort_month
GROUP BY c.cohort_month, s.users
ORDER BY c.cohort_month;
```

> **Note:** Idi Day 2 conditional aggregation + Day 3 joins + Day 5 CTEs — anni kalisi. Advanced SQL ante ide — chinna techniques combine cheyadam.


### 3. RFM Segmentation

Marketing lo famous: **R**ecency (last order entha recent), **F**requency (enni orders), **M**onetary (entha spend). Prathi dimension ki 1–3 score (3 = best).

```sql
WITH base AS (
  SELECT
    user_id,
    DATEDIFF('2025-06-30', MAX(order_date)) AS recency_days,
    COUNT(*)    AS frequency,
    SUM(amount) AS monetary
  FROM app_orders
  WHERE status = 'Delivered'
  GROUP BY user_id
),
scored AS (
  SELECT
    b.*,
    NTILE(3) OVER (ORDER BY recency_days DESC) AS r_score,  -- recent → high score
    NTILE(3) OVER (ORDER BY frequency)         AS f_score,
    NTILE(3) OVER (ORDER BY monetary)          AS m_score
  FROM base AS b
)
SELECT
  user_id,
  recency_days,
  frequency,
  monetary,
  CONCAT(r_score, f_score, m_score) AS rfm,
  CASE
    WHEN r_score = 3 AND f_score >= 2 AND m_score >= 2 THEN 'Champions'
    WHEN r_score >= 2 AND f_score >= 2                 THEN 'Loyal'
    WHEN r_score = 1                                   THEN 'At Risk'
    ELSE 'Needs Attention'
  END AS segment
FROM scored
ORDER BY r_score + f_score + m_score DESC;
```

> **Tip:** Recency ki `CURDATE()` badulu fixed "analysis date" ('2025-06-30') vadam — report reproducible ga untundi (repu run chesina same answer).


### 4. Deduplication — Latest record matrame unchuko

Real data lo duplicates common (retries, double clicks). `bank_txns` lo account 102 ki 2025-01-03 na **same amount rendu debits** — possible duplicate:

```sql
-- Duplicates kanukkondi
SELECT account_id, txn_date, txn_type, amount, COUNT(*) AS copies
FROM bank_txns
GROUP BY account_id, txn_date, txn_type, amount
HAVING COUNT(*) > 1;
```

```sql
-- Duplicates lo okati matrame unchi chupinchandi (ROW_NUMBER)
WITH ranked AS (
  SELECT
    t.*,
    ROW_NUMBER() OVER (
      PARTITION BY account_id, txn_date, txn_type, amount
      ORDER BY txn_id
    ) AS rn
  FROM bank_txns AS t
)
SELECT txn_id, account_id, txn_date, txn_type, amount
FROM ranked
WHERE rn = 1
ORDER BY txn_id;
```

Actual ga delete cheyali ante (Day 15 lo deep ga chuddam):

```sql
DELETE FROM bank_txns
WHERE txn_id IN (
  SELECT txn_id FROM (
    SELECT txn_id,
           ROW_NUMBER() OVER (PARTITION BY account_id, txn_date, txn_type, amount ORDER BY txn_id) AS rn
    FROM bank_txns
  ) AS d
  WHERE rn > 1
);

SELECT * FROM bank_txns WHERE account_id = 102;
```

> **Warning:** Production lo delete cheyyaka mundu **eppudu SELECT tho check** cheyandi, backup teesukondi, transaction lo cheyandi. "Duplicate" nijanga duplicate aa (same person rendu sarlu 2500 pay chesi undochu!) — business team tho confirm cheyandi.


### 5. Key Business Metrics — One Query Dashboard

```sql
WITH delivered AS (
  SELECT * FROM app_orders WHERE status = 'Delivered'
),
per_user AS (
  SELECT user_id, COUNT(*) AS orders, SUM(amount) AS spend
  FROM delivered
  GROUP BY user_id
)
SELECT
  (SELECT COUNT(*) FROM app_users)                          AS total_users,
  COUNT(*)                                                  AS buying_users,
  SUM(orders)                                               AS total_orders,
  SUM(spend)                                                AS revenue,
  ROUND(SUM(spend) * 1.0 / SUM(orders))                     AS avg_order_value,
  ROUND(SUM(spend) * 1.0 / (SELECT COUNT(*) FROM app_users)) AS arpu,
  ROUND(100.0 * SUM(CASE WHEN orders >= 2 THEN 1 ELSE 0 END) / COUNT(*), 1) AS repeat_rate_pct
FROM per_user;
```

| Metric | Meaning |
|---|---|
| AOV (Average Order Value) | Revenue / orders |
| ARPU (Average Revenue Per User) | Revenue / total users |
| Repeat rate | 2+ orders chesina buyers % |


### Day 10 Homework

1. Funnel lo **signup chesi cart ki raani users** list (re-marketing kosam).
2. Cohort table ni **percentages** lo maarchandi (m1, m2, m3 anni % lo).
3. RFM lo "At Risk" users ki **last order amount** kuda add cheyandi.
4. `app_orders` lo city wise (app_users.city join) AOV, revenue, buyers — highest revenue city first.
5. Week-over-week: `app_orders` ni ISO week (`DATE_FORMAT(order_date, '%Y-%u')`) batti group chesi, WoW growth % LAG tho.


### Common Mistakes (Day 10)

| Mistake | Fix |
|---|---|
| Funnel lo event counts (users kaadu) | `COUNT(DISTINCT user_id)` / MAX(CASE) per user |
| Funnel order ignore (purchase without cart) | Time order check (event_time comparisons) if strict |
| Cohort month_number ki DATEDIFF / 30 | Calendar math: `(year diff)*12 + month diff` |
| RFM lo CURDATE() — results daily maaruthayi | Fixed analysis date |
| Dedup without business confirmation | Same amount = duplicate kaakapovachu |


### Interview Questions (Day 10)

**Q1. Retention vs churn?**
Retention = period tarvatha malli active ayina users %. Churn = active ga undi aagipoyina users %. Cohort table lo prathi month column retention.

**Q2. Funnel drop-off ela measure chestharu?**
Prathi step unique users count, previous step tho divide = step conversion; biggest drop = lowest conversion.

**Q3. Duplicate rows lo okkate unchi delete ela?**
`ROW_NUMBER() OVER (PARTITION BY duplicate_keys ORDER BY id)` → `rn > 1` delete (MySQL lo derived table wrapper tho).


### Homework Solutions (Day 10)

```sql
-- 1. Signup chesi cart ki raani users
SELECT DISTINCT s.user_id
FROM funnel_events AS s
WHERE s.event = 'signup'
  AND NOT EXISTS (
    SELECT 1 FROM funnel_events AS c
    WHERE c.user_id = s.user_id AND c.event = 'add_to_cart'
  );
```

```sql
-- 2. Cohort retention percentages
WITH cohort AS (
  SELECT u.user_id, DATE_FORMAT(u.signup_date, '%Y-%m') AS cohort_month,
         (YEAR(o.order_date) - YEAR(u.signup_date)) * 12 + (MONTH(o.order_date) - MONTH(u.signup_date)) AS m
  FROM app_users AS u
  JOIN app_orders AS o ON o.user_id = u.user_id
  WHERE o.status = 'Delivered'
),
size AS (
  SELECT DATE_FORMAT(signup_date, '%Y-%m') AS cohort_month, COUNT(*) AS users
  FROM app_users GROUP BY DATE_FORMAT(signup_date, '%Y-%m')
)
SELECT s.cohort_month, s.users,
  ROUND(100.0 * COUNT(DISTINCT CASE WHEN m = 1 THEN user_id END) / s.users) AS m1_pct,
  ROUND(100.0 * COUNT(DISTINCT CASE WHEN m = 2 THEN user_id END) / s.users) AS m2_pct,
  ROUND(100.0 * COUNT(DISTINCT CASE WHEN m = 3 THEN user_id END) / s.users) AS m3_pct
FROM size AS s
LEFT JOIN cohort AS c ON c.cohort_month = s.cohort_month
GROUP BY s.cohort_month, s.users
ORDER BY s.cohort_month;
```

```sql
-- 4. City wise AOV, revenue, buyers
SELECT u.city,
       COUNT(DISTINCT o.user_id) AS buyers,
       SUM(o.amount)             AS revenue,
       ROUND(AVG(o.amount))      AS aov
FROM app_orders AS o
JOIN app_users  AS u ON u.user_id = o.user_id
WHERE o.status = 'Delivered'
GROUP BY u.city
ORDER BY revenue DESC;
```

```sql
-- 5. Week-over-week growth
WITH weekly AS (
  SELECT DATE_FORMAT(order_date, '%Y-%u') AS week, SUM(amount) AS revenue
  FROM app_orders
  WHERE status = 'Delivered'
  GROUP BY DATE_FORMAT(order_date, '%Y-%u')
)
SELECT week, revenue,
       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY week))
             / NULLIF(LAG(revenue) OVER (ORDER BY week), 0), 1) AS wow_pct
FROM weekly
ORDER BY week;
```


### Summary

| Pattern | Core technique |
|---|---|
| Funnel | MAX(CASE) per user → SUM → ratios |
| Cohort retention | Signup month + month_number → conditional COUNT DISTINCT |
| RFM | Aggregates + NTILE scores + CASE segments |
| Dedup | ROW_NUMBER() PARTITION BY duplicate keys → keep rn = 1 |
| KPI dashboard | CTEs + aggregates + scalar subqueries |

> **Next Day (Day 11):** Phase 3 start! Recursive CTEs — number series, date series & org charts.



# PHASE 3 — Hierarchies, Data Modeling & Data Quality


## Day 11 — Recursive CTEs: Series & Hierarchies

Konni data **tree** laaga untundi — company org chart (manager → employees), folders, categories, comments replies. Enni levels untayo teliyadu. Normal JOIN tho fixed levels matrame handle cheyochu. **Recursive CTE** tho unlimited levels!


### 1. Recursive CTE Anatomy

```text
WITH RECURSIVE cte_name AS (
    -- 1. Anchor member: starting rows (okkasari run)
    SELECT ...
    UNION ALL
    -- 2. Recursive member: cte_name ni reference chesthundi (repeat avuthundi)
    SELECT ... FROM cte_name WHERE <stop condition>
)
SELECT * FROM cte_name;
```

**Ela run avuthundi:**
1. Anchor run → result set R0
2. Recursive part R0 meeda run → R1
3. Recursive part R1 meeda run → R2
4. ... **kotha rows raakapothe** aagipothundi
5. Final result = R0 ∪ R1 ∪ R2 ∪ ...

> **Warning:** Stop condition lekapothe **infinite loop!** MySQL lo `cte_max_recursion_depth` (default 1000) daati error isthundi. Eppudu WHERE lo stop condition rayandi.


### 2. Number Series

```sql
WITH RECURSIVE numbers AS (
  SELECT 1 AS n          -- anchor
  UNION ALL
  SELECT n + 1           -- recursive
  FROM numbers
  WHERE n < 10           -- stop condition
)
SELECT n FROM numbers;
```

**Practical use — Multiplication table (school days gurthu chesukondi!):**

```sql
WITH RECURSIVE numbers AS (
  SELECT 1 AS n
  UNION ALL
  SELECT n + 1 FROM numbers WHERE n < 10
)
SELECT CONCAT('7 x ', n, ' = ', 7 * n) AS table_of_7
FROM numbers;
```


### 3. Date Series — Calendar Table Generate cheyadam

```sql
WITH RECURSIVE calendar AS (
  SELECT DATE('2025-03-01') AS dt
  UNION ALL
  SELECT DATE_ADD(dt, INTERVAL 1 DAY)
  FROM calendar
  WHERE dt < '2025-03-31'
)
SELECT dt, DAYNAME(dt) AS day_name
FROM calendar;
```

**Real use — Missing days ni 0 tho fill cheyadam (Daily revenue report):**

`app_orders` lo March lo konni days ke orders unnayi. Report lo **anni 31 days** kavali:

```sql
WITH RECURSIVE calendar AS (
  SELECT DATE('2025-03-01') AS dt
  UNION ALL
  SELECT DATE_ADD(dt, INTERVAL 1 DAY) FROM calendar WHERE dt < '2025-03-31'
),
daily AS (
  SELECT order_date, COUNT(*) AS orders, SUM(amount) AS revenue
  FROM app_orders
  WHERE order_date BETWEEN '2025-03-01' AND '2025-03-31'
  GROUP BY order_date
)
SELECT
  c.dt,
  COALESCE(d.orders, 0)  AS orders,
  COALESCE(d.revenue, 0) AS revenue
FROM calendar AS c
LEFT JOIN daily AS d ON d.order_date = c.dt
ORDER BY c.dt;
```

> **Tip:** Charts lo missing days skip aithe graph tappu trend chupisthundi. Dashboards ki eppudu **calendar-driven** reports rayandi.


### 4. Org Chart — Top-down Hierarchy

`employees` lo `manager_id` → same table lo `emp_id`. Venkat Rao top boss (manager_id NULL).

```sql
WITH RECURSIVE org AS (
  -- Anchor: top boss
  SELECT emp_id, name, manager_id, 1 AS level,
         CAST(name AS CHAR(500)) AS path
  FROM employees
  WHERE manager_id IS NULL

  UNION ALL

  -- Recursive: prathi employee ni tana manager row tho join
  SELECT e.emp_id, e.name, e.manager_id, o.level + 1,
         CONCAT(o.path, ' > ', e.name)
  FROM employees AS e
  JOIN org AS o ON e.manager_id = o.emp_id
)
SELECT level, name, path
FROM org
ORDER BY path;
```

**Ela pani chesindi:**
- Level 1: Venkat Rao
- Level 2: Venkat ki report chese Padma, Swathi, Harika
- Level 3: Padma team (Rahul, Deepika), Swathi team (Naveen), Harika team (Srinivas)
- Level 4: Rahul team (Kavya), Deepika team (Ramesh Babu)

> **MySQL Note:** `CAST(name AS CHAR(500))` enduku? MySQL lo recursive CTE column type **anchor nunchi fix** avuthundi. Anchor lo 'Venkat Rao' (10 chars) aithe, path pedda ayyetappudu truncate/error vasthundi. Anduke anchor lo ne pedda size ivvali.

**Org chart pretty print (indentation tho):**

```sql
WITH RECURSIVE org AS (
  SELECT emp_id, name, 0 AS depth, CAST(LPAD(emp_id, 3, '0') AS CHAR(200)) AS sort_key
  FROM employees
  WHERE manager_id IS NULL
  UNION ALL
  SELECT e.emp_id, e.name, o.depth + 1,
         CONCAT(o.sort_key, '.', LPAD(e.emp_id, 3, '0'))
  FROM employees AS e
  JOIN org AS o ON e.manager_id = o.emp_id
)
SELECT CONCAT(REPEAT('    ', depth), '└─ ', name) AS org_chart
FROM org
ORDER BY sort_key;
```


### 5. Subtree — Oka Manager kinda unna andaru

**Question: Padma Priya kinda (direct + indirect) entha mandi, total salary cost entha?**

```sql
WITH RECURSIVE team AS (
  SELECT emp_id, name, salary, 0 AS depth
  FROM employees
  WHERE name = 'Padma Priya'
  UNION ALL
  SELECT e.emp_id, e.name, e.salary, t.depth + 1
  FROM employees AS e
  JOIN team AS t ON e.manager_id = t.emp_id
)
SELECT name, salary, depth
FROM team
WHERE depth > 0
ORDER BY depth, name;
```

```sql
-- Prathi manager ki total team size (direct + indirect)
WITH RECURSIVE chain AS (
  -- prathi employee ki tana direct manager tho start
  SELECT emp_id, manager_id AS boss_id
  FROM employees
  WHERE manager_id IS NOT NULL
  UNION ALL
  -- boss ki boss ni kuda "boss" ga add cheyandi
  SELECT c.emp_id, e.manager_id
  FROM chain AS c
  JOIN employees AS e ON e.emp_id = c.boss_id
  WHERE e.manager_id IS NOT NULL
)
SELECT m.name AS manager, COUNT(*) AS total_team_size
FROM chain AS c
JOIN employees AS m ON m.emp_id = c.boss_id
GROUP BY m.name
ORDER BY total_team_size DESC;
```


### 6. Bottom-up — Chain of Command

**Question: Kavya N nunchi CEO varaku reporting chain.**

```sql
WITH RECURSIVE chain AS (
  SELECT emp_id, name, manager_id, 0 AS steps_up
  FROM employees
  WHERE name = 'Kavya N'
  UNION ALL
  SELECT m.emp_id, m.name, m.manager_id, c.steps_up + 1
  FROM employees AS m
  JOIN chain AS c ON m.emp_id = c.manager_id
)
SELECT steps_up, name
FROM chain
ORDER BY steps_up;
```

Direction gurthupettukondi:
- **Top-down** (kinda vallu): `e.manager_id = cte.emp_id`
- **Bottom-up** (pai vallu): `m.emp_id = cte.manager_id`


### Day 11 Homework

1. Recursive CTE tho **1 nunchi 100 lo even numbers sum**.
2. 2025 lo **anni Mondays** list cheyandi (date series + DAYNAME).
3. `app_orders` ki **weekly** revenue report (orders leni weeks kuda 0 tho) — Jan 6, 2025 nunchi 10 weeks.
4. Swathi K team lo (subtree) **average salary**.
5. Prathi employee ki **level** (CEO = 1) & **direct reports count** — oka query lo.


### Step-by-Step: Recursion ni iteration wise chuddam

Org chart query lo prathi iteration lo em kotha rows vasthayo `level` column tho chudochu:

```sql
WITH RECURSIVE org AS (
  SELECT emp_id, name, 1 AS level FROM employees WHERE manager_id IS NULL
  UNION ALL
  SELECT e.emp_id, e.name, o.level + 1
  FROM employees AS e JOIN org AS o ON e.manager_id = o.emp_id
)
SELECT level, COUNT(*) AS employees_added, GROUP_CONCAT(name SEPARATOR ', ') AS names
FROM org
GROUP BY level
ORDER BY level;
```

| Iteration | Input (previous level) | New rows |
|---|---|---|
| Anchor | — | Venkat (level 1) |
| 1 | Venkat | Padma, Swathi, Harika |
| 2 | Padma, Swathi, Harika | Rahul, Deepika, Naveen, Srinivas |
| 3 | Level 3 people | Kavya, Ramesh Babu |
| 4 | Kavya, Ramesh Babu | (none) → **stop** |


### Common Mistakes (Day 11)

| Mistake | Fix |
|---|---|
| Stop condition ledu | `WHERE n < limit` / natural end (no children) |
| `UNION` vs `UNION ALL` confusion | UNION ALL (fast); UNION cycles lo konni sarlu help |
| MySQL lo path column size chinnadi | Anchor lo `CAST(x AS CHAR(500))` |
| Join direction tappu (top-down vs bottom-up) | Children: `child.parent_id = cte.id` |
| Recursive part lo aggregate / LIMIT | MySQL allow cheyadu — bayata cheyandi |


### Interview Questions (Day 11)

**Q1. Recursive CTE parts?**
Anchor member (starting rows), UNION ALL, recursive member (CTE ni reference), termination (kotha rows raakapothe).

**Q2. Calendar table enduku?**
Missing dates ni 0 tho chupinchadaniki — reports lo gaps lekunda continuous series.

**Q3. Hierarchy depth limit unte?**
MySQL `cte_max_recursion_depth` (default 1000); query lo `WHERE level < N` tho control.


### Homework Solutions (Day 11)

```sql
-- 1. 1 to 100 even numbers sum
WITH RECURSIVE n AS (
  SELECT 2 AS v UNION ALL SELECT v + 2 FROM n WHERE v < 100
)
SELECT SUM(v) AS even_sum FROM n;
```

```sql
-- 2. 2025 Mondays
WITH RECURSIVE d AS (
  SELECT DATE('2025-01-01') AS dt
  UNION ALL
  SELECT DATE_ADD(dt, INTERVAL 1 DAY) FROM d WHERE dt < '2025-12-31'
)
SELECT dt FROM d WHERE DAYNAME(dt) = 'Monday';
```

```sql
-- 3. Weekly revenue, 10 weeks from 2025-01-06 (zero weeks kuda)
WITH RECURSIVE weeks AS (
  SELECT DATE('2025-01-06') AS week_start, 1 AS n
  UNION ALL
  SELECT DATE_ADD(week_start, INTERVAL 7 DAY), n + 1 FROM weeks WHERE n < 10
)
SELECT w.week_start, COALESCE(SUM(o.amount), 0) AS revenue
FROM weeks AS w
LEFT JOIN app_orders AS o
  ON o.order_date >= w.week_start
 AND o.order_date <  DATE_ADD(w.week_start, INTERVAL 7 DAY)
 AND o.status = 'Delivered'
GROUP BY w.week_start
ORDER BY w.week_start;
```

```sql
-- 4. Swathi K team average salary
WITH RECURSIVE team AS (
  SELECT emp_id, salary FROM employees WHERE name = 'Swathi K'
  UNION ALL
  SELECT e.emp_id, e.salary FROM employees AS e JOIN team AS t ON e.manager_id = t.emp_id
)
SELECT COUNT(*) - 1 AS team_members, ROUND(AVG(salary)) AS avg_salary_incl_swathi
FROM team;
```

```sql
-- 5. Level & direct reports per employee
WITH RECURSIVE org AS (
  SELECT emp_id, name, 1 AS level FROM employees WHERE manager_id IS NULL
  UNION ALL
  SELECT e.emp_id, e.name, o.level + 1 FROM employees AS e JOIN org AS o ON e.manager_id = o.emp_id
)
SELECT o.name, o.level,
       (SELECT COUNT(*) FROM employees AS x WHERE x.manager_id = o.emp_id) AS direct_reports
FROM org AS o
ORDER BY o.level, o.name;
```


### Summary

| Concept | Key Point |
|---|---|
| Anchor | Starting rows |
| Recursive member | CTE ni tane reference; UNION ALL tho |
| Stop condition | WHERE lo — lekapothe infinite loop |
| Date series | Missing dates fill, calendar reports |
| Top-down | `child.parent_id = cte.id` |
| Bottom-up | `parent.id = cte.parent_id` |
| MySQL CAST | Anchor lo string column ki enough size ivvali |

> **Next Day (Day 12):** Recursive CTEs Part 2 — category trees, graph paths, cycle detection!


## Day 12 — Recursive CTEs: Trees, Graphs & Cycles

Ninna hierarchies (oka parent). Ivvala **trees with paths**, **graphs** (multiple routes, cycles) — Google Maps "route" laanti problems SQL tho!


### 1. Category Tree — Breadcrumb Paths

E-commerce sites lo breadcrumb: **Electronics > Mobiles > Android Phones**

```sql
WITH RECURSIVE tree AS (
  SELECT id, name, parent_id, 1 AS depth,
         CAST(name AS CHAR(500)) AS breadcrumb
  FROM category_tree
  WHERE parent_id IS NULL
  UNION ALL
  SELECT c.id, c.name, c.parent_id, t.depth + 1,
         CONCAT(t.breadcrumb, ' > ', c.name)
  FROM category_tree AS c
  JOIN tree AS t ON c.parent_id = t.id
)
SELECT id, depth, breadcrumb
FROM tree
ORDER BY breadcrumb;
```


### 2. Leaf Nodes & Subtree Counts

**Leaf** = children leni nodes (actual products unde categories):

```sql
SELECT c.id, c.name
FROM category_tree AS c
WHERE NOT EXISTS (
  SELECT 1 FROM category_tree AS child WHERE child.parent_id = c.id
);
```

**Prathi category kinda entha descendants (all levels):**

```sql
WITH RECURSIVE descendants AS (
  -- prathi category ki tana direct children
  SELECT parent_id AS ancestor_id, id AS descendant_id
  FROM category_tree
  WHERE parent_id IS NOT NULL
  UNION ALL
  -- children yokka children
  SELECT d.ancestor_id, c.id
  FROM descendants AS d
  JOIN category_tree AS c ON c.parent_id = d.descendant_id
)
SELECT a.name AS category, COUNT(*) AS total_descendants
FROM descendants AS d
JOIN category_tree AS a ON a.id = d.ancestor_id
GROUP BY a.name
ORDER BY total_descendants DESC;
```

> **Design Tip:** Ee "ancestor-descendant" pairs ni oka table lo save chesthe (**Closure Table** pattern), recursive query prathi sari run cheyalsina avasaram ledu — read-heavy apps lo chala fast.


### 3. Graph Traversal — All Routes

`routes` table lo AP & Telangana cities madhya one-way roads unnayi. **Hyderabad nunchi Tirupati ki anni possible routes & total distance:**

```sql
WITH RECURSIVE paths AS (
  SELECT
    from_city,
    to_city,
    distance_km AS total_km,
    CAST(CONCAT(from_city, ' → ', to_city) AS CHAR(500)) AS route,
    1 AS hops
  FROM routes
  WHERE from_city = 'Hyderabad'

  UNION ALL

  SELECT
    p.from_city,
    r.to_city,
    p.total_km + r.distance_km,
    CONCAT(p.route, ' → ', r.to_city),
    p.hops + 1
  FROM paths AS p
  JOIN routes AS r ON r.from_city = p.to_city
  WHERE p.hops < 6
)
SELECT route, total_km, hops
FROM paths
WHERE to_city = 'Tirupati'
ORDER BY total_km;
```

**Shortest route** = first row (ORDER BY total_km LIMIT 1). Idi simple version of **Dijkstra** — small graphs ki SQL lo saripothundi.


### 4. Cycles — Infinite Loop nunchi Protection

Two-way roads unte (A → B, B → A), recursion A → B → A → B ... ani tirugutundi. **Path lo already visit chesina city ni malli visit cheyakunda** check cheyali.

```sql
-- Return roads add cheddam (two-way graph) — ippudu cycles possible!
CREATE TABLE roads AS
SELECT from_city, to_city, distance_km FROM routes
UNION ALL
SELECT to_city, from_city, distance_km FROM routes;

WITH RECURSIVE paths AS (
  SELECT
    to_city AS current_city,
    distance_km AS total_km,
    CAST(CONCAT(',', from_city, ',', to_city, ',') AS CHAR(1000)) AS visited,
    CAST(CONCAT(from_city, ' → ', to_city) AS CHAR(1000)) AS route
  FROM roads
  WHERE from_city = 'Guntur'

  UNION ALL

  SELECT
    r.to_city,
    p.total_km + r.distance_km,
    CONCAT(p.visited, r.to_city, ','),
    CONCAT(p.route, ' → ', r.to_city)
  FROM paths AS p
  JOIN roads AS r ON r.from_city = p.current_city
  WHERE LOCATE(CONCAT(',', r.to_city, ','), p.visited) = 0   -- already visited? skip!
)
SELECT route, total_km
FROM paths
WHERE current_city = 'Warangal'
ORDER BY total_km;
```

> **Note:** `visited` string lo commas tho wrap chesam (`,Guntur,Vijayawada,`) — "Guntur" & "Guntur East" laanti names confuse avvakunda. `LOCATE` = 0 ante aa city inka visit cheyyaledu.

**Cycle detection in hierarchy (bad data check):** Employee A manager B, B manager A — ilanti data error ni kanukkovadaniki same visited-path technique vadochu.


### 5. Recursive CTE tho Missing Values Generate (Day 9 homework answer!)

```sql
CREATE TABLE invoices (
  invoice_no INT PRIMARY KEY,
  amount DECIMAL(10,2)
);
INSERT INTO invoices VALUES
  (1001, 500), (1002, 750), (1003, 300), (1006, 900),
  (1007, 120), (1010, 640), (1011, 80);

WITH RECURSIVE all_numbers AS (
  SELECT MIN(invoice_no) AS n FROM invoices
  UNION ALL
  SELECT n + 1 FROM all_numbers
  WHERE n < (SELECT MAX(invoice_no) FROM invoices)
)
SELECT a.n AS missing_invoice
FROM all_numbers AS a
LEFT JOIN invoices AS i ON i.invoice_no = a.n
WHERE i.invoice_no IS NULL;
```


### 6. Splitting Comma-Separated Values (Recursive String Parsing)

Bad design lo konni sarlu oka column lo `'SQL,Python,Excel'` laaga multiple values untayi. Recursive CTE tho rows ga split cheyochu:

```sql
CREATE TABLE candidate_skills (
  candidate VARCHAR(50),
  skills VARCHAR(200)
);
INSERT INTO candidate_skills VALUES
  ('Ravi',  'SQL,Python,Excel'),
  ('Sita',  'Java,SQL'),
  ('Arjun', 'Power BI');

WITH RECURSIVE split AS (
  SELECT
    candidate,
    SUBSTRING_INDEX(skills, ',', 1) AS skill,
    CASE WHEN LOCATE(',', skills) > 0
         THEN SUBSTRING(skills, LOCATE(',', skills) + 1)
         ELSE NULL END AS rest
  FROM candidate_skills
  UNION ALL
  SELECT
    candidate,
    SUBSTRING_INDEX(rest, ',', 1),
    CASE WHEN LOCATE(',', rest) > 0
         THEN SUBSTRING(rest, LOCATE(',', rest) + 1)
         ELSE NULL END
  FROM split
  WHERE rest IS NOT NULL
)
SELECT candidate, skill
FROM split
ORDER BY candidate, skill;
```

> **Design Lesson:** Ee pani enduku cheyalsi vachindi? Because table **1NF follow avvaledu** (Day 13). Correct design: `candidate_skills(candidate, skill)` — prathi skill oka row.


### 7. Recursive CTE — Performance & Safety Checklist

- **Stop condition** mandatory (`WHERE level < N` or `hops < N`)
- Graphs ki **visited tracking** (cycles)
- `UNION ALL` vadandi; `UNION` duplicate check prathi iteration lo cost pedutundi (konni cycle cases lo UNION help chesthundi kani slow)
- `parent_id` column meeda **index** — prathi iteration lo join avuthundi
- MySQL: `SET SESSION cte_max_recursion_depth = 5000;` — deep hierarchies ki limit penchochu


### Day 12 Homework

1. `category_tree` lo **Books** kinda unna anni categories (all levels) breadcrumb tho.
2. `routes` lo Hyderabad nunchi **2 hops lo reach ayye** anni cities.
3. Hyderabad nunchi Visakhapatnam ki **shortest route** (distance tho).
4. `candidate_skills` split result nunchi: prathi skill ki enni candidates?
5. `employees` lo cycle check query rayandi — manager chain lo malli same employee vasthe flag cheyali. (Data lo cycle ledu, so 0 rows ravali.)


### Common Mistakes (Day 12)

| Mistake | Fix |
|---|---|
| Graph lo cycle check ledu | Visited path + LOCATE / hop limit |
| `LIKE '%Guntur%'` visited check | Commas tho wrap (`,Guntur,`) — partial names avoid |
| Shortest path ki anni paths generate (huge graphs) | Hop limit; big graphs ki graph databases / code |
| CSV split lo chivari value miss | `rest IS NULL` aipoye varaku recursion |


### Interview Questions (Day 12)

**Q1. Hierarchy store cheyadaniki models?**
Adjacency list (parent_id — simple, recursive queries), closure table (ancestor-descendant pairs — fast reads), nested sets (fast reads, slow writes), materialized path ('1/2/5').

**Q2. Recursive query lo infinite loop ela prevent chestharu?**
Visited tracking, depth/hop limit, MySQL recursion depth setting.


### Homework Solutions (Day 12)

```sql
-- 1. Books subtree breadcrumbs
WITH RECURSIVE t AS (
  SELECT id, name, CAST(name AS CHAR(300)) AS path FROM category_tree WHERE name = 'Books'
  UNION ALL
  SELECT c.id, c.name, CONCAT(t.path, ' > ', c.name)
  FROM category_tree AS c JOIN t ON c.parent_id = t.id
)
SELECT path FROM t ORDER BY path;
```

```sql
-- 2. Hyderabad nunchi 2 hops lo reach ayye cities
WITH RECURSIVE p AS (
  SELECT to_city AS city, 1 AS hops FROM routes WHERE from_city = 'Hyderabad'
  UNION ALL
  SELECT r.to_city, p.hops + 1 FROM p JOIN routes AS r ON r.from_city = p.city WHERE p.hops < 2
)
SELECT city, MIN(hops) AS min_hops FROM p GROUP BY city ORDER BY min_hops, city;
```

```sql
-- 3. Shortest route Hyderabad → Visakhapatnam
WITH RECURSIVE p AS (
  SELECT to_city, distance_km AS km, CAST(CONCAT('Hyderabad → ', to_city) AS CHAR(500)) AS route, 1 AS hops
  FROM routes WHERE from_city = 'Hyderabad'
  UNION ALL
  SELECT r.to_city, p.km + r.distance_km, CONCAT(p.route, ' → ', r.to_city), p.hops + 1
  FROM p JOIN routes AS r ON r.from_city = p.to_city
  WHERE p.hops < 6
)
SELECT route, km FROM p WHERE to_city = 'Visakhapatnam' ORDER BY km LIMIT 1;
```

```sql
-- 5. Cycle check (0 rows expected)
WITH RECURSIVE chain AS (
  SELECT emp_id AS start_id, manager_id AS current_id, 1 AS depth FROM employees
  UNION ALL
  SELECT c.start_id, e.manager_id, c.depth + 1
  FROM chain AS c JOIN employees AS e ON e.emp_id = c.current_id
  WHERE c.depth < 20 AND c.current_id <> c.start_id
)
SELECT DISTINCT start_id AS employee_in_cycle FROM chain WHERE current_id = start_id;
```


### Summary

| Problem | Technique |
|---|---|
| Breadcrumbs | Path string CONCAT in recursion |
| Subtree counts | Ancestor-descendant pairs recursion |
| All routes | Recursive join on edges + hop limit |
| Cycles | Visited string + LOCATE check |
| Missing numbers | Number series + anti join |
| CSV split | SUBSTRING_INDEX recursion |

> **Next Day (Day 13):** Schema Design & Normalization — good database design principles!


## Day 13 — Schema Design & Normalization Deep Dive

Queries entha baga rasina, **design tappu aithe** data problems vasthune untayi. Senior developers ni "schema design" questions tho test chestharu. Ivvala design principles nerchukundam.


### 1. Bad Design — Anomalies

Oka startup **anni data oka table lo** pettindi:

```sql
CREATE TABLE orders_flat (
  order_id INT,
  order_date DATE,
  customer_name VARCHAR(100),
  customer_phone VARCHAR(15),
  customer_city VARCHAR(50),
  product_name VARCHAR(100),
  product_price DECIMAL(10,2),
  quantity INT
);

INSERT INTO orders_flat VALUES
  (1, '2025-03-01', 'Ramya', '9876500001', 'Hyderabad', 'Laptop',   54999, 1),
  (1, '2025-03-01', 'Ramya', '9876500001', 'Hyderabad', 'Earbuds',   1999, 2),
  (2, '2025-03-02', 'Sai',   '9876500002', 'Vijayawada', 'Laptop',  54999, 1),
  (3, '2025-03-05', 'Ramya', '9876500001', 'Hyderabad', 'SQL Book',   499, 1);

SELECT * FROM orders_flat;
```

**Problems (Anomalies):**

| Anomaly | Example |
|---|---|
| **Update anomaly** | Ramya phone number maaristhe 3 rows update cheyali — okati miss aithe inconsistent data |
| **Insert anomaly** | Kotha product (order lekunda) add cheyalemu — order_id ki em pettali? |
| **Delete anomaly** | Sai only order delete chesthe, Sai customer details kuda pothayi |
| **Redundancy** | 'Laptop' price prathi row lo repeat — storage waste, mismatch risk |

```sql
-- Update anomaly demo: oka row matrame update ayyindi → Ramya ki rendu phone numbers!
UPDATE orders_flat SET customer_phone = '9000000000'
WHERE order_id = 3;

SELECT DISTINCT customer_name, customer_phone FROM orders_flat;
```


### 2. Normal Forms — Step by Step

**1NF (First Normal Form):**
- Prathi column lo **atomic** (okka) value — `'SQL,Python'` laaga lists kaadu
- Repeating groups ledu (`phone1, phone2, phone3` columns kaadu)
- Prathi row unique ga identify cheyochu (primary key)

**2NF:** 1NF + composite key unte, non-key columns **full key meeda** depend avvali (partial dependency ledu).
- `orders_flat` lo key (order_id, product_name) anukunte, `order_date` only order_id meeda depend → **2NF violation**

**3NF:** 2NF + non-key column **inko non-key column meeda** depend avvakudadu (transitive dependency ledu).
- `customer_city` → customer meeda depend, order meeda kaadu → separate table

> **Easy gurthu:** "Every non-key column depends on **the key** (1NF), **the whole key** (2NF), and **nothing but the key** (3NF)."

**BCNF (Boyce-Codd):** 3NF kanna strict — prathi determinant candidate key avvali. Practical ga 3NF reach aithe 95% cases saripothundi.


### 3. Normalized Design

```sql
CREATE TABLE n_customers (
  customer_id INT PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  phone       VARCHAR(15) UNIQUE,
  city        VARCHAR(50)
);

CREATE TABLE n_products (
  product_id INT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL UNIQUE,
  price      DECIMAL(10,2) NOT NULL CHECK (price > 0)
);

CREATE TABLE n_orders (
  order_id    INT PRIMARY KEY,
  customer_id INT NOT NULL REFERENCES n_customers(customer_id),
  order_date  DATE NOT NULL
);

CREATE TABLE n_order_items (
  order_id   INT REFERENCES n_orders(order_id) ON DELETE CASCADE,
  product_id INT REFERENCES n_products(product_id),
  quantity   INT NOT NULL CHECK (quantity > 0),
  unit_price DECIMAL(10,2) NOT NULL,      -- order time price (history!)
  PRIMARY KEY (order_id, product_id)
);

INSERT INTO n_customers VALUES (1, 'Ramya', '9876500001', 'Hyderabad'), (2, 'Sai', '9876500002', 'Vijayawada');
INSERT INTO n_products VALUES (1, 'Laptop', 54999), (2, 'Earbuds', 1999), (3, 'SQL Book', 499);
INSERT INTO n_orders VALUES (1, 1, '2025-03-01'), (2, 2, '2025-03-02'), (3, 1, '2025-03-05');
INSERT INTO n_order_items VALUES (1, 1, 1, 54999), (1, 2, 2, 1999), (2, 1, 1, 54999), (3, 3, 1, 499);

-- Original flat view ni JOIN tho malli create cheyochu
SELECT o.order_id, o.order_date, c.name, c.phone, p.name AS product, oi.quantity, oi.unit_price
FROM n_orders AS o
JOIN n_customers   AS c  ON c.customer_id = o.customer_id
JOIN n_order_items AS oi ON oi.order_id = o.order_id
JOIN n_products    AS p  ON p.product_id = oi.product_id
ORDER BY o.order_id;
```

> **Important design point:** `n_order_items.unit_price` — product price repu maarina, **order time price** save avvali. Idi redundancy kaadu, idi **historical fact**. Normalization blindly follow avvakandi — business meaning chudandi.


### 4. Constraints — Database ni Data Guard ga vadandi

```sql
-- ❌ Error expected — CHECK constraint: negative quantity reject
INSERT INTO n_order_items VALUES (2, 2, -1, 1999);
```

```sql
-- ❌ Error expected — FOREIGN KEY: lekunda unna customer ki order reject
INSERT INTO n_orders VALUES (10, 99, '2025-03-10');
```

```sql
-- ON DELETE CASCADE: order delete chesthe items automatic ga delete
DELETE FROM n_orders WHERE order_id = 1;
SELECT * FROM n_order_items;
```

| FK Option | Parent delete aithe child |
|---|---|
| `RESTRICT` / `NO ACTION` (default) | Delete reject (child unte) |
| `CASCADE` | Child rows kuda delete |
| `SET NULL` | Child FK column NULL avuthundi |

> **Tip:** Application code lo validation unna, **database constraints kuda pettandi**. Bugs, scripts, manual fixes — anni app ni bypass chesthayi. Constraints last line of defense.


### 5. Data Types — Correct ga Choose cheyadam

```sql
-- FLOAT money ki danger!
SELECT
  0.1 + 0.2                    AS float_math,
  0.1 + 0.2 = 0.3              AS is_equal,
  CAST(0.1 AS DECIMAL(10,2)) + CAST(0.2 AS DECIMAL(10,2)) AS decimal_math;
```

| Data | Use | Avoid |
|---|---|---|
| Money | `DECIMAL(12,2)` | FLOAT, DOUBLE |
| Phone, PIN code, Aadhaar | `VARCHAR` (leading zeros, no math) | INT |
| Yes/No | `BOOLEAN` / `TINYINT(1)` | 'Y'/'N' strings |
| Date only | `DATE` | VARCHAR dates ('01/03/2025') |
| Timestamps | `DATETIME` / `TIMESTAMP` (UTC store) | Local time strings |
| Status with fixed values | `VARCHAR` + CHECK, or lookup table | Free text |

> **Note:** Playground SQLite lo `0.1 + 0.2 = 0.3` → 0 (false). MySQL lo decimal literals exact ga treat avuthayi kabatti 1 raavachu, kani **FLOAT/DOUBLE columns** lo save chesthe ade problem vasthundi.


### 6. Keys — Surrogate vs Natural

| | Natural key | Surrogate key |
|---|---|---|
| Example | Email, Aadhaar, PAN | Auto-increment ID, UUID |
| Pros | Real meaning, no extra column | Never changes, small, fast joins |
| Cons | Maaravachu (email change!), privacy | No business meaning |
| Recommendation | UNIQUE constraint ga unchandi | Primary key ga vadandi |

**Many-to-Many** — Students & Courses: junction table with composite PK:

```sql
SELECT s.name, c.course_name, e.enrollment_date
FROM enrollments AS e
JOIN students AS s ON s.student_id = e.student_id
JOIN courses  AS c ON c.course_id  = e.course_id
ORDER BY s.name;
```


### 7. Denormalization — Eppudu correct?

Normalization = write correctness. **Reads chala heavy** aithe (dashboards, reports) konni sarlu intentionally redundancy add chestharu:

- `orders.total_amount` (items sum ni prathi sari calculate cheyakunda)
- Reporting tables / materialized summaries (Day 14)
- Read replicas lo flat tables

**Rule:** Denormalize chesthe, data **sync** ela untundo plan undali (triggers, scheduled jobs, application logic).

**Generated columns** — redundancy without sync problems:

```sql
CREATE TABLE line_items (
  item_id INT PRIMARY KEY,
  quantity INT,
  unit_price DECIMAL(10,2),
  line_total DECIMAL(12,2) GENERATED ALWAYS AS (quantity * unit_price) STORED
);

INSERT INTO line_items (item_id, quantity, unit_price) VALUES (1, 3, 499), (2, 1, 54999);
SELECT * FROM line_items;
```


### Day 13 Homework

1. College **Library system** design cheyandi: books, authors (book ki multiple authors), members, loans. CREATE TABLE statements with PK, FK, CHECK constraints.
2. Ee table ni 3NF ki normalize cheyandi: `student_courses(student_id, student_name, course_id, course_name, faculty_name, faculty_phone, grade)`.
3. `orders_flat` nunchi data ni `n_customers` (distinct) loki `INSERT ... SELECT` tho move cheyandi.
4. `ON DELETE SET NULL` example rasi test cheyandi.
5. Mee college/office lo oka "bad table" gurthu chesukoni, edi normal form break chesthundo explain cheyandi.


### Common Mistakes (Day 13)

| Mistake | Fix |
|---|---|
| Lists in one column ('SQL,Python') | Separate rows (1NF) |
| Same fact many tables lo copy | Okka source + FK |
| Money FLOAT lo | DECIMAL |
| Phone / PIN INT lo | VARCHAR |
| Constraints app lo matrame | Database constraints kuda |
| Blindly normalize chesi historical price lose | Order time price order_items lo save |


### Interview Questions (Day 13)

**Q1. 1NF, 2NF, 3NF oka line lo?**
1NF: atomic values. 2NF: non-key columns full composite key meeda depend. 3NF: non-key columns inko non-key meeda depend avvakudadu.

**Q2. Denormalization eppudu?**
Read-heavy reporting, expensive joins avoid cheyadaniki — sync strategy tho (triggers, jobs, generated columns).

**Q3. Surrogate key vs natural key?**
Surrogate (auto-increment id) stable & small — PK ga. Natural (email) maaravachu — UNIQUE constraint ga.


### Homework Solutions (Day 13)

```sql
-- 1. Library design
CREATE TABLE lib_authors (
  author_id INT PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);
CREATE TABLE lib_books (
  book_id INT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  isbn VARCHAR(20) UNIQUE,
  copies INT NOT NULL DEFAULT 1 CHECK (copies >= 0)
);
CREATE TABLE lib_book_authors (            -- many-to-many
  book_id INT REFERENCES lib_books(book_id),
  author_id INT REFERENCES lib_authors(author_id),
  PRIMARY KEY (book_id, author_id)
);
CREATE TABLE lib_members (
  member_id INT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(15) UNIQUE
);
CREATE TABLE lib_loans (
  loan_id INT PRIMARY KEY,
  book_id INT NOT NULL REFERENCES lib_books(book_id),
  member_id INT NOT NULL REFERENCES lib_members(member_id),
  loan_date DATE NOT NULL,
  due_date DATE NOT NULL,
  returned_date DATE,
  CHECK (due_date >= loan_date)
);
SELECT 'Library schema created' AS status;
```

**2. 3NF normalization of `student_courses`:**

| Table | Columns |
|---|---|
| students | student_id (PK), student_name |
| faculty | faculty_id (PK), faculty_name, faculty_phone |
| courses | course_id (PK), course_name, faculty_id (FK) |
| enrollments | student_id, course_id (composite PK), grade |

Grade **student + course** rendu meeda depend — anduke enrollments lo. Faculty phone faculty meeda depend — separate table (transitive dependency removed).

```sql
-- 3. INSERT ... SELECT (orders_flat nunchi distinct customers)
CREATE TABLE orders_flat (order_id INT, customer_name VARCHAR(100), customer_phone VARCHAR(15), customer_city VARCHAR(50));
INSERT INTO orders_flat VALUES (1,'Ramya','9876500001','Hyderabad'),(2,'Sai','9876500002','Vijayawada'),(3,'Ramya','9876500001','Hyderabad');

CREATE TABLE hw_customers (customer_id INTEGER PRIMARY KEY AUTO_INCREMENT, name VARCHAR(100), phone VARCHAR(15) UNIQUE, city VARCHAR(50));

INSERT INTO hw_customers (name, phone, city)
SELECT DISTINCT customer_name, customer_phone, customer_city FROM orders_flat;

SELECT * FROM hw_customers;
```

```sql
-- 4. ON DELETE SET NULL
CREATE TABLE hw_teams (team_id INT PRIMARY KEY, team_name VARCHAR(50));
CREATE TABLE hw_players (
  player_id INT PRIMARY KEY,
  name VARCHAR(50),
  team_id INT REFERENCES hw_teams(team_id) ON DELETE SET NULL
);
INSERT INTO hw_teams VALUES (1, 'Sunrisers');
INSERT INTO hw_players VALUES (10, 'Ravi', 1), (11, 'Sita', 1);

DELETE FROM hw_teams WHERE team_id = 1;
SELECT * FROM hw_players;     -- team_id NULL ayyindi, players delete avvaledu
```


### Summary

| Concept | Key Point |
|---|---|
| Anomalies | Update / Insert / Delete problems from redundancy |
| 1NF | Atomic values, no repeating groups |
| 2NF | No partial dependency on composite key |
| 3NF | No transitive dependency |
| Constraints | CHECK, UNIQUE, FK — last line of defense |
| Money | DECIMAL, never FLOAT |
| Denormalization | Reads kosam conscious trade-off + sync plan |

> **Next Day (Day 14):** Data Warehousing for SQL developers — star schema, SCD Type 2, upserts & ETL!


## Day 14 — Data Warehousing: Star Schema, SCD & ETL

Company lo rendu rakala databases untayi:
- **OLTP** (app database): orders place, payments — fast small writes, normalized
- **OLAP** (data warehouse): reports, dashboards — huge reads, denormalized star schema

Data Engineers & Analysts daily ee concepts tho pani chestharu.


### 1. OLTP vs OLAP

| Feature | OLTP | OLAP |
|---|---|---|
| Purpose | Business run cheyadam | Business analyse cheyadam |
| Queries | Small, many (INSERT/UPDATE) | Big aggregations (SELECT) |
| Design | 3NF normalized | Star / Snowflake schema |
| Examples | MySQL, PostgreSQL | Snowflake, BigQuery, Redshift |
| Data | Current state | History (years) |


### 2. Star Schema

Center lo **Fact table** (measurements — numbers), chuttu **Dimension tables** (context — who, what, when, where).

```text
              dim_date
                 |
dim_customer — fact_sales — dim_product
```

Mana app data nunchi star schema build cheddam:

```sql
-- Dimension: date
CREATE TABLE dim_date AS
WITH RECURSIVE d AS (
  SELECT DATE('2025-01-01') AS full_date
  UNION ALL
  SELECT DATE_ADD(full_date, INTERVAL 1 DAY) FROM d WHERE full_date < '2025-06-30'
)
SELECT
  CAST(DATE_FORMAT(full_date, '%Y%m%d') AS UNSIGNED) AS date_key,
  full_date,
  YEAR(full_date)    AS year,
  QUARTER(full_date) AS quarter,
  MONTH(full_date)   AS month,
  MONTHNAME(full_date) AS month_name,
  DAYNAME(full_date) AS day_name,
  CASE WHEN DAYOFWEEK(full_date) IN (1, 7) THEN 1 ELSE 0 END AS is_weekend
FROM d;

-- Dimension: customer
CREATE TABLE dim_customer AS
SELECT user_id AS customer_key, name, city, signup_date
FROM app_users;

-- Fact: sales (only numbers + keys)
CREATE TABLE fact_sales AS
SELECT
  o.order_id,
  CAST(DATE_FORMAT(o.order_date, '%Y%m%d') AS UNSIGNED) AS date_key,
  o.user_id AS customer_key,
  o.amount,
  CASE WHEN o.status = 'Delivered' THEN 1 ELSE 0 END AS is_delivered
FROM app_orders AS o;

SELECT COUNT(*) AS days FROM dim_date;
```

**Star schema query — Weekend vs Weekday revenue by quarter:**

```sql
SELECT
  d.quarter,
  CASE WHEN d.is_weekend = 1 THEN 'Weekend' ELSE 'Weekday' END AS day_type,
  COUNT(*)      AS orders,
  SUM(f.amount) AS revenue
FROM fact_sales AS f
JOIN dim_date AS d ON d.date_key = f.date_key
WHERE f.is_delivered = 1
GROUP BY d.quarter, day_type
ORDER BY d.quarter, day_type;
```

> **Tip:** `date_key` INT format (20250315) — joins fast, partitioning easy. Data warehouses lo common convention.


### 3. ROLLUP — Subtotals & Grand Totals

MySQL lo `WITH ROLLUP` subtotal rows automatic ga add chesthundi:

```sql
-- MySQL only
SELECT
  COALESCE(c.city, 'ALL CITIES') AS city,
  COALESCE(d.month_name, 'ALL MONTHS') AS month,
  SUM(f.amount) AS revenue
FROM fact_sales AS f
JOIN dim_customer AS c ON c.customer_key = f.customer_key
JOIN dim_date     AS d ON d.date_key = f.date_key
GROUP BY c.city, d.month_name WITH ROLLUP;
```

Same result **UNION ALL** tho (anni databases lo work avuthundi):

```sql
SELECT c.city, 'ALL MONTHS' AS month, SUM(f.amount) AS revenue
FROM fact_sales AS f
JOIN dim_customer AS c ON c.customer_key = f.customer_key
GROUP BY c.city
UNION ALL
SELECT 'ALL CITIES', 'ALL MONTHS', SUM(amount)
FROM fact_sales
ORDER BY city;
```


### 4. Slowly Changing Dimensions (SCD)

Customer city **maarithe** em cheyali? Past orders ki old city chupinchala, new city aa?

| Type | Method | History? |
|---|---|---|
| **SCD Type 1** | Overwrite | Pothundi |
| **SCD Type 2** | New row add (valid_from, valid_to, is_current) | Full history |
| SCD Type 3 | `previous_city` column | Okka previous value matrame |

**SCD Type 2 implementation:**

```sql
CREATE TABLE dim_customer_scd (
  surrogate_key INTEGER PRIMARY KEY,
  customer_id INT,
  name VARCHAR(100),
  city VARCHAR(50),
  valid_from DATE,
  valid_to DATE,
  is_current INT
);

INSERT INTO dim_customer_scd (customer_id, name, city, valid_from, valid_to, is_current) VALUES
  (1, 'Ravi', 'Hyderabad', '2025-01-03', '9999-12-31', 1),
  (2, 'Sita', 'Vijayawada', '2025-01-10', '9999-12-31', 1);

-- Ravi 2025-04-01 na Bengaluru ki shift ayyadu:
-- Step 1: old row close
UPDATE dim_customer_scd
SET valid_to = '2025-03-31', is_current = 0
WHERE customer_id = 1 AND is_current = 1;

-- Step 2: new row insert
INSERT INTO dim_customer_scd (customer_id, name, city, valid_from, valid_to, is_current)
VALUES (1, 'Ravi', 'Bengaluru', '2025-04-01', '9999-12-31', 1);

SELECT * FROM dim_customer_scd ORDER BY customer_id, valid_from;
```

**Point-in-time query — order time lo customer ekkada unnadu?**

```sql
CREATE TABLE dim_customer_scd (
  surrogate_key INTEGER PRIMARY KEY,
  customer_id INT, name VARCHAR(100), city VARCHAR(50),
  valid_from DATE, valid_to DATE, is_current INT
);
INSERT INTO dim_customer_scd (customer_id, name, city, valid_from, valid_to, is_current) VALUES
  (1, 'Ravi', 'Hyderabad', '2025-01-03', '2025-03-31', 0),
  (1, 'Ravi', 'Bengaluru', '2025-04-01', '9999-12-31', 1);

SELECT o.order_id, o.order_date, o.amount, d.city AS city_at_order_time
FROM app_orders AS o
JOIN dim_customer_scd AS d
  ON d.customer_id = o.user_id
 AND o.order_date BETWEEN d.valid_from AND d.valid_to
WHERE o.user_id = 1
ORDER BY o.order_date;
```

April nunchi Ravi orders **Bengaluru** revenue lo count avuthayi, mundu orders **Hyderabad** lo — correct history!


### 5. UPSERT — Insert or Update

ETL lo common: row unte update, lekapothe insert.

```sql
CREATE TABLE daily_revenue (
  revenue_date DATE PRIMARY KEY,
  revenue DECIMAL(12,2),
  orders INT
);

INSERT INTO daily_revenue VALUES ('2025-03-01', 500, 1);

-- MySQL syntax: ON DUPLICATE KEY UPDATE
INSERT INTO daily_revenue (revenue_date, revenue, orders)
VALUES ('2025-03-01', 1500, 3), ('2025-03-02', 800, 2)
ON DUPLICATE KEY UPDATE
  revenue = VALUES(revenue),
  orders  = VALUES(orders);

SELECT * FROM daily_revenue;
```

| Database | Upsert syntax |
|---|---|
| MySQL | `INSERT ... ON DUPLICATE KEY UPDATE` |
| PostgreSQL / SQLite | `INSERT ... ON CONFLICT (key) DO UPDATE SET ...` |
| SQL Server / Oracle / Snowflake | `MERGE INTO ... WHEN MATCHED ... WHEN NOT MATCHED` |

> **Note:** MySQL 8.0.20 nunchi `VALUES()` deprecated — kotha style: `INSERT ... VALUES (...) AS new ON DUPLICATE KEY UPDATE revenue = new.revenue`. Paatha style inka work avuthundi.

**INSERT IGNORE** — duplicate unte silently skip:

```sql
CREATE TABLE seen_users (user_id INT PRIMARY KEY);
INSERT IGNORE INTO seen_users VALUES (1), (2), (1), (3), (2);
SELECT * FROM seen_users;
```


### 6. Incremental ETL — Watermark Pattern

Prathi roju **motham data reload cheyakunda**, kotha data matrame load cheyandi:

```sql
CREATE TABLE etl_watermark (job VARCHAR(50) PRIMARY KEY, last_loaded DATE);
INSERT INTO etl_watermark VALUES ('orders_daily', '2025-05-31');

CREATE TABLE orders_daily (
  order_date DATE PRIMARY KEY,
  orders INT,
  revenue DECIMAL(12,2)
);

-- Step 1: watermark tarvatha unna data matrame load
INSERT INTO orders_daily (order_date, orders, revenue)
SELECT order_date, COUNT(*), SUM(amount)
FROM app_orders
WHERE order_date > (SELECT last_loaded FROM etl_watermark WHERE job = 'orders_daily')
GROUP BY order_date;

-- Step 2: watermark update
UPDATE etl_watermark
SET last_loaded = (SELECT MAX(order_date) FROM orders_daily)
WHERE job = 'orders_daily';

SELECT * FROM orders_daily;
SELECT * FROM etl_watermark;
```

> **Production Tip:** Late-arriving data (ninna order ivvala vachindi) handle cheyadaniki watermark nunchi 1–2 days **overlap** tho reload + upsert chestharu.


### Day 14 Homework

1. `dim_product` dimension create cheyandi (`products` + `categories` join).
2. `fact_sales` & `dim_date` nunchi: **month_name wise** delivered revenue & orders.
3. `dim_customer_scd` lo Sita ni Guntur ki move cheyandi (SCD Type 2), full history chupinchandi.
4. `daily_revenue` table ki April nunchi data ni upsert tho load cheyandi — rendu sarlu run chesina duplicates raakudadu.
5. OLTP vs OLAP difference mee words lo — Swiggy example tho.


### Common Mistakes (Day 14)

| Mistake | Fix |
|---|---|
| Fact table lo text descriptions (city names) | Keys matrame; descriptions dimensions lo |
| SCD Type 2 lo old row close cheyakapovadam | Rendu current rows — double counting |
| Point-in-time join lekunda current dimension | History tappu (old orders new city lo) |
| Prathi roju full reload | Incremental (watermark) + upsert |
| Upsert lekunda re-run | Duplicates |


### Interview Questions (Day 14)

**Q1. Star schema vs snowflake?**
Star: dimensions denormalized (one level) — simple, fast queries. Snowflake: dimensions normalized into sub-tables — less redundancy, more joins.

**Q2. SCD Type 1 vs Type 2?**
Type 1 overwrite (history pothundi). Type 2 new row with validity dates (full history). Address/city laanti analysis-important attributes ki Type 2.

**Q3. Fact table grain ante?**
Prathi fact row em represent chesthundi (one order line? one order? one day per product?) — design lo first decide cheyali.


### Homework Solutions (Day 14)

```sql
-- 1. dim_product
CREATE TABLE dim_product AS
SELECT p.product_id AS product_key, p.product_name, c.category_name, p.price AS list_price
FROM products AS p
LEFT JOIN categories AS c ON c.category_id = p.category_id;

SELECT * FROM dim_product;
```

```sql
-- 2. Month name wise delivered revenue (fact_sales + dim_date)
SELECT d.month, d.month_name, COUNT(*) AS orders, SUM(f.amount) AS revenue
FROM fact_sales AS f
JOIN dim_date AS d ON d.date_key = f.date_key
WHERE f.is_delivered = 1
GROUP BY d.month, d.month_name
ORDER BY d.month;
```

```sql
-- 3. SCD Type 2: Sita moves to Guntur on 2025-05-01
CREATE TABLE dim_customer_scd (
  surrogate_key INTEGER PRIMARY KEY, customer_id INT, name VARCHAR(100), city VARCHAR(50),
  valid_from DATE, valid_to DATE, is_current INT
);
INSERT INTO dim_customer_scd (customer_id, name, city, valid_from, valid_to, is_current)
VALUES (2, 'Sita', 'Vijayawada', '2025-01-10', '9999-12-31', 1);

UPDATE dim_customer_scd SET valid_to = '2025-04-30', is_current = 0
WHERE customer_id = 2 AND is_current = 1;

INSERT INTO dim_customer_scd (customer_id, name, city, valid_from, valid_to, is_current)
VALUES (2, 'Sita', 'Guntur', '2025-05-01', '9999-12-31', 1);

SELECT * FROM dim_customer_scd ORDER BY valid_from;
```

```sql
-- 4. April data upsert (rendu sarlu run chesina duplicates raavu)
CREATE TABLE daily_revenue (revenue_date DATE PRIMARY KEY, revenue DECIMAL(12,2), orders INT);

INSERT INTO daily_revenue (revenue_date, revenue, orders)
SELECT order_date, SUM(amount), COUNT(*)
FROM app_orders
WHERE order_date >= '2025-04-01' AND order_date < '2025-05-01'
GROUP BY order_date
ON DUPLICATE KEY UPDATE revenue = VALUES(revenue), orders = VALUES(orders);

SELECT * FROM daily_revenue ORDER BY revenue_date;
```

**5. OLTP vs OLAP (Swiggy):** Order place, payment, delivery status update → OLTP (MySQL, millisecond writes). "Last quarter city wise restaurant revenue, cuisine trends" → OLAP warehouse (BigQuery/Snowflake, big aggregations on history).


### Summary

| Concept | Key Point |
|---|---|
| OLTP vs OLAP | Run business vs analyse business |
| Star schema | Fact (numbers) + Dimensions (context) |
| Date dimension | Recursive CTE tho generate |
| ROLLUP | Subtotals (MySQL); UNION ALL portable |
| SCD Type 2 | valid_from / valid_to / is_current rows |
| Upsert | ON DUPLICATE KEY UPDATE / ON CONFLICT / MERGE |
| Incremental load | Watermark table |

> **Next Day (Day 15):** Data Cleaning with SQL — messy real-world data ni clean cheyadam!


## Day 15 — Data Cleaning & Data Quality with SQL

Real world data **messy**: extra spaces, wrong case, different phone formats, fake emails, duplicates. Analyst time lo 60–70% cleaning ki pothundi! Ivvala SQL tho systematic cleaning nerchukundam.


### 1. Messy Data Setup

```sql
CREATE TABLE raw_leads (
  lead_id INT PRIMARY KEY,
  full_name VARCHAR(100),
  email VARCHAR(100),
  phone VARCHAR(30),
  city VARCHAR(50),
  signup_date VARCHAR(20)
);

INSERT INTO raw_leads VALUES
  (1, '  ravi kumar ',  'Ravi.Kumar@Gmail.com ', '+91 98765 43210', 'hyderabad',  '2025-03-01'),
  (2, 'SITA REDDY',     'sita@yahoo',            '98765-43211',     'Vijayawada ', '2025-03-02'),
  (3, 'Ravi Kumar',     'ravi.kumar@gmail.com',  '9876543210',      'Hyd',         '2025-03-01'),
  (4, 'arjun  rao',     '',                      '091-98765-43212', 'Guntur',      '2025-03-04'),
  (5, NULL,             'priya@outlook.com',     '12345',           'TIRUPATI',    'not given'),
  (6, 'Kiran Varma',    'kiran@company.in',      NULL,              'Secunderabad','2025-03-06');

SELECT * FROM raw_leads;
```


### 2. Whitespace & Case

```sql
SELECT
  lead_id,
  full_name,
  TRIM(full_name)  AS trimmed,
  UPPER(TRIM(city)) AS city_upper,
  LOWER(TRIM(email)) AS email_clean
FROM raw_leads;
```

**Proper Case (Ravi Kumar)** — MySQL lo INITCAP ledu. Two-word names ki:

```sql
SELECT
  full_name,
  CONCAT(
    UPPER(LEFT(SUBSTRING_INDEX(TRIM(full_name), ' ', 1), 1)),
    LOWER(SUBSTRING(SUBSTRING_INDEX(TRIM(full_name), ' ', 1), 2)),
    ' ',
    UPPER(LEFT(TRIM(SUBSTRING_INDEX(TRIM(full_name), ' ', -1)), 1)),
    LOWER(SUBSTRING(TRIM(SUBSTRING_INDEX(TRIM(full_name), ' ', -1)), 2))
  ) AS proper_name
FROM raw_leads
WHERE full_name IS NOT NULL;
```

> **Note:** 'arjun  rao' lo madhyalo **rendu spaces** — `SUBSTRING_INDEX(..., ' ', -1)` last word correct ga isthundi. Kani 3-word names (e.g. 'Sai Teja Reddy') ki ee logic saripodu — real projects lo ilanti logic application / Python lo better.


### 3. Empty Strings vs NULL

`''` (empty string) & `NULL` different! Reports lo confusion vasthundi. **Standardize: empty → NULL.**

```sql
SELECT
  lead_id,
  email,
  NULLIF(TRIM(email), '') AS email_or_null,
  CASE WHEN email IS NULL OR TRIM(email) = '' THEN 'Missing' ELSE 'Present' END AS email_status
FROM raw_leads;
```


### 4. Phone Number Standardization

Goal: 10 digit Indian mobile number matrame.

```sql
SELECT
  lead_id,
  phone,
  REPLACE(REPLACE(REPLACE(REPLACE(phone, ' ', ''), '-', ''), '+', ''), '(', '') AS digits_only,
  RIGHT(REPLACE(REPLACE(REPLACE(phone, ' ', ''), '-', ''), '+', ''), 10) AS last_10,
  CASE
    WHEN phone IS NULL THEN 'Missing'
    WHEN LENGTH(REPLACE(REPLACE(REPLACE(phone, ' ', ''), '-', ''), '+', '')) < 10 THEN 'Invalid'
    ELSE 'OK'
  END AS phone_status
FROM raw_leads;
```

> **Tip:** MySQL 8 lo `REGEXP_REPLACE(phone, '[^0-9]', '')` tho okka step lo digits matrame teesukovochu. Nested REPLACE anni databases lo work avuthundi.


### 5. Validation with REGEXP

```sql
SELECT
  lead_id,
  email,
  CASE
    WHEN email IS NULL OR TRIM(email) = '' THEN 'Missing'
    WHEN TRIM(email) REGEXP '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$' THEN 'Valid'
    ELSE 'Invalid'
  END AS email_check
FROM raw_leads;
```

**Email domain extract:**

```sql
SELECT
  LOWER(SUBSTRING_INDEX(TRIM(email), '@', -1)) AS domain,
  COUNT(*) AS leads
FROM raw_leads
WHERE email LIKE '%@%'
GROUP BY LOWER(SUBSTRING_INDEX(TRIM(email), '@', -1));
```


### 6. City Name Standardization — Mapping Table

'Hyd', 'hyderabad', 'Secunderabad' → 'Hyderabad'. Long CASE kanna **mapping table** better (business team update cheyochu):

```sql
CREATE TABLE city_map (
  raw_value VARCHAR(50) PRIMARY KEY,
  clean_city VARCHAR(50)
);
INSERT INTO city_map VALUES
  ('HYDERABAD', 'Hyderabad'), ('HYD', 'Hyderabad'), ('SECUNDERABAD', 'Hyderabad'),
  ('VIJAYAWADA', 'Vijayawada'), ('GUNTUR', 'Guntur'), ('TIRUPATI', 'Tirupati');

SELECT
  r.lead_id,
  r.city AS raw_city,
  COALESCE(m.clean_city, 'UNMAPPED: ' || TRIM(r.city)) AS clean_city
FROM raw_leads AS r
LEFT JOIN city_map AS m ON m.raw_value = UPPER(TRIM(r.city));
```

> **Warning:** Pai query lo `||` vadam — SQLite/PostgreSQL lo string concat. **MySQL lo `||` ante OR!** MySQL lo eppudu `CONCAT()` vadandi. (Ee common bug gurthu pettukovadaniki ikkada intentionally chupinchanu.)

```sql
-- MySQL safe version
SELECT
  r.lead_id,
  r.city AS raw_city,
  COALESCE(m.clean_city, CONCAT('UNMAPPED: ', TRIM(r.city))) AS clean_city
FROM raw_leads AS r
LEFT JOIN city_map AS m ON m.raw_value = UPPER(TRIM(r.city));
```


### 7. Duplicate Detection (Fuzzy) & Removal

Lead 1 & 3 — same person (email case & spaces different). **Normalized key** tho duplicates kanukkondi:

```sql
SELECT
  LOWER(TRIM(email)) AS email_key,
  COUNT(*) AS copies,
  GROUP_CONCAT(lead_id ORDER BY lead_id SEPARATOR ', ') AS lead_ids
FROM raw_leads
WHERE NULLIF(TRIM(email), '') IS NOT NULL
GROUP BY LOWER(TRIM(email))
HAVING COUNT(*) > 1;
```

**Delete duplicates (keep lowest lead_id):**

```sql
-- MySQL only: ❌ Error 1093 — You can't specify target table 'raw_leads' for update in FROM clause
DELETE FROM raw_leads
WHERE lead_id NOT IN (
  SELECT MIN(lead_id) FROM raw_leads GROUP BY LOWER(TRIM(email))
);
```

MySQL **same table nunchi subquery** tho delete allow cheyadu (Error 1093). **Workaround: Derived table lo wrap cheyandi** — MySQL daanni temporary result ga materialize chesthundi:

```sql
DELETE FROM raw_leads
WHERE lead_id NOT IN (
  SELECT keep_id FROM (
    SELECT MIN(lead_id) AS keep_id
    FROM raw_leads
    GROUP BY LOWER(TRIM(COALESCE(email, CONCAT('no-email-', lead_id))))
  ) AS keepers
);

SELECT lead_id, full_name, email FROM raw_leads;
```

> **Note:** `COALESCE(email, CONCAT('no-email-', lead_id))` enduku? Email NULL unna leads anni oke group ayyi, okkate migili, migatha vallu delete avvakudadu kada! Edge cases always alochinchandi.


### 8. Data Quality Report — One Query

Production pipelines lo **daily data quality checks** run chestharu:

```sql
CREATE TABLE raw_leads (
  lead_id INT PRIMARY KEY, full_name VARCHAR(100), email VARCHAR(100),
  phone VARCHAR(30), city VARCHAR(50), signup_date VARCHAR(20)
);
INSERT INTO raw_leads VALUES
  (1, '  ravi kumar ', 'Ravi.Kumar@Gmail.com ', '+91 98765 43210', 'hyderabad', '2025-03-01'),
  (2, 'SITA REDDY', 'sita@yahoo', '98765-43211', 'Vijayawada ', '2025-03-02'),
  (3, 'Ravi Kumar', 'ravi.kumar@gmail.com', '9876543210', 'Hyd', '2025-03-01'),
  (4, 'arjun  rao', '', '091-98765-43212', 'Guntur', '2025-03-04'),
  (5, NULL, 'priya@outlook.com', '12345', 'TIRUPATI', 'not given'),
  (6, 'Kiran Varma', 'kiran@company.in', NULL, 'Secunderabad', '2025-03-06');

SELECT 'Total rows'          AS check_name, COUNT(*) AS value FROM raw_leads
UNION ALL
SELECT 'Missing name',        COUNT(*) FROM raw_leads WHERE NULLIF(TRIM(full_name), '') IS NULL
UNION ALL
SELECT 'Missing email',       COUNT(*) FROM raw_leads WHERE NULLIF(TRIM(email), '') IS NULL
UNION ALL
SELECT 'Invalid email',       COUNT(*) FROM raw_leads
  WHERE NULLIF(TRIM(email), '') IS NOT NULL
    AND NOT (TRIM(email) REGEXP '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$')
UNION ALL
SELECT 'Duplicate emails',    COUNT(*) - COUNT(DISTINCT LOWER(TRIM(email))) FROM raw_leads
  WHERE NULLIF(TRIM(email), '') IS NOT NULL
UNION ALL
SELECT 'Bad signup_date',     COUNT(*) FROM raw_leads
  WHERE signup_date NOT REGEXP '^[0-9]{4}-[0-9]{2}-[0-9]{2}$';
```

> **Pro Tip:** Ee checks ni oka table lo daily save chesthe, data quality **trend** chudochu. Sudden ga "Missing email" perigithe — upstream form lo bug!


### Day 15 Homework

1. `raw_leads` nunchi **clean_leads** table create cheyandi: proper name, lowercase email (invalid → NULL), 10-digit phone, mapped city, DATE type signup_date (invalid → NULL).
2. `customers` table lo email domain wise count.
3. `bank_txns` lo duplicates (Day 10) ni **delete without Error 1093** query tho remove cheyandi.
4. Mee data quality report ki inko 2 checks add cheyandi: "phone not 10 digits", "unmapped city".
5. 'Sai Teja Reddy' laanti 3-word names ki proper case logic ni recursive CTE (Day 12 split technique) tho try cheyandi.


### Common Mistakes (Day 15)

| Mistake | Fix |
|---|---|
| Original raw data ni direct ga overwrite | Clean data **new table** lo; raw unchandi |
| Empty string & NULL mix | `NULLIF(TRIM(x), '')` standardize |
| MySQL lo `||` concat | `CONCAT()` (`||` = OR in MySQL) |
| Same-table subquery DELETE (Error 1093) | Derived table wrapper |
| NULL emails anni oka duplicate group | COALESCE with unique fallback |


### Interview Questions (Day 15)

**Q1. Duplicates kanukkovadam & delete — steps?**
Normalized key (LOWER/TRIM) tho GROUP BY HAVING COUNT > 1 → ROW_NUMBER / MIN(id) keep → SELECT tho verify → transaction lo DELETE.

**Q2. MySQL Error 1093 enti?**
UPDATE/DELETE target table ni same statement subquery lo read cheyalemu. Subquery ni derived table lo wrap chesthe MySQL materialize chesthundi.

**Q3. Data quality checks ki examples?**
Null %, invalid formats (regex), duplicates, referential orphans, out-of-range values, freshness (latest date).


### Homework Solutions (Day 15)

```sql
-- 1. clean_leads table
CREATE TABLE raw_leads (lead_id INT PRIMARY KEY, full_name VARCHAR(100), email VARCHAR(100), phone VARCHAR(30), city VARCHAR(50), signup_date VARCHAR(20));
INSERT INTO raw_leads VALUES
  (1, '  ravi kumar ', 'Ravi.Kumar@Gmail.com ', '+91 98765 43210', 'hyderabad', '2025-03-01'),
  (2, 'SITA REDDY', 'sita@yahoo', '98765-43211', 'Vijayawada ', '2025-03-02'),
  (3, 'arjun  rao', '', '091-98765-43212', 'Guntur', '2025-03-04'),
  (4, NULL, 'priya@outlook.com', '12345', 'TIRUPATI', 'not given');

CREATE TABLE clean_leads AS
SELECT
  lead_id,
  CASE WHEN NULLIF(TRIM(full_name), '') IS NULL THEN NULL
       ELSE CONCAT(UPPER(LEFT(TRIM(full_name), 1)), LOWER(SUBSTRING(TRIM(full_name), 2))) END AS full_name,
  CASE WHEN TRIM(email) REGEXP '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$'
       THEN LOWER(TRIM(email)) END AS email,
  CASE WHEN LENGTH(REPLACE(REPLACE(REPLACE(phone, ' ', ''), '-', ''), '+', '')) >= 10
       THEN RIGHT(REPLACE(REPLACE(REPLACE(phone, ' ', ''), '-', ''), '+', ''), 10) END AS phone,
  CONCAT(UPPER(LEFT(TRIM(city), 1)), LOWER(SUBSTRING(TRIM(city), 2))) AS city,
  CASE WHEN signup_date REGEXP '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' THEN DATE(signup_date) END AS signup_date
FROM raw_leads;

SELECT * FROM clean_leads;
```

```sql
-- 2. customers email domains
SELECT LOWER(SUBSTRING_INDEX(email, '@', -1)) AS domain, COUNT(*) AS customers
FROM customers
GROUP BY LOWER(SUBSTRING_INDEX(email, '@', -1));
```

```sql
-- 3. bank_txns duplicates delete (Error 1093 safe)
DELETE FROM bank_txns
WHERE txn_id IN (
  SELECT txn_id FROM (
    SELECT txn_id,
           ROW_NUMBER() OVER (PARTITION BY account_id, txn_date, txn_type, amount ORDER BY txn_id) AS rn
    FROM bank_txns
  ) AS d
  WHERE rn > 1
);
SELECT COUNT(*) AS remaining FROM bank_txns;
```


### Summary

| Problem | SQL Tool |
|---|---|
| Spaces / case | TRIM, UPPER, LOWER |
| Empty vs NULL | NULLIF(TRIM(x), '') |
| Formats | REPLACE (nested) / REGEXP_REPLACE |
| Validation | REGEXP patterns |
| Standard values | Mapping table + LEFT JOIN |
| Duplicates | Normalized key + GROUP BY / ROW_NUMBER |
| Delete dupes in MySQL | Derived table wrapper (Error 1093 fix) |
| Monitoring | Data quality report (UNION ALL checks) |

> **Next Day (Day 16):** Phase 4 start! Indexing internals — B-Trees, composite indexes & covering indexes.



# PHASE 4 — Performance, Concurrency & Production SQL


## Day 16 — Indexing Internals & Reading Query Plans

10 rows unte prathi query fast. **1 crore rows** unte? Correct index unte milliseconds, lekapothe minutes. Senior developer avvali ante **index ela pani chesthundo** telusukovali.


### 1. Index lekapothe em jaruguthundi? — Full Table Scan

Book lo "Normalization" topic vethakali. Index page lekapothe — **prathi page** turn cheyali (full scan). Index page unte — direct ga page number!

Database kuda ade: index lekapothe `WHERE phone = '98765...'` ki **anni rows** read chesthundi.

Practice kosam **50,000 rows** table create cheddam:

```sql
-- MySQL only: default recursion limit 1000 — 50k rows generate cheyadaniki penchali
SET SESSION cte_max_recursion_depth = 100000;
```

```sql
CREATE TABLE big_orders AS
WITH RECURSIVE seq AS (
  SELECT 1 AS n
  UNION ALL
  SELECT n + 1 FROM seq WHERE n < 50000
)
SELECT
  n AS order_id,
  (n % 5000) + 1 AS customer_id,
  DATE_ADD('2024-01-01', INTERVAL (n % 540) DAY) AS order_date,
  CASE n % 4 WHEN 0 THEN 'Delivered' WHEN 1 THEN 'Shipped' WHEN 2 THEN 'Pending' ELSE 'Cancelled' END AS status,
  (n * 37) % 10000 + 100 AS amount,
  CASE n % 6 WHEN 0 THEN 'Hyderabad' WHEN 1 THEN 'Vijayawada' WHEN 2 THEN 'Guntur'
             WHEN 3 THEN 'Warangal' WHEN 4 THEN 'Tirupati' ELSE 'Visakhapatnam' END AS city
FROM seq;

SELECT COUNT(*) AS total_rows FROM big_orders;
```

Ippudu customer 777 orders vethakandi — footer lo **time (ms)** gamaninchandi:

```sql
SELECT * FROM big_orders WHERE customer_id = 777;
```

Query plan chuddam:

```sql
EXPLAIN SELECT * FROM big_orders WHERE customer_id = 777;
```

Playground lo `SCAN big_orders` ani vasthundi = **full table scan** (50,000 rows check chesindi, 10 rows kosam!).


### 2. Index Create chesi Compare cheyandi

```sql
CREATE INDEX idx_big_orders_customer ON big_orders (customer_id);

EXPLAIN SELECT * FROM big_orders WHERE customer_id = 777;
```

Ippudu `SEARCH big_orders USING INDEX idx_big_orders_customer (customer_id=?)` — direct ga index lo vethikindi.

```sql
SELECT * FROM big_orders WHERE customer_id = 777;
```

Time compare cheyandi! Data perigekoddi difference **exponential** ga perugutundi.


### 3. B+Tree — Index Internal Structure

MySQL InnoDB indexes **B+Tree** structure lo untayi:

```text
                    [ 2500 | 5000 ]                ← Root node
                   /       |       \
        [800|1600]    [3300|4100]    [5800|...]    ← Internal nodes
         /  |  \         ...
    [1..799] [800..1599] ...                       ← Leaf nodes (sorted, linked)
         ↔        ↔        ↔                         (leaves okadanitho okati link)
```

- Tree **height chala takkuva** (3–4 levels lo crores of rows!) → 3–4 page reads tho row dorukuthundi
- Leaves **sorted & linked** → range queries (`BETWEEN`, `>`, `ORDER BY`) fast
- Insert/Update/Delete prathi sari tree update avvali → **writes slow** avuthayi

**Complexity:** Full scan = O(n), B+Tree lookup = O(log n). 1 crore rows: full scan 1,00,00,000 checks vs index ~ 4 page reads!


### 4. Clustered vs Secondary Index (InnoDB)

| | Clustered Index | Secondary Index |
|---|---|---|
| Enti | **Table data itself** PK order lo store | Separate B+Tree |
| Leaf lo em untundi | Full row | Indexed columns + **Primary Key** |
| Enni | Table ki **okkate** (Primary Key) | Chala create cheyochu |
| Lookup | Direct row | Index → PK → clustered index (**2 lookups**) |

> **Design Tip:** InnoDB lo prathi secondary index lo PK copy untundi. So **PK chinnaga** undali (INT/BIGINT). Long VARCHAR or UUID PKs → anni indexes pedda avuthayi, inserts random ga avuthayi (page splits).


### 5. Composite Index & Leftmost Prefix Rule

`CREATE INDEX idx ON t (a, b, c)` — phone directory laaga: first **surname** (a) tho sort, tarvatha **first name** (b)...

| Query WHERE | Index use avuthunda? |
|---|---|
| `a = 1` | ✅ Yes |
| `a = 1 AND b = 2` | ✅ Yes |
| `a = 1 AND b = 2 AND c = 3` | ✅ Yes (full) |
| `b = 2` | ❌ No (a skip chesaru) |
| `b = 2 AND c = 3` | ❌ No |
| `a = 1 AND c = 3` | ⚠️ Partial (a matrame) |
| `a > 1 AND b = 2` | ⚠️ a range tarvatha b use avvadu |

```sql
CREATE INDEX idx_big_city_status_date ON big_orders (city, status, order_date);

-- Leftmost columns (city, status) → index use avuthundi
EXPLAIN SELECT * FROM big_orders
WHERE city = 'Guntur' AND status = 'Pending';
```

```sql
-- status matrame (city skip) → leftmost rule break → index use avvadu
EXPLAIN SELECT * FROM big_orders
WHERE status = 'Pending';
```

**Column order ela decide cheyali:**
1. **Equality** conditions (`=`) columns mundu
2. **Range** conditions (`>`, `BETWEEN`) chivarlo
3. Ekkuva queries lo vache column mundu


### 6. Covering Index — Table ki vellalsina avasaram ledu!

Query ki kavalasina **anni columns index lone** unte, database table (clustered index) ki vellakunda index nunchi ne answer isthundi. MySQL EXPLAIN lo `Extra: Using index`.

```sql
CREATE INDEX idx_big_customer_amount ON big_orders (customer_id, amount);

-- customer_id & amount rendu index lo unnayi → covering
EXPLAIN SELECT customer_id, SUM(amount)
FROM big_orders
WHERE customer_id BETWEEN 100 AND 200
GROUP BY customer_id;
```

Playground plan lo `USING COVERING INDEX` chudandi.

> **Tip:** `SELECT *` covering index benefit ni champuthundi. Kavalasina columns matrame select cheyandi.


### 7. Selectivity & Cardinality — Prathi column ki index pettochaa?

**Selectivity** = distinct values / total rows. High selectivity (email, phone) → index chala useful. Low selectivity (gender, status with 3–4 values) → index takkuva useful.

```sql
SELECT
  COUNT(DISTINCT customer_id) * 1.0 / COUNT(*) AS customer_selectivity,
  COUNT(DISTINCT status)      * 1.0 / COUNT(*) AS status_selectivity,
  COUNT(DISTINCT city)        * 1.0 / COUNT(*) AS city_selectivity
FROM big_orders;
```

`status` = 4 values matrame → `WHERE status = 'Delivered'` 25% rows isthundi — optimizer full scan ye better ani decide cheyochu.

**Index costs:**
- Prathi INSERT/UPDATE/DELETE → anni indexes update → **writes slow**
- Disk space & memory (buffer pool)
- Too many indexes → optimizer confuse avvachu

> **Rule of thumb:** WHERE, JOIN ON, ORDER BY, GROUP BY lo **frequently** vache, **high selectivity** columns ki index. Unused indexes ni remove cheyandi.


### 8. MySQL EXPLAIN Output Reading

MySQL lo `EXPLAIN SELECT ...` output columns (most important):

| Column | Meaning | Good | Bad |
|---|---|---|---|
| `type` | Access method | `const`, `eq_ref`, `ref`, `range` | `ALL` (full scan), `index` (full index scan) |
| `key` | Use chesina index | Index name | NULL |
| `rows` | Estimate chesina rows | Small | Huge |
| `Extra` | Additional info | `Using index` (covering) | `Using filesort`, `Using temporary` |

**`type` best to worst:** `system` > `const` > `eq_ref` > `ref` > `range` > `index` > `ALL`

```sql
-- MySQL only: actual run time tho detailed plan (MySQL 8.0.18+)
EXPLAIN ANALYZE
SELECT city, COUNT(*) FROM big_orders
WHERE order_date >= '2025-01-01'
GROUP BY city;
```

> **Interview Tip:** "Slow query ni ela debug chestharu?" → (1) Slow query log tho query identify, (2) `EXPLAIN` / `EXPLAIN ANALYZE`, (3) `type = ALL` / huge `rows` / filesort chudandi, (4) index add or query rewrite, (5) malli EXPLAIN tho verify.


### Day 16 Homework

1. `big_orders` lo `WHERE order_date BETWEEN '2025-03-01' AND '2025-03-31'` — index mundu & tarvatha EXPLAIN + time compare.
2. `(status, city)` vs `(city, status)` — `WHERE city = 'Tirupati'` query ki edi use avuthundi? EXPLAIN tho prove cheyandi.
3. `SELECT order_id, amount FROM big_orders WHERE customer_id = 50` ki covering index design cheyandi.
4. Mee project lo oka table ki "ee 3 indexes kavali" ani justify cheyandi (query patterns tho).
5. Clustered vs secondary index difference ni diagram tho explain cheyandi.


### Common Mistakes (Day 16)

| Mistake | Fix |
|---|---|
| Prathi column ki index | Query patterns batti; unused indexes drop |
| Composite index wrong order | Equality columns first, range last |
| Low selectivity column single index | Composite lo part ga or skip |
| Long UUID/VARCHAR primary key (InnoDB) | Small INT/BIGINT PK |
| Index create chesi verify cheyakapovadam | EXPLAIN |


### Interview Questions (Day 16)

**Q1. Clustered vs non-clustered index?**
Clustered = table data itself PK order lo (InnoDB lo okkate). Secondary = separate B+Tree, leaf lo PK; extra lookup kavali (covering kakapothe).

**Q2. Covering index ante?**
Query ki kavalasina anni columns index lone — table access ledu. MySQL EXPLAIN Extra: "Using index".

**Q3. Composite (a, b) index `WHERE b = 1` ki use avuthunda?**
Usually kaadu — leftmost prefix rule. (MySQL 8 "skip scan" konni cases lo help chesthundi, kani depend avvakandi.)


### Homework Solutions (Day 16)

```sql
-- 1. Date range: index mundu & tarvatha
EXPLAIN SELECT COUNT(*) FROM big_orders
WHERE order_date BETWEEN '2025-03-01' AND '2025-03-31';
```

```sql
CREATE INDEX idx_big_orders_date ON big_orders (order_date);

EXPLAIN SELECT COUNT(*) FROM big_orders
WHERE order_date BETWEEN '2025-03-01' AND '2025-03-31';
```

```sql
-- 2. (city, status) vs (status, city) for WHERE city = ?
CREATE INDEX idx_city_status ON big_orders (city, status);
CREATE INDEX idx_status_city ON big_orders (status, city);

EXPLAIN SELECT * FROM big_orders WHERE city = 'Tirupati';
```

Plan `idx_city_status` choose chesthundi — city first column kabatti. `(status, city)` lo city second column — leftmost rule valla use avvadu.

```sql
-- 3. Covering index for customer_id → order_id, amount
CREATE INDEX idx_cust_cover ON big_orders (customer_id, amount);

EXPLAIN SELECT order_id, amount FROM big_orders WHERE customer_id = 50;
```

`order_id` InnoDB lo PK — secondary index leaf lo automatic ga untundi, so MySQL lo idi covering. Playground (SQLite) lo `order_id` rowid kaadu, kabatti plan lo covering raakapovachu — concept same.


### Summary

| Concept | Key Point |
|---|---|
| Full scan | Index lekapothe anni rows read |
| B+Tree | Low height, sorted linked leaves, O(log n) |
| Clustered index | InnoDB table = PK order lo data |
| Secondary index | Leaf lo PK → extra lookup |
| Composite index | Leftmost prefix rule; equality first, range last |
| Covering index | Anni columns index lo → table access ledu |
| EXPLAIN | type, key, rows, Extra chudandi |

> **Next Day (Day 17):** Query Optimization — sargable queries, pagination, N+1 & rewrite techniques!


## Day 17 — Query Optimization Techniques

Index create chesina, **query rasina vidhanam** valla index use avvakapovachu. Ivvala query rewriting techniques — real production lo daily vadevi.

> **Note:** Ee day examples `big_orders` table vadathayi. Day 16 skip chesthe, mundu kindi block run cheyandi.

```sql
CREATE TABLE big_orders AS
WITH RECURSIVE seq AS (
  SELECT 1 AS n UNION ALL SELECT n + 1 FROM seq WHERE n < 50000
)
SELECT
  n AS order_id,
  (n % 5000) + 1 AS customer_id,
  DATE_ADD('2024-01-01', INTERVAL (n % 540) DAY) AS order_date,
  CASE n % 4 WHEN 0 THEN 'Delivered' WHEN 1 THEN 'Shipped' WHEN 2 THEN 'Pending' ELSE 'Cancelled' END AS status,
  (n * 37) % 10000 + 100 AS amount,
  CASE n % 6 WHEN 0 THEN 'Hyderabad' WHEN 1 THEN 'Vijayawada' WHEN 2 THEN 'Guntur'
             WHEN 3 THEN 'Warangal' WHEN 4 THEN 'Tirupati' ELSE 'Visakhapatnam' END AS city
FROM seq;

CREATE INDEX idx_bo_date ON big_orders (order_date);
CREATE INDEX idx_bo_customer ON big_orders (customer_id);
CREATE INDEX idx_bo_city ON big_orders (city);
```


### 1. Sargable Queries (Search ARGument ABLE)

Column meeda **function / calculation** chesthe, index use avvadu — database prathi row ki function calculate cheyali.

```sql
-- ❌ Non-sargable: YEAR() function column meeda → index use avvadu
EXPLAIN SELECT COUNT(*) FROM big_orders
WHERE YEAR(order_date) = 2025;
```

```sql
-- ✅ Sargable: range condition → index use avuthundi
EXPLAIN SELECT COUNT(*) FROM big_orders
WHERE order_date >= '2025-01-01' AND order_date < '2026-01-01';
```

Rendu plans compare cheyandi: modatidi **`SCAN ... idx_bo_date`** — index lo **prathi entry** chadivi prathi date ki YEAR() calculate chesindi (full index scan, 50,000 entries). Rendodi **`SEARCH ... (order_date>? AND order_date<?)`** — B+Tree lo 2025-01-01 ki direct ga jump chesi, range matrame chadivindi. Data perigekoddi ee difference chala pedda avuthundi.

**Common non-sargable patterns & fixes:**

| ❌ Slow | ✅ Fast |
|---|---|
| `WHERE YEAR(d) = 2025` | `WHERE d >= '2025-01-01' AND d < '2026-01-01'` |
| `WHERE DATE(created_at) = '2025-03-01'` | `WHERE created_at >= '2025-03-01' AND created_at < '2025-03-02'` |
| `WHERE amount * 1.18 > 1000` | `WHERE amount > 1000 / 1.18` |
| `WHERE UPPER(email) = 'A@B.COM'` | Data lowercase lo store / case-insensitive collation |
| `WHERE name LIKE '%kumar'` | Full-text search / reverse column |
| `WHERE phone = 9876543210` (phone VARCHAR) | `WHERE phone = '9876543210'` (implicit conversion avoid) |

```sql
-- LIKE 'prefix%' index use chesthundi, LIKE '%suffix' cheyadu
EXPLAIN SELECT * FROM big_orders WHERE city LIKE 'Hyd%';
```

> **Note:** SQLite lo `LIKE` default case-insensitive kabatti ee prefix query kuda plan lo SCAN ga raavachu; MySQL lo (index collation match aithe) `range` scan avuthundi. Concept same: **leading wildcard (`'%...'`) eppudu index use cheyaledu.**


### 2. OR Conditions → UNION ALL

Different columns meeda OR → konni sarlu optimizer index merge cheyalekapovachu:

```sql
-- OR across different indexed columns
EXPLAIN SELECT * FROM big_orders
WHERE customer_id = 25 OR order_date = '2025-02-14';
```

```sql
-- Rewrite: prathi part tana index vadukuntundi
EXPLAIN
SELECT * FROM big_orders WHERE customer_id = 25
UNION ALL
SELECT * FROM big_orders WHERE order_date = '2025-02-14' AND customer_id <> 25;
```

> **Note:** Rendo part lo `customer_id <> 25` — duplicate rows raakunda (rendu conditions match ayye rows). Leda simple ga `UNION` vadochu (dedupe cost tho).

Playground plan chudandi — SQLite ee simple OR ni already rendu index searches ga handle chesindi (MySQL lo idi **index merge**). Kani complex OR conditions (JOINs, ranges tho kalisi) lo optimizers fail avvachu. **Rule: guess cheyakandi — EXPLAIN chusi decide cheyandi.** Plan lo full SCAN vasthe UNION ALL rewrite try cheyandi.


### 3. Pagination — OFFSET vs Keyset (Seek Method)

**OFFSET problem:** `LIMIT 20 OFFSET 40000` → database 40,020 rows read chesi 40,000 padesthundi! Page number perigekoddi slow.

```sql
-- ❌ Deep page with OFFSET (40,020 rows read)
SELECT order_id, order_date, amount
FROM big_orders
ORDER BY order_id
LIMIT 20 OFFSET 40000;
```

```sql
-- ✅ Keyset pagination: last page lo chivari order_id gurthupettukoni next page
SELECT order_id, order_date, amount
FROM big_orders
WHERE order_id > 40000          -- previous page last id
ORDER BY order_id
LIMIT 20;
```

| | OFFSET | Keyset |
|---|---|---|
| Deep pages speed | Slow (O(offset)) | Fast (index seek) |
| "Page 57 ki jump" | Easy | Difficult |
| New rows insert aithe | Duplicates/skips possible | Stable |
| Best for | Admin tables, small data | Infinite scroll, APIs, feeds |

Instagram / Twitter feeds **keyset (cursor)** pagination vadathayi.


### 4. Aggregate before Join, Filter before Aggregate

```sql
-- Filter mundu (WHERE), tarvatha join → takkuva rows join avuthayi
WITH recent AS (
  SELECT customer_id, COUNT(*) AS orders, SUM(amount) AS spend
  FROM big_orders
  WHERE order_date >= '2025-06-01'          -- 1. filter early
    AND status = 'Delivered'
  GROUP BY customer_id                       -- 2. aggregate (rows taggayi)
)
SELECT r.customer_id, r.orders, r.spend      -- 3. small result tho join/sort
FROM recent AS r
ORDER BY r.spend DESC
LIMIT 5;
```


### 5. EXISTS vs IN vs JOIN

```sql
-- "Delivered order unna customers" — 3 ways
SELECT COUNT(DISTINCT customer_id) FROM big_orders WHERE status = 'Delivered';
```

| Pattern | Eppudu |
|---|---|
| `EXISTS` | Existence check matrame; first match daggara stop |
| `IN (subquery)` | Small subquery result; MySQL 8 semi-join ga optimize chesthundi |
| `JOIN` + `DISTINCT` | ❌ Avoid — row explosion tarvatha dedupe (waste) |

> **Tip:** Join chesi duplicates vasthe `DISTINCT` pettadam **symptom fix** — root cause (fan-out, Day 3) fix cheyandi.


### 6. N+1 Query Problem (Application side)

Backend code lo common mistake:

```text
orders = query("SELECT * FROM orders LIMIT 100")      -- 1 query
for each order:
    customer = query("SELECT * FROM customers WHERE id = ?", order.customer_id)   -- 100 queries!
```

**101 queries** → network round trips valla page slow. **Fix: Oka JOIN query** or `WHERE id IN (...)` batch:

```sql
SELECT o.order_id, o.amount, c.full_name, c.city
FROM orders AS o
JOIN customers AS c ON c.customer_id = o.customer_id
ORDER BY o.order_id
LIMIT 100;
```

ORMs (Django, Hibernate, Sequelize) lo `select_related` / `include` / eager loading idhe.


### 7. More Optimization Habits

- **SELECT only needed columns** — network, memory, covering index benefits
- **Batch inserts:** `INSERT INTO t VALUES (...), (...), (...)` — 1000 single inserts kanna chala fast
- **Large UPDATE/DELETE batches lo:** oke sari 10 lakh rows lock cheyakandi

```sql
-- Batch delete: id ranges tho chinna chinna chunks (production lo loop lo run)
DELETE FROM big_orders
WHERE status = 'Cancelled' AND order_id BETWEEN 1 AND 10000;

SELECT COUNT(*) AS cancelled_left FROM big_orders WHERE status = 'Cancelled';
```

- **COUNT(*) vs COUNT(1)** — MySQL lo same performance; COUNT(*) standard
- **Statistics update:** `ANALYZE TABLE big_orders;` — optimizer ki correct row estimates
- **Avoid functions on JOIN columns:** `ON CAST(a.id AS CHAR) = b.ref` → index waste; data types match cheyandi

```sql
ANALYZE TABLE big_orders;
```


### Day 17 Homework

1. `WHERE MONTH(order_date) = 3 AND YEAR(order_date) = 2025` ni sargable ga rewrite chesi EXPLAIN compare cheyandi.
2. `big_orders` ki keyset pagination: `(order_date, order_id)` order lo page 2 query rayandi (ties handle!). Hint: `WHERE (order_date > ?) OR (order_date = ? AND order_id > ?)`.
3. `WHERE amount + 100 > 5000` — sargable cheyandi.
4. Mee backend code lo N+1 problem unna place gurthinchi, JOIN tho fix cheyandi.
5. "Slow query checklist" 10 points tho mee own cheat sheet tayaru cheyandi.


### Common Mistakes (Day 17)

| Mistake | Fix |
|---|---|
| Functions on indexed columns | Range / precomputed column |
| Deep OFFSET pagination | Keyset |
| Keyset with non-unique sort column | Tie-breaker (date, id) |
| JOIN + DISTINCT for duplicates | EXISTS / fix join grain |
| Huge single DELETE/UPDATE | Batches |


### Interview Questions (Day 17)

**Q1. Sargable ante?**
Search ARGument ABLE — condition index tho direct ga evaluate cheyagaligedi. Column meeda function/math unte non-sargable.

**Q2. OFFSET pagination problem?**
OFFSET n ki database n rows read chesi padesthundi — deep pages slow; concurrent inserts tho duplicates/skips. Keyset (`WHERE id > last_id`) fix.

**Q3. N+1 problem?**
List kosam 1 query + prathi item ki 1 query = N+1 round trips. JOIN / IN batch / ORM eager loading tho fix.


### Homework Solutions (Day 17)

```sql
-- 1. MONTH & YEAR → range
EXPLAIN SELECT * FROM big_orders
WHERE order_date >= '2025-03-01' AND order_date < '2025-04-01';
```

```sql
-- 2. Keyset page 2 by (order_date, order_id) — page 1 last row (2024-01-02, 1) anukondi
SELECT order_id, order_date, amount
FROM big_orders
WHERE order_date > '2024-01-02'
   OR (order_date = '2024-01-02' AND order_id > 1)
ORDER BY order_date, order_id
LIMIT 20;
```

```sql
-- 3. amount + 100 > 5000 → sargable
SELECT COUNT(*) FROM big_orders WHERE amount > 4900;
```


### Summary

| Technique | Key Point |
|---|---|
| Sargable | Column meeda function/math vaddu |
| LIKE | 'prefix%' ok, '%suffix' index use cheyadu |
| OR → UNION ALL | Different index columns ki |
| Keyset pagination | `WHERE id > last_id LIMIT n` |
| Filter early | WHERE → GROUP BY → JOIN small sets |
| N+1 | Loop queries badulu JOIN / IN batch |
| Batches | Large writes chunks lo |

> **Next Day (Day 18):** Transactions, Isolation Levels & Locking — concurrency bugs ni artham chesukundam!


## Day 18 — Transactions, Isolation & Locking Deep Dive

Oke time lo **1000 mandi** same flight last seat book chesthe? Same account nunchi rendu ATMs lo okesari withdraw chesthe? Concurrency bugs **rare ga** vasthayi kani vasthe chala danger (money loss!). Ivvala deep ga chuddam.


### 1. ACID Quick Recap

| Property | Meaning | Example |
|---|---|---|
| **A**tomicity | All or nothing | Transfer lo debit ayyi credit fail aithe → rollback |
| **C**onsistency | Rules (constraints) eppudu valid | Balance negative avvakudadu (CHECK) |
| **I**solation | Concurrent transactions okadanni okati disturb cheyakudadu | Ee roju topic! |
| **D**urability | Commit ayyaka crash aina data safe | Redo log / WAL |

```sql
-- Money transfer: rendu updates oke transaction lo
BEGIN;
UPDATE accounts SET balance = balance - 5000 WHERE id = 101;
UPDATE accounts SET balance = balance + 5000 WHERE id = 102;
COMMIT;

SELECT * FROM accounts;
```


### 2. Concurrency Anomalies

**Dirty Read** — Commit kaani data chadavadam:

| Time | Session A | Session B |
|---|---|---|
| T1 | `UPDATE accounts SET balance = 0 WHERE id = 101` | |
| T2 | | `SELECT balance ... ` → **0** (uncommitted!) |
| T3 | `ROLLBACK` | B tappu data meeda decision teesukundi |

**Non-repeatable Read** — Same row rendu sarlu chadivithe different value:

| Time | Session A | Session B |
|---|---|---|
| T1 | `SELECT balance` → 50000 | |
| T2 | | `UPDATE balance = 40000; COMMIT` |
| T3 | `SELECT balance` → **40000** (maarindi!) | |

**Phantom Read** — Same query rendu sarlu run chesthe kotha rows:

| Time | Session A | Session B |
|---|---|---|
| T1 | `SELECT COUNT(*) WHERE balance > 10000` → 2 | |
| T2 | | `INSERT` new rich account; `COMMIT` |
| T3 | Same query → **3** (phantom row!) | |

**Lost Update** — Rendu transactions read-modify-write chesthe okati overwrite:

| Time | Session A | Session B |
|---|---|---|
| T1 | Read stock = 10 | |
| T2 | | Read stock = 10 |
| T3 | Write stock = 10 − 1 = 9 | |
| T4 | | Write stock = 10 − 1 = 9 (**A update lost!** Real stock 8 avvali) |


### 3. Isolation Levels

| Level | Dirty Read | Non-repeatable | Phantom | Speed |
|---|---|---|---|---|
| READ UNCOMMITTED | Possible | Possible | Possible | Fastest |
| READ COMMITTED | ❌ | Possible | Possible | Fast |
| **REPEATABLE READ** (MySQL default) | ❌ | ❌ | Mostly ❌ (InnoDB gap locks) | Medium |
| SERIALIZABLE | ❌ | ❌ | ❌ | Slowest |

```sql
-- MySQL only
SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;
SELECT @@transaction_isolation;
```

> **Note:** PostgreSQL, Oracle, SQL Server default **READ COMMITTED**. MySQL InnoDB default **REPEATABLE READ**. Database maarithe behaviour maaruthundi — gurthupettukondi!


### 4. MVCC — Readers & Writers block cheskovu

InnoDB **MVCC (Multi-Version Concurrency Control)** vadathundi:
- Prathi row ki **versions** untayi (undo log lo old versions)
- Normal `SELECT` → **snapshot** read: transaction start ayina time data version chusthundi, **lock teesukodu**
- Anduke readers writers ni block cheyaru, writers readers ni block cheyaru

**Kani** — snapshot read tho read chesi, adi base chesukoni update chesthe → **lost update** risk. Solution: locking reads or atomic updates.


### 5. Lost Update — 3 Solutions

**Solution 1: Atomic UPDATE (Best — simplest)**

Read chesi app lo calculate cheyakunda, **database lone** calculate:

```sql
CREATE TABLE inventory (
  product VARCHAR(50) PRIMARY KEY,
  stock INT NOT NULL CHECK (stock >= 0)
);
INSERT INTO inventory VALUES ('Smartphone', 2);
SELECT * FROM inventory;
```

Ippudu kindi block ni **3 sarlu Run** cheyandi (prathi run = oka customer "Buy" click):

```sql
-- Stock unte matrame reduce — check & update oke atomic statement
UPDATE inventory
SET stock = stock - 1
WHERE product = 'Smartphone' AND stock >= 1;

SELECT * FROM inventory;
```

Modati rendu runs lo stock 1, 0 avuthundi. 3rd run lo **0 rows affected** (stock ledu) — overselling impossible! App lo "rows affected = 0" aithe "Out of stock" chupinchandi.

**Solution 2: Pessimistic Locking — SELECT ... FOR UPDATE**

```sql
-- MySQL only
START TRANSACTION;
SELECT stock FROM inventory WHERE product = 'Smartphone' FOR UPDATE;  -- row lock!
-- Vere transactions ee row ni update/lock cheyalevu — wait chestharu
UPDATE inventory SET stock = stock - 1 WHERE product = 'Smartphone';
COMMIT;  -- lock release
```

| Locking read | Meaning |
|---|---|
| `FOR UPDATE` | Exclusive lock — nenu update chestha, vere evaru touch cheyakandi |
| `FOR SHARE` | Shared lock — chadavochu, kani evaru update cheyakudadu |
| `FOR UPDATE SKIP LOCKED` | Locked rows skip — **job queues** ki perfect |
| `FOR UPDATE NOWAIT` | Lock dorakapothe ventane error (wait cheyadu) |

**Solution 3: Optimistic Locking — Version Column**

Lock teesukokunda, update time lo "**nenu chadivinappati nunchi evaru maarcharaa?**" check:

```sql
CREATE TABLE seat_booking (
  seat_no VARCHAR(5) PRIMARY KEY,
  passenger VARCHAR(50),
  version INT NOT NULL DEFAULT 0
);
INSERT INTO seat_booking VALUES ('12A', NULL, 0);

-- User A & B iddaru version = 0 chadivaru.
-- User A update (version match ayyindi → success, version 1 ayyindi):
UPDATE seat_booking
SET passenger = 'Ravi', version = version + 1
WHERE seat_no = '12A' AND version = 0;

-- User B update (paatha version 0 tho → 0 rows affected → "Seat already taken, refresh!")
UPDATE seat_booking
SET passenger = 'Sita', version = version + 1
WHERE seat_no = '12A' AND version = 0;

SELECT * FROM seat_booking;
```

| | Pessimistic (FOR UPDATE) | Optimistic (version) |
|---|---|---|
| Conflicts frequent | ✅ Better | Many retries |
| Conflicts rare | Unnecessary locking | ✅ Better |
| Long user think time (forms) | ❌ Locks hold avvakudadu | ✅ Perfect |


### 6. Deadlocks

Rendu transactions okari lock kosam okaru wait → **deadlock**. MySQL detect chesi okadanni rollback chesthundi (Error 1213).

| Time | Session A | Session B |
|---|---|---|
| T1 | Lock account 101 | |
| T2 | | Lock account 102 |
| T3 | Wait for 102... | |
| T4 | | Wait for 101... 💥 **DEADLOCK** |

**Prevention:**
1. **Same order lo lock** — eppudu chinna id first (101 tarvatha 102), transfer direction edaina
2. **Short transactions** — transaction lo user input / API calls / sleep vaddu
3. Proper **indexes** — index lekapothe UPDATE ekkuva rows lock chesthundi
4. Application lo **retry logic** — deadlock error vasthe transaction malli try

```sql
-- MySQL only: deadlock-safe transfer — eppudu lower id first lock
START TRANSACTION;
SELECT * FROM accounts WHERE id IN (101, 102) ORDER BY id FOR UPDATE;
UPDATE accounts SET balance = balance - 1000 WHERE id = 102;
UPDATE accounts SET balance = balance + 1000 WHERE id = 101;
COMMIT;
```


### 7. SAVEPOINT — Partial Rollback

```sql
BEGIN;
UPDATE accounts SET balance = balance - 1000 WHERE id = 101;
SAVEPOINT after_debit;

UPDATE accounts SET balance = balance + 1000 WHERE id = 999;   -- wrong account (0 rows)
ROLLBACK TO after_debit;                                       -- only 2nd step undo

UPDATE accounts SET balance = balance + 1000 WHERE id = 102;   -- correct account
COMMIT;

SELECT * FROM accounts;
```


### 8. Idempotency — Double Payment Prevention

User "Pay" button rendu sarlu click chesadu / network retry → **same payment rendu sarlu?** UNIQUE constraint tho prevent:

```sql
CREATE TABLE payments_log (
  payment_id INTEGER PRIMARY KEY,
  idempotency_key VARCHAR(64) NOT NULL UNIQUE,   -- client generate chesina unique key
  account_id INT,
  amount DECIMAL(10,2)
);

INSERT INTO payments_log (idempotency_key, account_id, amount)
VALUES ('pay-7f3a-001', 101, 2500);

-- Retry with SAME key → ignored (double charge ledu!)
INSERT IGNORE INTO payments_log (idempotency_key, account_id, amount)
VALUES ('pay-7f3a-001', 101, 2500);

SELECT * FROM payments_log;
```

PhonePe, Razorpay, Stripe APIs anni **idempotency keys** vadathayi.


### Day 18 Homework

1. Flight booking lo last seat ki 2 users — lost update timeline table rasi, atomic UPDATE fix rayandi.
2. Job queue table design cheyandi (`jobs(id, status, payload)`) — multiple workers jobs pick chesukovadaniki `FOR UPDATE SKIP LOCKED` query rayandi.
3. Optimistic locking tho `products` price update scenario — conflict aithe app em cheyali?
4. Mee bank transfer procedure lo deadlock raakunda em rules follow avutharu? 4 points.
5. READ COMMITTED vs REPEATABLE READ — non-repeatable read example tho explain cheyandi.


### Common Mistakes (Day 18)

| Mistake | Fix |
|---|---|
| Read → app lo calculate → write (lost update) | Atomic UPDATE or locks |
| Transaction lo user input / API calls | Transactions short |
| Different order lo locks (deadlocks) | Consistent order (lower id first) |
| Deadlock error ki retry ledu | Application retry logic |
| "rows affected" check cheyakapovadam | 0 rows = conflict / out of stock |


### Interview Questions (Day 18)

**Q1. Optimistic vs pessimistic locking?**
Pessimistic: mundu lock (`FOR UPDATE`) — conflicts frequent aithe. Optimistic: version column check at update — conflicts rare, long think-time forms ki.

**Q2. Deadlock ela avoid chestharu?**
Same order lo locks, short transactions, proper indexes (less rows locked), retry on deadlock.

**Q3. MySQL default isolation?**
REPEATABLE READ (InnoDB, MVCC + gap locks). PostgreSQL/Oracle/SQL Server default READ COMMITTED.


### Homework Solutions (Day 18)

**1. Flight last seat — lost update timeline:**

| Time | User A | User B |
|---|---|---|
| T1 | Read seats_left = 1 | |
| T2 | | Read seats_left = 1 |
| T3 | Write seats_left = 0, book A | |
| T4 | | Write seats_left = 0, book B ❌ (overbooked) |

```sql
-- Fix: atomic conditional update
CREATE TABLE flights (flight_no VARCHAR(10) PRIMARY KEY, seats_left INT CHECK (seats_left >= 0));
INSERT INTO flights VALUES ('6E-123', 1);

UPDATE flights SET seats_left = seats_left - 1 WHERE flight_no = '6E-123' AND seats_left > 0;  -- A: 1 row
UPDATE flights SET seats_left = seats_left - 1 WHERE flight_no = '6E-123' AND seats_left > 0;  -- B: 0 rows

SELECT * FROM flights;
```

```sql
-- 2. MySQL only: job queue — workers lock & pick jobs without waiting on each other
START TRANSACTION;
SELECT id, payload FROM jobs
WHERE status = 'pending'
ORDER BY id
LIMIT 1
FOR UPDATE SKIP LOCKED;
-- UPDATE jobs SET status = 'running' WHERE id = <picked id>;
COMMIT;
```

```sql
-- 3. Optimistic locking — product price
CREATE TABLE price_list (product VARCHAR(50) PRIMARY KEY, price DECIMAL(10,2), version INT DEFAULT 0);
INSERT INTO price_list VALUES ('Laptop', 54999, 0);

UPDATE price_list SET price = 52999, version = version + 1 WHERE product = 'Laptop' AND version = 0;  -- admin 1 ✅
UPDATE price_list SET price = 55999, version = version + 1 WHERE product = 'Laptop' AND version = 0;  -- admin 2: 0 rows

SELECT * FROM price_list;
```

Admin 2 ki app: "Price already changed by someone — reload & review" chupinchali.


### Summary

| Concept | Key Point |
|---|---|
| Anomalies | Dirty, non-repeatable, phantom, lost update |
| MySQL default | REPEATABLE READ (others: READ COMMITTED) |
| MVCC | Snapshot reads, no read locks |
| Atomic UPDATE | `SET x = x - 1 WHERE x >= 1` — simplest fix |
| FOR UPDATE | Pessimistic row lock |
| Version column | Optimistic locking |
| Deadlock | Consistent lock order + short txns + retry |
| Idempotency key | UNIQUE constraint prevents duplicates |

> **Next Day (Day 19):** Production SQL — views, triggers, stored procedures, JSON & security!


## Day 19 — Production SQL: Views, Triggers, JSON & Security

Real applications lo SQL **production lo safe ga, maintainable ga** ela vadali — ivvala chuddam.


### 1. Views — Abstraction & Security

**View** = saved SELECT query. Complex logic ni hide chesthundi, sensitive columns ni restrict chesthundi.

```sql
CREATE VIEW v_employee_directory AS
SELECT
  e.emp_id,
  e.name,
  COALESCE(e.department, 'Unassigned') AS department,
  e.city,
  m.name AS manager
FROM employees AS e
LEFT JOIN employees AS m ON m.emp_id = e.manager_id;
-- salary column ledu → directory chuse vallaki salary kanapadadu!

SELECT * FROM v_employee_directory WHERE department = 'CSE';
```

**Reporting view (business logic oka chota):**

```sql
CREATE VIEW v_monthly_kpis AS
SELECT
  DATE_FORMAT(order_date, '%Y-%m') AS month,
  COUNT(*) AS orders,
  SUM(CASE WHEN status = 'Delivered' THEN amount ELSE 0 END) AS revenue,
  COUNT(DISTINCT user_id) AS buyers
FROM app_orders
GROUP BY DATE_FORMAT(order_date, '%Y-%m');

SELECT * FROM v_monthly_kpis ORDER BY month;
```

> **Tip:** "Revenue" definition (Delivered only? Returns minus?) **oka view lo** unte, anni dashboards same number chupisthayi. Different teams different numbers chupinche problem pothundi.

**Views limitations:**
- Normal view **data store cheyadu** — prathi sari underlying query run avuthundi
- Complex views meeda views (nested) → slow & debugging kashtam
- MySQL lo **materialized views ledu** → summary table + scheduled refresh tho emulate:

```sql
CREATE TABLE mv_monthly_kpis AS
SELECT * FROM v_monthly_kpis;

-- Refresh (nightly job lo run):
DELETE FROM mv_monthly_kpis;
INSERT INTO mv_monthly_kpis SELECT * FROM v_monthly_kpis;

SELECT * FROM mv_monthly_kpis;
```


### 2. Triggers — Automatic Actions

Trigger = table meeda INSERT/UPDATE/DELETE jarigithe **automatic ga** run ayye code. Common use: **audit log**.

```sql
-- MySQL only: salary change history automatic ga save
CREATE TABLE salary_audit (
  audit_id INT AUTO_INCREMENT PRIMARY KEY,
  emp_id INT,
  old_salary DECIMAL(10,2),
  new_salary DECIMAL(10,2),
  changed_by VARCHAR(100),
  changed_at DATETIME DEFAULT NOW()
);

DELIMITER //
CREATE TRIGGER trg_salary_audit
AFTER UPDATE ON employees
FOR EACH ROW
BEGIN
  IF OLD.salary <> NEW.salary THEN
    INSERT INTO salary_audit (emp_id, old_salary, new_salary, changed_by)
    VALUES (OLD.emp_id, OLD.salary, NEW.salary, CURRENT_USER());
  END IF;
END //
DELIMITER ;
```

| Pros | Cons |
|---|---|
| App bypass chesina (manual SQL) audit miss avvadu | Hidden logic — developers ki teliyadu |
| Data consistency guarantee | Debugging kashtam, performance cost |
| | Bulk operations slow |

> **Rule:** Triggers ni **audit, simple denormalization sync** ki matrame vadandi. Business logic (emails, payments) application lo undali.


### 3. Stored Procedures — Recap with Error Handling

```sql
-- MySQL only: safe money transfer procedure
DELIMITER //
CREATE PROCEDURE transfer_money(IN p_from INT, IN p_to INT, IN p_amount DECIMAL(12,2))
BEGIN
  DECLARE EXIT HANDLER FOR SQLEXCEPTION
  BEGIN
    ROLLBACK;
    RESIGNAL;   -- error ni caller ki pampu
  END;

  IF p_amount <= 0 THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Amount must be positive';
  END IF;

  START TRANSACTION;
    -- deadlock avoid: lower id first lock
    SELECT id FROM accounts WHERE id IN (p_from, p_to) ORDER BY id FOR UPDATE;

    UPDATE accounts SET balance = balance - p_amount
    WHERE id = p_from AND balance >= p_amount;

    IF ROW_COUNT() = 0 THEN
      SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Insufficient balance';
    END IF;

    UPDATE accounts SET balance = balance + p_amount WHERE id = p_to;
  COMMIT;
END //
DELIMITER ;

CALL transfer_money(101, 102, 2500);
```

Ee procedure lo Days 17–18 concepts anni: atomic check, lock ordering, transaction, error handling!


### 4. JSON in SQL

Modern apps lo flexible data (settings, metadata, API payloads) **JSON columns** lo store chestharu.

```sql
CREATE TABLE user_profiles (
  user_id INT PRIMARY KEY,
  profile JSON
);

INSERT INTO user_profiles VALUES
  (1, '{"name": "Ravi", "city": "Hyderabad", "skills": ["SQL", "Python"], "plan": "premium"}'),
  (2, '{"name": "Sita", "city": "Vijayawada", "skills": ["Java"], "plan": "free"}'),
  (3, '{"name": "Arjun", "city": "Hyderabad", "skills": [], "plan": "premium"}');

SELECT
  user_id,
  JSON_EXTRACT(profile, '$.name')      AS name_json,
  profile ->> '$.city'                 AS city,
  profile ->> '$.skills[0]'            AS first_skill,
  JSON_LENGTH(profile, '$.skills')     AS skill_count
FROM user_profiles;
```

| MySQL JSON | Meaning |
|---|---|
| `JSON_EXTRACT(col, '$.key')` / `col -> '$.key'` | JSON value — MySQL lo strings quotes tho (`"Ravi"`) |
| `col ->> '$.key'` | Unquoted text value |
| `JSON_LENGTH(col, '$.arr')` | Array length |
| `JSON_CONTAINS(col, '"SQL"', '$.skills')` | Array lo value unda |
| `JSON_OBJECT('k', v)` | JSON build |

```sql
-- Hyderabad premium users
SELECT user_id, profile ->> '$.name' AS name
FROM user_profiles
WHERE profile ->> '$.city' = 'Hyderabad'
  AND profile ->> '$.plan' = 'premium';
```

> **Note:** JSON lo `true`/`false` booleans ni `->>` tho extract chesthe, MySQL `'true'` (text) isthundi, SQLite/PostgreSQL vere ga treat chesthayi. **Databases madhya JSON behaviour differences** common — anduke ee example lo text value (`"plan": "premium"`) vadam. Production lo mee database docs chudandi.

**JSON vs Columns — eppudu edi?**
- Filter / join / aggregate **frequently** chese fields → **normal columns** (index, types, constraints)
- Optional, varying, rarely-queried attributes → JSON
- MySQL lo JSON field meeda index kavali ante **generated column + index**


### 5. SQL Injection — #1 Security Bug

User input ni **direct ga string concat** chesi query build chesthe:

```text
query = "SELECT * FROM users WHERE email = '" + userInput + "'"

userInput = ' OR '1'='1
→ SELECT * FROM users WHERE email = '' OR '1'='1'     ← ANNI users data leak!

userInput = '; DROP TABLE users; --
→ table delete!
```

**Fix: Parameterized queries (Prepared statements) — eppudu!**

```text
Python:   cursor.execute("SELECT * FROM users WHERE email = %s", (user_input,))
Node.js:  db.query("SELECT * FROM users WHERE email = ?", [userInput])
Java:     PreparedStatement ps = conn.prepareStatement("SELECT * FROM users WHERE email = ?");
```

Database ki query structure & data **separate** ga velthayi — input eppudu code ga execute avvadu.

> **Warning:** Table names / column names / ORDER BY direction parameters ga pass cheyalemu. Avi user input nunchi vasthe **allow-list** (fixed options list) tho validate cheyandi.


### 6. Least Privilege — Database Users

```sql
-- MySQL only
CREATE USER 'report_app'@'%' IDENTIFIED BY 'Strong#Pass2025';
GRANT SELECT ON shop.v_monthly_kpis TO 'report_app'@'%';     -- view matrame, tables kaadu!

CREATE USER 'order_service'@'10.0.%' IDENTIFIED BY 'Another#Pass2025';
GRANT SELECT, INSERT, UPDATE ON shop.orders TO 'order_service'@'10.0.%';
-- DELETE, DROP ivvaledu
```

- Application ki **root/admin user** eppudu vaddu
- Prathi service ki separate user, kavalasina permissions matrame
- Sensitive columns ki **views** tho access


### 7. Production Habits — Checklist

**Schema changes (migrations):**
- Pedda tables meeda `ALTER TABLE` lock cheyochu — **online DDL** (`ALGORITHM=INPLACE`) / tools (gh-ost, pt-online-schema-change)
- Backward compatible changes: kotha column **nullable/default tho** add → backfill **batches lo** → tarvatha NOT NULL
- Column rename/drop **multi-step** (app deploy tho coordinate)

**Data safety:**
- Production lo `UPDATE`/`DELETE` mundu **same WHERE tho SELECT** run chesi row count check
- `BEGIN` → change → verify → `COMMIT` (lekapothe `ROLLBACK`)
- **Soft delete** (`deleted_at` column) important data ki — accidental delete recover cheyochu
- Audit columns: `created_at`, `updated_at`, `created_by`

```sql
-- Soft delete pattern
CREATE TABLE articles (
  article_id INT PRIMARY KEY,
  title VARCHAR(200),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  deleted_at DATETIME NULL
);
INSERT INTO articles (article_id, title) VALUES (1, 'SQL Joins in Telugu'), (2, 'Window Functions Guide');

-- "Delete" = mark only
UPDATE articles SET deleted_at = '2025-06-01 10:00:00' WHERE article_id = 2;

-- App queries eppudu active rows matrame
SELECT article_id, title FROM articles WHERE deleted_at IS NULL;
```


### Day 19 Homework

1. `app_orders` + `app_users` tho `v_user_summary` view create cheyandi (user, city, orders, delivered revenue, last order date).
2. Product price change audit trigger rayandi (MySQL syntax) — old price, new price, changed_at.
3. `user_profiles` lo Python skill unna users — JSON query.
4. Login form query lo SQL injection ela jarugutundo example tho explain chesi, parameterized version rayandi (mee favourite language lo).
5. Analytics team kosam read-only DB user ki permissions design cheyandi.


### Common Mistakes (Day 19)

| Mistake | Fix |
|---|---|
| Business logic triggers lo hide | Audit/sync ki matrame |
| Views meeda views meeda views | Flat views; heavy ki summary tables |
| JSON lo frequently filtered fields | Real columns / generated column + index |
| String concat SQL with user input | Parameterized queries |
| App ki root DB user | Least privilege users |


### Interview Questions (Day 19)

**Q1. View vs materialized view?**
View = saved query (prathi sari run). Materialized view = result store chesi refresh (Postgres, Oracle lo native; MySQL lo summary table + job).

**Q2. SQL injection ela prevent chestharu?**
Parameterized queries / prepared statements; identifiers ki allow-list; least privilege; ORM safe APIs.

**Q3. Trigger use cases?**
Audit logs, simple derived column sync, enforcing complex constraints. Avoid: emails, external calls, heavy business workflows.


### Homework Solutions (Day 19)

```sql
-- 1. v_user_summary
CREATE VIEW v_user_summary AS
SELECT
  u.user_id,
  u.name,
  u.city,
  COUNT(o.order_id) AS orders,
  COALESCE(SUM(CASE WHEN o.status = 'Delivered' THEN o.amount END), 0) AS delivered_revenue,
  MAX(o.order_date) AS last_order_date
FROM app_users AS u
LEFT JOIN app_orders AS o ON o.user_id = u.user_id
GROUP BY u.user_id, u.name, u.city;

SELECT * FROM v_user_summary ORDER BY delivered_revenue DESC;
```

```sql
-- 2. MySQL only: price change audit trigger
CREATE TABLE price_audit (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT, old_price DECIMAL(10,2), new_price DECIMAL(10,2),
  changed_at DATETIME DEFAULT NOW()
);

DELIMITER //
CREATE TRIGGER trg_price_audit
AFTER UPDATE ON products
FOR EACH ROW
BEGIN
  IF OLD.price <> NEW.price THEN
    INSERT INTO price_audit (product_id, old_price, new_price)
    VALUES (OLD.product_id, OLD.price, NEW.price);
  END IF;
END //
DELIMITER ;
```

```sql
-- 3. Python skill unna users (JSON)
CREATE TABLE user_profiles (user_id INT PRIMARY KEY, profile JSON);
INSERT INTO user_profiles VALUES
  (1, '{"name": "Ravi", "skills": ["SQL", "Python"]}'),
  (2, '{"name": "Sita", "skills": ["Java"]}');

SELECT user_id, profile ->> '$.name' AS name
FROM user_profiles
WHERE profile LIKE '%"Python"%';
```

> **Note:** MySQL lo correct way: `WHERE JSON_CONTAINS(profile, '"Python"', '$.skills')`. LIKE quick check matrame — "Python3" laanti values ni kuda match chesthundi.


### Summary

| Topic | Key Point |
|---|---|
| Views | Abstraction + column-level security |
| Materialized view (MySQL) | Summary table + refresh job |
| Triggers | Audit ki ok, business logic ki vaddu |
| Procedures | Transaction + handler + SIGNAL |
| JSON | Flexible attributes; frequent filters → columns |
| SQL injection | Parameterized queries — always |
| Least privilege | App ki kavalasina permissions matrame |
| Safety | SELECT before DELETE, soft deletes, batches |

> **Next Day (Day 20):** Final Day! SQL Interview Masterclass + Capstone Project!


## Day 20 — SQL Interview Masterclass & Capstone Project

Final day! 🎉 Top companies (Amazon, Flipkart, Swiggy, Deloitte, TCS Digital...) lo adige **classic SQL problems** solutions tho, tarvatha mee **capstone project**.


### 1. Interview lo SQL Question ela approach cheyali

1. **Clarify** — "Ties unte? NULLs? Duplicates?" — interviewer ki questions adagandi (idi positive signal!)
2. **Output shape** decide — "Final ga ee columns, prathi row enti represent chesthundi?"
3. **Step by step CTEs** — direct ga pedda query rayakandi
4. **Edge cases** — empty table, single row, ties, NULL
5. **Optimize** — index, sargable, window vs self-join gurinchi matladandi


### 2. Problem 1: Second Highest Salary

"Second highest **distinct** salary. Lekapothe NULL return cheyali."

```sql
-- Method 1: Subquery (classic)
SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);
```

```sql
-- Method 2: DENSE_RANK (Nth highest ki generalize)
SELECT MAX(salary) AS second_highest      -- MAX: row lekapothe NULL vasthundi
FROM (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
  FROM employees
) AS t
WHERE rnk = 2;
```

> **Trick:** Outer `MAX()` enduku? Rank 2 row lekapothe empty result kaakunda **NULL** row ivvadaniki (LeetCode requirement).


### 3. Problem 2: Department wise Top 3 Salaries

```sql
WITH ranked AS (
  SELECT
    d.dept_name,
    e.name,
    e.salary,
    DENSE_RANK() OVER (PARTITION BY e.dept_id ORDER BY e.salary DESC) AS rnk
  FROM employees AS e
  JOIN departments AS d ON d.dept_id = e.dept_id
)
SELECT dept_name, name, salary
FROM ranked
WHERE rnk <= 3
ORDER BY dept_name, salary DESC;
```


### 4. Problem 3: Duplicate Emails

```sql
CREATE TABLE person (id INT PRIMARY KEY, email VARCHAR(100));
INSERT INTO person VALUES (1, 'a@b.com'), (2, 'c@d.com'), (3, 'a@b.com'), (4, 'e@f.com'), (5, 'c@d.com');

-- Duplicate emails
SELECT email
FROM person
GROUP BY email
HAVING COUNT(*) > 1;
```

```sql
-- Delete duplicates, keep smallest id (MySQL-safe version)
DELETE FROM person
WHERE id NOT IN (
  SELECT keep_id FROM (SELECT MIN(id) AS keep_id FROM person GROUP BY email) AS k
);

SELECT * FROM person ORDER BY id;
```


### 5. Problem 4: Consecutive Numbers (3 times in a row)

"Logs table lo **3 consecutive rows** same number unna numbers."

```sql
CREATE TABLE num_logs (id INT PRIMARY KEY, num INT);
INSERT INTO num_logs VALUES (1, 1), (2, 1), (3, 1), (4, 2), (5, 1), (6, 2), (7, 2), (8, 2), (9, 3);

SELECT DISTINCT num AS consecutive_num
FROM (
  SELECT
    num,
    LAG(num, 1)  OVER (ORDER BY id) AS prev1,
    LAG(num, 2)  OVER (ORDER BY id) AS prev2
  FROM num_logs
) AS t
WHERE num = prev1 AND num = prev2;
```


### 6. Problem 5: Rising Temperature

"Previous day kanna temperature ekkuva unna dates." (Dates lo gaps undochu!)

```sql
CREATE TABLE weather (id INT PRIMARY KEY, record_date DATE, temperature INT);
INSERT INTO weather VALUES
  (1, '2025-04-01', 34), (2, '2025-04-02', 36), (3, '2025-04-03', 35),
  (4, '2025-04-05', 38), (5, '2025-04-06', 39);

-- Correct: actual previous CALENDAR day tho compare (LAG previous ROW kaadu!)
SELECT w.record_date, w.temperature, y.temperature AS yesterday
FROM weather AS w
JOIN weather AS y
  ON y.record_date = DATE_SUB(w.record_date, INTERVAL 1 DAY)
WHERE w.temperature > y.temperature;
```

> **Trap:** `LAG()` vadithe 04-05 ni 04-03 tho compare chesthundi (04-04 data ledu). Question "previous **day**" ante self-join on date − 1 correct. Ilanti traps interviewers ki istam!


### 7. Problem 6: Customers who bought ALL products

"**Relational division**" — every product konna customers:

```sql
CREATE TABLE purchases (customer VARCHAR(20), product VARCHAR(20));
INSERT INTO purchases VALUES
  ('Ravi', 'Laptop'), ('Ravi', 'Mouse'), ('Ravi', 'Keyboard'),
  ('Sita', 'Laptop'), ('Sita', 'Mouse'),
  ('Arjun', 'Laptop'), ('Arjun', 'Mouse'), ('Arjun', 'Keyboard'), ('Arjun', 'Laptop');

CREATE TABLE catalog (product VARCHAR(20) PRIMARY KEY);
INSERT INTO catalog VALUES ('Laptop'), ('Mouse'), ('Keyboard');

SELECT customer
FROM purchases
GROUP BY customer
HAVING COUNT(DISTINCT product) = (SELECT COUNT(*) FROM catalog);
```

`COUNT(DISTINCT product)` — Arjun Laptop rendu sarlu konnadu, DISTINCT lekapothe count tappu!


### 8. Problem 7: Users with Orders in Consecutive Months

```sql
WITH user_months AS (
  SELECT DISTINCT
    user_id,
    YEAR(order_date) * 12 + MONTH(order_date) AS month_index
  FROM app_orders
  WHERE status = 'Delivered'
)
SELECT DISTINCT a.user_id
FROM user_months AS a
JOIN user_months AS b
  ON b.user_id = a.user_id
 AND b.month_index = a.month_index + 1
ORDER BY a.user_id;
```

> **Trick:** `YEAR * 12 + MONTH` — months ni continuous number ga maarchadam. December → January (year change) kuda correct ga handle avuthundi!


### 9. Problem 8: Pivot — Subject wise marks columns

```sql
CREATE TABLE exam_marks (student VARCHAR(20), subject VARCHAR(20), marks INT);
INSERT INTO exam_marks VALUES
  ('Ravi', 'Maths', 88), ('Ravi', 'Physics', 79), ('Ravi', 'Chemistry', 90),
  ('Sita', 'Maths', 72), ('Sita', 'Physics', 81),
  ('Arjun', 'Maths', 95), ('Arjun', 'Physics', 90), ('Arjun', 'Chemistry', 89);

SELECT
  student,
  MAX(CASE WHEN subject = 'Maths'     THEN marks END) AS maths,
  MAX(CASE WHEN subject = 'Physics'   THEN marks END) AS physics,
  MAX(CASE WHEN subject = 'Chemistry' THEN marks END) AS chemistry,
  SUM(marks) AS total
FROM exam_marks
GROUP BY student
ORDER BY total DESC;
```

Sita ki Chemistry ledu → NULL (absent). Interview lo cheppandi: "Missing subject ni 0 kaakunda NULL ga unchanu — absent vs zero marks different."


### 10. Problem 9: Cumulative Salary — Last 3 Months (Frame)

```sql
CREATE TABLE emp_salary (emp_id INT, month INT, salary INT);
INSERT INTO emp_salary VALUES
  (1, 1, 20), (1, 2, 30), (1, 3, 40), (1, 4, 60),
  (2, 1, 20), (2, 2, 30),
  (3, 2, 40), (3, 3, 60), (3, 4, 70);

SELECT
  emp_id,
  month,
  salary,
  SUM(salary) OVER (PARTITION BY emp_id ORDER BY month
                    ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS rolling_3_month
FROM emp_salary
ORDER BY emp_id, month;
```


### 11. Problem 10: Friend Requests Acceptance Rate & "Mutual" Pairs

```sql
CREATE TABLE friendships (user1 INT, user2 INT);
INSERT INTO friendships VALUES (1, 2), (2, 1), (1, 3), (3, 4), (4, 3), (2, 5);

-- Mutual (both directions) pairs — okkasari matrame chupinchu
SELECT a.user1, a.user2
FROM friendships AS a
JOIN friendships AS b ON b.user1 = a.user2 AND b.user2 = a.user1
WHERE a.user1 < a.user2;
```


### 12. Interview Cheat Sheet

| Question type | Go-to technique |
|---|---|
| Nth highest | DENSE_RANK / subquery with MAX |
| Top N per group | ROW_NUMBER / DENSE_RANK + CTE filter |
| Duplicates | GROUP BY HAVING COUNT > 1; ROW_NUMBER for delete |
| Consecutive / streaks | LAG / date − ROW_NUMBER |
| Previous period compare | LAG (rows) or self-join on date (calendar) |
| Running / rolling | SUM OVER with ROWS frame |
| Not exists / never | NOT EXISTS / LEFT JOIN IS NULL |
| "All" (relational division) | GROUP BY HAVING COUNT(DISTINCT) = total |
| Pivot | MAX/SUM(CASE WHEN) GROUP BY |
| Hierarchy | Recursive CTE |
| Median / percentile | ROW_NUMBER + COUNT / PERCENT_RANK |


### 13. Capstone Project — "Engineerudu Mart" Analytics Report

Meeru **Engineerudu Mart** lo Data Analyst. CEO quarterly review kosam report adigaru. `app_users`, `app_orders`, `funnel_events`, `logins` tables vadi ee questions ki SQL rayandi. Prathi answer ki **chinna insight** (1–2 lines Telugu lo) kuda rayandi.

**Tasks:**

1. **Executive KPIs:** Total users, buyers, delivered revenue, AOV, repeat rate %
2. **Monthly trend:** Month wise revenue, MoM growth %, 3-month moving average
3. **City performance:** City wise revenue, buyers, revenue per buyer — rank cities
4. **Top customers:** Top 3 customers by revenue, mariyu vaalla share of total revenue %
5. **Cohort retention:** Signup month wise m0–m3 retention
6. **Funnel:** Step-wise conversion & biggest drop-off step
7. **Churn risk:** Last order 45+ days mundu (analysis date 2025-06-30) unna users, vaalla lifetime spend
8. **Engagement:** Longest login streak per user (logins table)

**Model solution — Task 1, 2, 3 (migathavi meeru try cheyandi!):**

```sql
-- Task 1: Executive KPIs
WITH delivered AS (
  SELECT * FROM app_orders WHERE status = 'Delivered'
),
per_user AS (
  SELECT user_id, COUNT(*) AS orders, SUM(amount) AS spend
  FROM delivered GROUP BY user_id
)
SELECT
  (SELECT COUNT(*) FROM app_users)                           AS total_users,
  COUNT(*)                                                   AS buyers,
  SUM(spend)                                                 AS revenue,
  ROUND(SUM(spend) * 1.0 / SUM(orders))                      AS aov,
  ROUND(100.0 * SUM(CASE WHEN orders > 1 THEN 1 ELSE 0 END) / COUNT(*), 1) AS repeat_rate_pct
FROM per_user;
```

```sql
-- Task 2: Monthly trend with growth & moving average
WITH monthly AS (
  SELECT DATE_FORMAT(order_date, '%Y-%m') AS month, SUM(amount) AS revenue
  FROM app_orders
  WHERE status = 'Delivered'
  GROUP BY DATE_FORMAT(order_date, '%Y-%m')
)
SELECT
  month,
  revenue,
  ROUND(100.0 * (revenue - LAG(revenue) OVER w) / LAG(revenue) OVER w, 1) AS mom_growth_pct,
  ROUND(AVG(revenue) OVER (ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)) AS moving_avg_3m
FROM monthly
WINDOW w AS (ORDER BY month)
ORDER BY month;
```

```sql
-- Task 3: City performance with ranking
SELECT
  u.city,
  COUNT(DISTINCT o.user_id)                         AS buyers,
  SUM(o.amount)                                     AS revenue,
  ROUND(SUM(o.amount) * 1.0 / COUNT(DISTINCT o.user_id)) AS revenue_per_buyer,
  RANK() OVER (ORDER BY SUM(o.amount) DESC)         AS city_rank
FROM app_orders AS o
JOIN app_users  AS u ON u.user_id = o.user_id
WHERE o.status = 'Delivered'
GROUP BY u.city
ORDER BY city_rank;
```

> **Tip:** Task 3 lo `RANK() OVER (ORDER BY SUM(o.amount) DESC)` — window function **GROUP BY result meeda** run avuthundi (execution order Day 1 gurthundi kada!). Aggregate ni window lo vadochu.

**Submission checklist:**
- Prathi query **CTEs tho readable** ga, comments tho
- Edge cases handle (NULL, divide by zero, ties)
- Prathi result kindha **insight** — numbers matrame kaadu, "**so what?**"
- Bonus: oka slow query ni EXPLAIN tho analyse chesi improve chesina note


### 14. Next Steps — Meeru ekkadiki vellali?

- **Practice platforms:** LeetCode SQL 50, HackerRank SQL, StrataScratch, DataLemur
- **Real database:** MySQL 8 / PostgreSQL install chesi, ee course queries anni akkada kuda run cheyandi
- **Big data SQL:** BigQuery / Snowflake free tiers — same SQL, billions of rows
- **Next skills:** Python (pandas) + SQL, dbt (SQL-based data transformation), Power BI / Tableau dashboards
- **Portfolio:** Capstone project ni GitHub lo `README` tho upload cheyandi — interviews lo chupinchandi!


### Day 20 Homework (Final!)

1. Capstone Tasks 4–8 complete cheyandi.
2. LeetCode lo **10 SQL problems** solve cheyandi (Medium level).
3. Ee course lo mee favourite 5 techniques ni oka page "cheat sheet" ga rayandi.
4. Mee friend ki window functions ni 5 minutes lo explain cheyandi — teach chesthe concept pakka vasthundi!


### Common Mistakes (Interview lo)

| Mistake | Better |
|---|---|
| Clarify cheyakunda direct ga rayadam | Ties? NULLs? duplicates? — mundu adagandi |
| Okka pedda nested query | CTE steps — interviewer ki explain easy |
| Ties ignore (ROW_NUMBER for "highest") | DENSE_RANK / RANK |
| Empty result vs NULL requirement miss | Outer MAX() / LEFT JOIN |
| "Previous day" ki LAG (gaps unna data) | Date self-join |


### Capstone Solutions (Tasks 4–8)

```sql
-- Task 4: Top 3 customers & share of revenue
WITH rev AS (
  SELECT u.name, SUM(o.amount) AS revenue
  FROM app_orders AS o JOIN app_users AS u ON u.user_id = o.user_id
  WHERE o.status = 'Delivered'
  GROUP BY u.name
)
SELECT name, revenue,
       ROUND(100.0 * revenue / SUM(revenue) OVER (), 1) AS share_pct
FROM rev
ORDER BY revenue DESC
LIMIT 3;
```

```sql
-- Task 5: Cohort retention m0-m3
WITH c AS (
  SELECT u.user_id, DATE_FORMAT(u.signup_date, '%Y-%m') AS cohort,
         (YEAR(o.order_date) - YEAR(u.signup_date)) * 12 + MONTH(o.order_date) - MONTH(u.signup_date) AS m
  FROM app_users AS u JOIN app_orders AS o ON o.user_id = u.user_id
  WHERE o.status = 'Delivered'
)
SELECT cohort,
  COUNT(DISTINCT CASE WHEN m = 0 THEN user_id END) AS m0,
  COUNT(DISTINCT CASE WHEN m = 1 THEN user_id END) AS m1,
  COUNT(DISTINCT CASE WHEN m = 2 THEN user_id END) AS m2,
  COUNT(DISTINCT CASE WHEN m = 3 THEN user_id END) AS m3
FROM c
GROUP BY cohort
ORDER BY cohort;
```

```sql
-- Task 6: Funnel with biggest drop
WITH steps AS (
  SELECT 1 AS n, 'visit' AS step UNION ALL SELECT 2, 'signup'
  UNION ALL SELECT 3, 'add_to_cart' UNION ALL SELECT 4, 'purchase'
),
counts AS (
  SELECT s.n, s.step, COUNT(DISTINCT f.user_id) AS users
  FROM steps AS s LEFT JOIN funnel_events AS f ON f.event = s.step
  GROUP BY s.n, s.step
)
SELECT n, step, users,
       ROUND(100.0 * users / LAG(users) OVER (ORDER BY n), 1) AS conversion_pct,
       LAG(users) OVER (ORDER BY n) - users AS users_lost
FROM counts
ORDER BY n;
```

```sql
-- Task 7: Churn risk (last order 45+ days before 2025-06-30)
SELECT
  u.name,
  MAX(o.order_date)                        AS last_order,
  DATEDIFF('2025-06-30', MAX(o.order_date)) AS days_inactive,
  SUM(o.amount)                            AS lifetime_spend
FROM app_users AS u
JOIN app_orders AS o ON o.user_id = u.user_id AND o.status = 'Delivered'
GROUP BY u.name
HAVING DATEDIFF('2025-06-30', MAX(o.order_date)) >= 45
ORDER BY lifetime_spend DESC;
```

```sql
-- Task 8: Longest login streak per user
WITH n AS (
  SELECT user_id, login_date,
         DATE_SUB(login_date, INTERVAL ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) DAY) AS grp
  FROM logins
),
s AS (
  SELECT user_id, COUNT(*) AS streak FROM n GROUP BY user_id, grp
)
SELECT user_id, MAX(streak) AS longest_streak
FROM s
GROUP BY user_id
ORDER BY longest_streak DESC;
```

**Sample insights (Telugu lo rayandi):**
- Task 4: Top 3 customers revenue lo ~60% — konni customers meeda dependency ekkuva, loyalty program avasaram.
- Task 6: Biggest drop cart → purchase — checkout experience improve cheyali (payment options, coupons).
- Task 7: Churn risk users ki "We miss you" coupon campaign.


### Summary

| Phase | Meeru nerchukunnavi |
|---|---|
| Phase 1 | Execution order, NULL logic, JOIN patterns, subqueries, CTEs |
| Phase 2 | Window functions, frames, LAG/LEAD, gaps & islands, business analytics |
| Phase 3 | Recursive CTEs, normalization, star schema & SCD, data cleaning |
| Phase 4 | Indexes & EXPLAIN, optimization, transactions & locking, production SQL, interviews |

> **Congratulations!** 🎉 Meeru Advanced SQL course complete chesaru! Ippudu meeru industry-ready SQL developer. Practice continue cheyandi, projects build cheyandi, mee knowledge ni inkokariki share cheyandi. **All the best — Engineerudu team!**

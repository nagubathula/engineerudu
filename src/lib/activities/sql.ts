import type { CourseActivities } from "./types";

export const sql: CourseActivities = {
  quiz: {
    "1": [
      { q: "Table lo okka student full details ni em antaru?", options: ["Row (record)", "Column (field)", "Database", "Primary key"], why: "Row = okka record. Column = okka rakam detail, example `name`." },
      { q: "Rendu tables ni link cheyadaniki em vadatham?", options: ["Keys (common column)", "Same table peru", "Same row count", "Password"], why: "`student_id` laanti common column rendu tables ni kaluputhundi." },
      { q: "SQL deniki?", options: ["Database tho matladadaniki", "Website design ki", "Photos edit ki", "Laptop speed ki"], why: "Data adagadaniki, add, update, delete cheyadaniki SQL." },
    ],
    "2": [
      { q: "Money store cheyadaniki best type edi?", options: ["DECIMAL(10,2)", "FLOAT", "VARCHAR(10)", "BOOLEAN"], why: "`DECIMAL` exact. `FLOAT` lo chinna rounding errors vasthayi." },
      { q: "`DROP TABLE students;` em chesthundi?", options: ["Table and data motham pothayi", "Rows matrame pothayi", "Okka column pothundi", "Table hide avuthundi"], why: "Structure kuda pothundi. Jagratha!" },
      { q: "Table create chese command type cheyandi (rendu words).", accept: ["create table"], why: "`CREATE TABLE peru ( columns );`" },
    ],
    "3": [
      { q: "Unna table ki kotha column add cheyadaniki?", options: ["ALTER TABLE ... ADD COLUMN", "INSERT INTO", "UPDATE TABLE", "CREATE COLUMN"], why: "Structure marchadaniki `ALTER TABLE`." },
      { q: "Same email rendu sarlu raakunda eh constraint?", options: ["UNIQUE", "NOT NULL", "CHECK", "DEFAULT"], why: "`UNIQUE` repeat ni aaputhundi." },
      { q: "`TRUNCATE TABLE` tarvatha em migulthundi?", options: ["Khali table (columns untayi)", "Em migaladu", "Sagam rows", "First row"], why: "Data pothundi, structure untundi. Structure kuda povali ante `DROP`." },
    ],
    "4": [
      { q: "Primary key lo NULL undocha?", options: ["Undakudadu", "Undochu", "Okkati undochu", "Text ayithe undochu"], why: "Primary key = unique + NOT NULL." },
      { q: "Foreign key em chesthundi?", options: ["Vere table lo unna value matrame allow chesthundi", "Table ni fast chesthundi", "Password pedthundi", "Rows sort chesthundi"], why: "Leni student ki enrollment raakunda aaputhundi." },
      { q: "Okka table ki primary keys enni undochu?", options: ["Okkati (rendu columns kalipi kuda okkate key)", "Enni ayina", "Rendu", "Column ki okkati"], why: "Columns kalipina key ni composite key antaru, ayina adi okka key ye." },
    ],
    "5": [
      { q: "`UPDATE students SET marks = 0;` em chesthundi?", options: ["Andari marks 0 chesthundi", "First student ki matrame", "Error isthundi", "Em cheyadu"], why: "`WHERE` ledu! Anni rows maaruthayi." },
      { q: "Okka row teeseyadaniki correct query?", options: ["DELETE FROM students WHERE student_id = 5;", "DROP FROM students WHERE student_id = 5;", "DELETE student_id = 5;", "REMOVE FROM students 5;"], why: "`DELETE FROM table WHERE condition`." },
      { q: "Kotha row add chese command (rendu words) type cheyandi.", accept: ["insert into"], why: "`INSERT INTO table (columns) VALUES (...);`" },
    ],
    "6": [
      { q: "Email leni students kosam correct condition?", options: ["email IS NULL", "email = NULL", "email = ''  NULL", "email NOT NULL"], why: "NULL ni `=` tho compare cheyaleru. `IS NULL` vadali." },
      { q: "`name LIKE 'S%'` evarini isthundi?", options: ["S tho start ayye perlu", "S tho end ayye perlu", "S unna anni perlu", "S okkate unna peru"], why: "`%` ante tarvatha emaina undochu." },
      { q: "`marks BETWEEN 60 AND 80` lo 80 vasthunda?", options: ["Vasthundi", "Raadu", "Okkosari", "Error"], why: "`BETWEEN` lo rendu chivarlu include." },
    ],
    "7": [
      { q: "Pedda nunchi chinna ki sort cheyadaniki?", options: ["ORDER BY marks DESC", "ORDER BY marks ASC", "SORT marks DOWN", "GROUP BY marks DESC"], why: "`DESC` = descending. Em ivvakapothe `ASC`." },
      { q: "Top 3 rows kosam chivarlo em rayali? Type cheyandi.", accept: ["limit 3"], why: "`ORDER BY ... DESC LIMIT 3`." },
      { q: "`SELECT DISTINCT city` em isthundi?", options: ["Repeat lekunda cities", "Anni cities, repeats tho", "Cities count", "First city"], why: "`DISTINCT` duplicates teesesthundi." },
    ],
    "8": [
      { q: "10 rows lo 3 emails NULL. `COUNT(email)` enta?", options: ["7", "10", "3", "NULL"], why: "`COUNT(column)` NULLs ni lekkinchadu. `COUNT(*)` ayithe 10." },
      { q: "`AVG(marks)` NULL marks ni em chesthundi?", options: ["Vadilesthundi", "0 ga teesukuntundi", "Error isthundi", "100 ga teesukuntundi"], why: "NULL unna rows average lo raavu." },
      { q: "Highest salary kosam eh function?", options: ["MAX", "TOP", "HIGH", "SUM"], why: "`MAX(salary)`. Thakkuva ki `MIN`." },
    ],
    "9": [
      { q: "Group chesaka groups ni filter cheyadaniki?", options: ["HAVING", "WHERE", "LIMIT", "ORDER BY"], why: "`WHERE` rows ki, `HAVING` groups ki." },
      { q: "`GROUP BY department` tho 4 departments unte result lo enni rows?", options: ["4", "1", "Anni employees", "0"], why: "Prathi group ki okka row." },
      { q: "Correct order edi?", options: ["WHERE, GROUP BY, HAVING, ORDER BY", "GROUP BY, WHERE, HAVING, ORDER BY", "WHERE, HAVING, GROUP BY, ORDER BY", "ORDER BY, WHERE, GROUP BY, HAVING"], why: "Mundu rows filter, tarvatha group, group filter, chivarlo sort." },
    ],
    "10": [
      { q: "Order cheyani customers kuda kavali. Eh JOIN?", options: ["customers LEFT JOIN orders", "customers INNER JOIN orders", "customers CROSS JOIN orders", "JOIN avasaram ledu"], why: "`LEFT JOIN` left table lo andarini unchuthundi." },
      { q: "INNER JOIN lo match leni rows em avuthayi?", options: ["Result lo raavu", "NULL tho vasthayi", "Error isthayi", "Rendu sarlu vasthayi"], why: "Rendu tables lo match unte ne row vasthundi." },
      { q: "`ON o.customer_id = c.customer_id` em chepthundi?", options: ["Rendu tables ela kalapalo", "Ela sort cheyalo", "Enni rows kavalo", "Table peru"], why: "`ON` marchipothe tappu pairs vasthayi." },
    ],
    "11": [
      { q: "`A RIGHT JOIN B` ki samanam edi?", options: ["B LEFT JOIN A", "A LEFT JOIN B", "A INNER JOIN B", "A CROSS JOIN B"], why: "Tables order marchithe RIGHT JOIN, LEFT JOIN avuthundi." },
      { q: "FULL OUTER JOIN em isthundi?", options: ["Rendu tables lo anni rows, match unna lekapoyina", "Match unnavi matrame", "Left table matrame", "Match lenivi matrame"], why: "Match lekapothe aa vaipu NULL." },
      { q: "MySQL lo FULL OUTER JOIN ela chestham?", options: ["LEFT JOIN UNION RIGHT JOIN", "FULL JOIN keyword", "INNER JOIN rendu sarlu", "Cheyalemu"], why: "MySQL lo `FULL OUTER JOIN` keyword ledu." },
    ],
    "12": [
      { q: "Employee and manager okate table lo unnaru. Eh JOIN?", options: ["Self join", "Cross join", "Full join", "JOIN avvadu"], why: "Okate table ki rendu alias perlu: `e` and `m`." },
      { q: "4 colors × 3 sizes CROSS JOIN lo enni rows?", options: ["12", "7", "4", "3"], why: "Prathi color ki prathi size: 4 × 3." },
      { q: "Self join lo alias enduku kavali?", options: ["Okate table ni rendu ga gurthinchadaniki", "Speed kosam", "Sort kosam", "Avasaram ledu"], why: "Alias lekapothe eh `name` o database ki teliyadu." },
    ],
    "13": [
      { q: "`UPPER('ravi')` enti?", options: ["RAVI", "Ravi", "ravi", "4"], why: "Anni capital letters." },
      { q: "`ROUND(45.678, 1)` enta?", options: ["45.7", "45.6", "46", "45.68"], why: "Okka decimal ki round." },
      { q: "First name, last name kalapadaniki eh function?", options: ["CONCAT", "SUM", "LENGTH", "TRIM"], why: "`CONCAT(first_name, ' ', last_name)`." },
    ],
    "14": [
      { q: "SQL lo if-else laaga pani chesedi?", options: ["CASE WHEN", "IF THEN LOOP", "SWITCH", "WHERE"], why: "`CASE WHEN ... THEN ... ELSE ... END`." },
      { q: "`COALESCE(email, 'No email')` em isthundi?", options: ["Email unte email, NULL ayithe 'No email'", "Eppudu 'No email'", "Emails count", "Error"], why: "First NULL kaani value isthundi." },
      { q: "CASE chivarlo tappakunda rayalsina word type cheyandi.", accept: ["end"], why: "`END` marchipothe syntax error." },
    ],
    "15": [
      { q: "Average kanna ekkuva salary unna vaallu: correct condition?", options: ["salary > (SELECT AVG(salary) FROM employees)", "salary > AVG(salary)", "salary > AVERAGE", "AVG(salary) < salary"], why: "`WHERE` lo aggregate direct ga vadaleru. Subquery kavali." },
      { q: "Subquery chala rows isthe eh operator?", options: ["IN", "=", ">", "+"], why: "`=` okka value tho matrame pani chesthundi." },
      { q: "Correlated kaani subquery eppudu run avuthundi?", options: ["Mundu, tarvatha outer query", "Outer query tarvatha", "Run avvadu", "Prathi column ki"], why: "Lopali answer teesukuni bayati query pani chesthundi." },
    ],
    "16": [
      { q: "Correlated subquery ante?", options: ["Outer query row ni vaduthundi", "Rendu tables unnadi", "Eppudu fast ga undedi", "ORDER BY unnadi"], why: "Anduke logic lo prathi outer row ki malli check avuthundi." },
      { q: "`EXISTS` em check chesthundi?", options: ["Kanisam okka row vasthunda", "Rows count", "Column peru", "Table size"], why: "Okka row dorikithe chalu, True." },
      { q: "`NOT IN` list lo NULL unte?", options: ["Result em raakapovachu", "Fast avuthundi", "NULL skip avuthundi", "Error isthundi"], why: "NULL compare unknown. Safe ga `NOT EXISTS` vadandi." },
    ],
    "17": [
      { q: "Normal view em store chesthundi?", options: ["Query matrame", "Data copy", "Index", "Password"], why: "View open chesina prathi sari query run avuthundi." },
      { q: "Salary andariki kanipinchakunda view ela help chesthundi?", options: ["Salary column lekunda view ichi, table access ivvakapovadam", "Salary ni delete chesi", "Salary ni 0 chesi", "Help cheyadu"], why: "View lo manam choose chesina columns matrame." },
      { q: "View create chese command (rendu words) type cheyandi.", accept: ["create view"], why: "`CREATE VIEW peru AS SELECT ...`" },
    ],
    "18": [
      { q: "CTE eh keyword tho start avuthundi? Type cheyandi.", accept: ["with"], why: "`WITH peru AS ( SELECT ... ) SELECT ...`" },
      { q: "CTE enta sepu untundi?", options: ["Aa okka query varaku", "Eppatiki", "Oka roju", "Database restart varaku"], why: "Malli malli kavali ante view cheyandi." },
      { q: "Rendu CTEs madhya em pettali?", options: ["Comma", "Semicolon", "Inko WITH", "UNION"], why: "`WITH a AS (...), b AS (...) SELECT ...`" },
    ],
    "19": [
      { q: "Marks 90, 90, 80. `RANK()` em isthundi?", options: ["1, 1, 3", "1, 1, 2", "1, 2, 3", "1, 2, 2"], why: "`RANK` tie tarvatha number skip chesthundi. `DENSE_RANK` ayithe 1, 1, 2." },
      { q: "`PARTITION BY department` em chesthundi?", options: ["Prathi department ki number malli 1 nunchi", "Departments delete", "Rows ni okka row chesthundi", "Table ni split chesthundi"], why: "GROUP BY laaga rows kalapadu, rows anni untayi." },
      { q: "`ROW_NUMBER()` result ni direct ga `WHERE` lo vadocha?", options: ["Vadalemu, subquery / CTE kavali", "Vadochu", "MySQL lo matrame vadochu", "Number ayithe vadochu"], why: "`WHERE` window functions kanna mundu run avuthundi." },
    ],
    "20": [
      { q: "Mundu row value kosam eh function?", options: ["LAG", "LEAD", "RANK", "SUM"], why: "`LAG` venakki, `LEAD` mundhuki." },
      { q: "First row lo `LAG(amount)` em isthundi?", options: ["NULL", "0", "Same amount", "Error"], why: "Daani mundu row ledu. Default kavali ante `LAG(amount, 1, 0)`." },
      { q: "Month growth lekkinchadaniki `OVER` lo em undali?", options: ["ORDER BY month", "LIMIT month", "HAVING month", "WHERE month"], why: "Order lekapothe \"mundu row\" ki artham ledu." },
    ],
    "21": [
      { q: "Pivot ante?", options: ["Rows ni columns cheyadam", "Columns ni rows cheyadam", "Rows delete cheyadam", "Tables join cheyadam"], why: "Ulta cheyadam unpivot." },
      { q: "Pivot ki common pattern?", options: ["SUM(CASE WHEN ... THEN ... END)", "DELETE + INSERT", "ORDER BY CASE", "LIMIT + OFFSET"], why: "Prathi kotha column ki oka CASE." },
      { q: "Unpivot ki common ga vadedi?", options: ["UNION ALL", "INNER JOIN", "HAVING", "DROP"], why: "Prathi column ki oka SELECT, anni `UNION ALL` tho." },
    ],
    "22": [
      { q: "Index deniki?", options: ["Rows fast ga vethakadaniki", "Data delete ki", "Password ki", "Backup ki"], why: "Book chivara index laaga: page direct ga dorukuthundi." },
      { q: "Prathi column ki index pedithe?", options: ["INSERT / UPDATE slow avuthayi", "Anni fast avuthayi", "Em maaradu", "Table pothundi"], why: "Data maarina prathi sari anni indexes update avvali." },
      { q: "Index petti chudalsina first column edi?", options: ["WHERE / JOIN lo ekkuva vadedi", "Evaru vethakanidi", "Pedda text column", "Andariki same value unnadi"], why: "Vethike column ki matrame use." },
    ],
    "23": [
      { q: "Transaction changes ni permanent cheyadaniki command type cheyandi.", accept: ["commit"], why: "Cancel cheyali ante `ROLLBACK`." },
      { q: "Money transfer lo okkati fail ayithe rendu cancel avvali. Idi eh property?", options: ["Atomicity", "Durability", "Isolation", "Consistency"], why: "Antha jaragali, leda em jaragakudadu." },
      { q: "`ROLLBACK` eppudu pani cheyadu?", options: ["`COMMIT` chesina tarvatha", "`COMMIT` mundu", "UPDATE tarvatha", "Transaction madhyalo"], why: "Commit ayithe permanent." },
    ],
    "24": [
      { q: "Commit avvani data chadavadam ni em antaru?", options: ["Dirty read", "Clean read", "Deadlock", "Index scan"], why: "Aa transaction rollback ayithe manam chadivindi tappu." },
      { q: "Anni kanna strict isolation level?", options: ["SERIALIZABLE", "READ COMMITTED", "READ UNCOMMITTED", "REPEATABLE READ"], why: "Safe, kani wait ekkuva." },
      { q: "MySQL InnoDB default level?", options: ["REPEATABLE READ", "READ UNCOMMITTED", "SERIALIZABLE", "READ COMMITTED"], why: "Chala vere databases lo default READ COMMITTED." },
    ],
    "25": [
      { q: "Permission ivvadaniki command (okka word) type cheyandi.", accept: ["grant"], why: "Teesukovadaniki `REVOKE`." },
      { q: "SQL injection nunchi main protection?", options: ["Prepared statements / parameters", "Pedda table perlu", "Index", "LIMIT 1"], why: "User text ni SQL laaga kaakunda value laaga pampisthundi." },
      { q: "Report chuse user ki eh permission ivvali?", options: ["SELECT matrame", "ALL PRIVILEGES", "DROP", "DELETE"], why: "Pani ki kavalasinantha ye: least privilege." },
    ],
    "26": [
      { q: "Stored procedure ni run cheyadaniki keyword? Type cheyandi.", accept: ["call"], why: "`CALL procedure_name(...);`" },
      { q: "Function and procedure main difference?", options: ["Function value return chesthundi, SELECT lo vadochu", "Procedure ki peru undadu", "Function ki parameters undavu", "Difference ledu"], why: "Procedure ni `CALL` tho run chestham." },
      { q: "`DELIMITER //` enduku?", options: ["Lopali `;` daggara MySQL aagakunda", "Speed kosam", "Comment kosam", "Security kosam"], why: "Procedure lopala chala `;` untayi." },
    ],
    "27": [
      { q: "Query ela run avuthundo chudadaniki mundu em rayali? Type cheyandi.", accept: ["explain"], why: "`EXPLAIN SELECT ...` plan chupisthundi." },
      { q: "Index vadukune condition edi?", options: ["order_date >= '2025-01-01' AND order_date < '2026-01-01'", "YEAR(order_date) = 2025", "order_date + 1 = '2025-01-01'", "LOWER(order_date) = '2025'"], why: "Column meeda function pedithe normal index vadalemu." },
      { q: "`SELECT *` badulu em better?", options: ["Kavalasina columns matrame", "`SELECT ALL`", "`SELECT 1`", "Rendu queries"], why: "Thakkuva data chadavali, thakkuva pampali." },
    ],
    "28": [
      { q: "JOIN slow ga undi. Mundu em chudali?", options: ["JOIN column ki index unda", "Table peru", "Font size", "Column order"], why: "Index lekapothe prathi row ki table motham vethakali." },
      { q: "`OFFSET 100000` enduku slow?", options: ["Aa 100000 rows chadivi vadileyali", "Number pedda kabatti", "Sort avvadu", "Slow kaadu"], why: "Keyset pagination (`WHERE id > last_id`) better." },
      { q: "\"Kanisam okka order unda?\" ki better edi?", options: ["EXISTS", "COUNT(*) > 0 with all rows", "SUM", "ORDER BY"], why: "Okka row dorakagane aaguthundi." },
    ],
    "29": [
      { q: "Recursive CTE lo rendu parts?", options: ["Anchor and recursive", "Start and LIMIT", "SELECT and DELETE", "Left and right"], why: "Anchor = first rows. Recursive part malli malli run avuthundi." },
      { q: "Recursion aagadaniki em kavali?", options: ["Stop ayye condition", "Index", "COMMIT", "View"], why: "Example `WHERE n < 10`. Lekapothe limit varaku tiruguthundi." },
      { q: "Employee, manager chain (levels enno teliyadu) ki best?", options: ["Recursive CTE", "Okka self join", "GROUP BY", "DISTINCT"], why: "Okka self join okka level matrame isthundi." },
    ],
    "30": [
      { q: "Prathi customer total, order leni vaallu kuda 0 tho kavali. Eh pair?", options: ["LEFT JOIN + COALESCE", "INNER JOIN + MAX", "CROSS JOIN + MIN", "SELF JOIN + LIMIT"], why: "LEFT JOIN andarini unchuthundi, COALESCE NULL ni 0 chesthundi." },
      { q: "Order place chesinappudu stock thaggali, order add avvali. Rendu kalipi em kavali?", options: ["Transaction", "View", "Index", "DISTINCT"], why: "Okkati fail ayithe rendu cancel avvali." },
      { q: "Month over month growth ki?", options: ["LAG", "RANK", "TRIM", "EXISTS"], why: "Ee month nunchi mundu month teeyadaniki `LAG`." },
    ],
  },
};

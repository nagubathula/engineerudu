import type { CourseActivities } from "./types";

export const advancedSql: CourseActivities = {
  quiz: {
    "1": [
      { q: "Database mundu edi process chesthundi?", options: ["FROM", "SELECT", "ORDER BY", "LIMIT"], why: "Mundu data ekkada nunchi, tarvatha filter, group, select, sort." },
      { q: "SELECT lo ichina alias ni `WHERE` lo enduku vadalemu?", options: ["WHERE, SELECT kanna mundu run avuthundi", "Alias chinnadi kabatti", "MySQL bug", "Vadochu"], why: "`WHERE` time ki alias inka puttaledu." },
      { q: "`NULL = NULL` result enti?", options: ["NULL (unknown)", "TRUE", "FALSE", "Error"], why: "Anduke `IS NULL` vadatham." },
    ],
    "2": [
      { q: "`NULLIF(x, 0)` enduku vadatham?", options: ["Divide by zero raakunda", "NULL ni 0 cheyadaniki", "Rounding ki", "Sort ki"], why: "x 0 ayithe NULL isthundi, divide error raadu." },
      { q: "`COUNT(CASE WHEN status = 'Paid' THEN 1 ELSE 0 END)` lo tappu enti?", options: ["ELSE 0 kuda count avuthundi", "CASE lo COUNT raadu", "1 badulu 'Paid' undali", "Tappu ledu"], why: "`COUNT` NULL kaani anni lekkisthundi. ELSE teeseyandi or SUM vadandi." },
      { q: "`NOT IN (subquery)` lo NULL vasthe?", options: ["0 rows vasthayi", "Anni rows vasthayi", "Error", "NULL skip"], why: "Silent bug. `NOT EXISTS` safe." },
    ],
    "3": [
      { q: "Join tarvatha SUM double ayyindi. Reason?", options: ["Fan-out: okka row ki chala matches", "SUM bug", "Index ledu", "NULLs"], why: "Mundu aggregate chesi, tarvatha join cheyandi." },
      { q: "Anti join em isthundi?", options: ["Match lenivi", "Match unnavi", "Anni pairs", "Duplicates"], why: "`NOT EXISTS`, leda `LEFT JOIN ... IS NULL`." },
      { q: "LEFT JOIN lo right table condition ni `WHERE` lo pedithe?", options: ["INNER JOIN laaga maaripothundi", "Em maaradu", "Fast avuthundi", "Error"], why: "NULL rows filter ayipothayi. Condition ni `ON` lo pettandi." },
    ],
    "4": [
      { q: "UNION and UNION ALL difference?", options: ["UNION duplicates teesesthundi", "UNION ALL duplicates teesesthundi", "UNION sort cheyadu, ALL chesthundi", "Same"], why: "Duplicates raavu ani telisthe `UNION ALL` fast." },
      { q: "Scalar subquery enni values ivvali?", options: ["Okka row, okka column", "Okka column, chala rows", "Chala columns", "Enni ayina"], why: "Ekkuva rows vasthe error." },
      { q: "`EXCEPT` em isthundi?", options: ["First query lo undi, second lo lenivi", "Rendintlo common", "Anni kalipi", "Second lo matrame unnavi"], why: "Common kosam `INTERSECT`." },
    ],
    "5": [
      { q: "CTE main benefit?", options: ["Pedda query ni perlu unna steps ga rayochu", "Eppudu fast", "Data store avuthundi", "Index create avuthundi"], why: "CTE valla query fast avvadu, chadavadaniki easy avuthundi." },
      { q: "Okka query lo same CTE ni rendu sarlu vadocha?", options: ["Vadochu", "Vadalemu", "View ayithe ne", "PostgreSQL lo matrame"], why: "Ee month vs last month compare ki useful." },
      { q: "Chala queries lo, okka session lo result reuse cheyali ante?", options: ["Temporary table", "CTE", "Subquery", "LIMIT"], why: "CTE okka query varake." },
    ],
    "6": [
      { q: "GROUP BY and window function difference?", options: ["Window function rows ni kalapadu", "Window function rows kaluputhundi", "GROUP BY rows penchuthundi", "Same"], why: "Prathi row alage undi, pakkana lekka vasthundi." },
      { q: "Prathi department lo sarigga 1 row kavali, tie ayina. Edi?", options: ["ROW_NUMBER", "RANK", "DENSE_RANK", "NTILE"], why: "RANK tie lo rendu rows ki 1 isthundi." },
      { q: "`NTILE(4)` em chesthundi?", options: ["Rows ni 4 groups ga panchuthundi", "4th row isthundi", "Top 4 isthundi", "4 tho divide"], why: "Quartiles ki vadatharu." },
    ],
    "7": [
      { q: "Last 3 rows moving average ki frame?", options: ["ROWS BETWEEN 2 PRECEDING AND CURRENT ROW", "ROWS BETWEEN 3 PRECEDING AND CURRENT ROW", "ROWS BETWEEN 3 FOLLOWING AND CURRENT ROW", "LIMIT 3"], why: "2 mundu + current = 3 rows." },
      { q: "`LAST_VALUE` expected answer ivvakapovadaniki reason?", options: ["Default frame current row daggara aaguthundi", "Bug", "ORDER BY undi", "NULLs"], why: "`UNBOUNDED FOLLOWING` varaku frame ivvandi." },
      { q: "Same date rows unte running total lo ROWS vs RANGE?", options: ["RANGE same date rows ni okesari kaluputhundi", "ROWS same date rows ni kaluputhundi", "Rendu same", "RANGE error"], why: "Row by row kavali ante `ROWS` ani rayandi." },
    ],
    "8": [
      { q: "User orders madhya gap days kosam?", options: ["LAG + DATEDIFF", "RANK + SUM", "NTILE", "COUNT DISTINCT"], why: "Mundu order date teesukuni difference." },
      { q: "Growth % formula?", options: ["(current - previous) / previous × 100", "current / 100", "(previous - current) / current × 100", "current + previous"], why: "Previous 0 ayyi undochu: `NULLIF` vadandi." },
      { q: "10, 20, 90 lo median enta?", options: ["20", "40", "90", "10"], why: "Madhya value. Average 40, okka pedda number valla." },
    ],
    "9": [
      { q: "Consecutive dates lo `date - row_number` ela untundi?", options: ["Same value", "Roju perugutundi", "NULL", "Random"], why: "Anduke daani meeda GROUP BY chesthe streak vasthundi." },
      { q: "Okka user okka roju rendu sarlu login ayithe streak ki mundu em cheyali?", options: ["DISTINCT dates teesukovali", "Rows delete", "Em avasaram ledu", "ORDER BY teeseyali"], why: "Duplicates unte row_number trick tappu isthundi." },
      { q: "30 min gap tho sessions: kotha session eppudu?", options: ["Mundu click ki 30 min kanna ekkuva gap unte", "Prathi click ki", "Roju okati", "30 clicks ki"], why: "Flag 1 petti, running SUM chesthe session number." },
    ],
    "10": [
      { q: "Funnel lo conversion rate ante?", options: ["Next step ki vellina vaalla %", "Total users", "Average time", "Revenue"], why: "Ekkada drop avutunnaro telusthundi." },
      { q: "Cohort ante?", options: ["Okate time lo join ayina users group", "Top users", "Active users", "Paid users"], why: "Example: January lo signup ayina vaallu." },
      { q: "RFM lo R ante?", options: ["Recency", "Revenue", "Rank", "Retention"], why: "Recency, Frequency, Monetary." },
    ],
    "11": [
      { q: "Recursive CTE lo rendu parts madhya sadharananga em untundi? Type cheyandi.", accept: ["union all", "union"], why: "Anchor `UNION ALL` recursive part." },
      { q: "Recursive part eppudu aaguthundi?", options: ["Kotha rows raanappudu", "10 rows tarvatha", "COMMIT tarvatha", "Eppudu aagadu"], why: "Anduke stop condition important." },
      { q: "Org chart top-down lo anchor evaru?", options: ["Manager leni vyakthi", "Andaru employees", "Kotha employee", "Last level"], why: "`manager_id IS NULL`." },
    ],
    "12": [
      { q: "Graph lo cycle unte protection?", options: ["Path lo already unda check cheyadam", "ORDER BY", "INDEX", "DISTINCT table"], why: "Visited node ki malli vellakunda. Depth limit kuda pettandi." },
      { q: "Leaf node ante?", options: ["Children lenidi", "Parent lenidi", "Root", "Pedda node"], why: "Kindha inka em levu." },
      { q: "`a,b,c` ni okka column lo store cheyadam lo problem?", options: ["Search and join kashtam", "Space ekkuva", "Commas allow kaavu", "Problem ledu"], why: "Separate table better." },
    ],
    "13": [
      { q: "Update anomaly ante?", options: ["Same data chala rows lo, konni matrame update avvadam", "Update slow avvadam", "Update error", "Lock avvadam"], why: "Data okka chota ne undali." },
      { q: "1NF main rule?", options: ["Prathi cell lo okka value", "Primary key number undali", "Tables 3 undali", "NULL undakudadu"], why: "Comma list okka cell lo pettakudadu." },
      { q: "Denormalization eppudu correct?", options: ["Reads chala ekkuva unnapudu, measure chesaka", "Eppudu", "Modati roju nunche", "Eppudu kaadu"], why: "Data repeat avuthundi, update jagrathaga cheyali." },
    ],
    "14": [
      { q: "Star schema lo madhyalo undedi?", options: ["Fact table", "Dimension table", "Log table", "View"], why: "Fact = numbers (sales). Chuttu dimensions (date, product)." },
      { q: "SCD Type 2 em chesthundi?", options: ["Paatha value history unchuthundi", "Paatha value ni replace chesthundi", "Row delete chesthundi", "Column delete chesthundi"], why: "Kotha row, start and end dates tho." },
      { q: "Row unte update, lekapothe insert. Peru enti?", options: ["Upsert", "Rollup", "Truncate", "Pivot"], why: "MySQL lo `INSERT ... ON DUPLICATE KEY UPDATE`." },
    ],
    "15": [
      { q: "Mundu, venaka spaces teeyadaniki eh function? Type cheyandi.", accept: ["trim", "trim()"], why: "`TRIM(name)`." },
      { q: "Empty string `''` and NULL okkatena?", options: ["Kaadu", "Avunu", "Numbers lo matrame", "Dates lo matrame"], why: "`NULLIF(TRIM(x), '')` tho okate laaga cheyochu." },
      { q: "Data delete chese mundu em cheyali?", options: ["SELECT tho aa rows chudali", "Direct DELETE", "Table rename", "Index drop"], why: "Backup or transaction kuda unte better." },
    ],
    "16": [
      { q: "Index `(city, age)` undi. Edi vadukoledu?", options: ["WHERE age = 20", "WHERE city = 'Guntur'", "WHERE city = 'Guntur' AND age = 20", "WHERE city = 'Guntur' ORDER BY age"], why: "Leftmost prefix rule: `city` mundu undali." },
      { q: "Covering index ante?", options: ["Query ki kavalasina columns anni index lone", "Table motham index", "Primary key", "Pedda index"], why: "Table ki vellakkarledu." },
      { q: "InnoDB lo table data eh order lo untundi?", options: ["Primary key (clustered index)", "Insert order", "Random", "Alphabetical"], why: "Secondary index lo primary key untundi." },
    ],
    "17": [
      { q: "Sargable condition edi?", options: ["created_at >= '2025-01-01'", "DATE(created_at) = '2025-01-01'", "amount * 2 > 100", "UPPER(name) = 'RAVI'"], why: "Column okkate okka vaipu unte index vadochu." },
      { q: "N+1 problem ante?", options: ["List ki 1 query, prathi item ki inko query", "N rows + 1 column", "Index lekapovadam", "OFFSET 1"], why: "Okka JOIN or `IN (...)` tho fix." },
      { q: "`LIKE '%raj'` lo normal index enduku use avvadu?", options: ["Start teliyadu", "% allow kaadu", "Chinna word", "Use avuthundi"], why: "Dictionary lo first letter teliyakunda vethakadam laaga." },
    ],
    "18": [
      { q: "Rendu users okesari balance chadivi, rendu write chesaru. Okka update poyindi. Peru?", options: ["Lost update", "Deadlock", "Dirty read", "Fan-out"], why: "`UPDATE ... SET balance = balance - 100` or `SELECT ... FOR UPDATE`." },
      { q: "Deadlock thagginchadaniki?", options: ["Eppudu same order lo rows lock cheyali", "Transactions penchali", "Index teeseyali", "Isolation penchali"], why: "Ayina vasthe retry cheyali." },
      { q: "Idempotency key enduku?", options: ["Same payment rendu sarlu avvakunda", "Speed", "Sort", "Encryption"], why: "Unique key valla second request reject." },
    ],
    "19": [
      { q: "Trigger eppudu run avuthundi?", options: ["INSERT / UPDATE / DELETE jariginappudu automatic ga", "Manam CALL chesinappudu", "Roju okka sari", "SELECT ki"], why: "Useful, kani hidden logic kabatti jagratha." },
      { q: "App database user ki `DROP` permission?", options: ["Ivvakudadu", "Ivvali", "Weekend lo ivvali", "Avasaram batti roju"], why: "Least privilege: kavalasinanthe." },
      { q: "Production lo pedda UPDATE mundu?", options: ["Same WHERE tho SELECT chesi rows count chudali", "Direct run", "Server restart", "Table drop"], why: "Transaction lo cheyyi, count correct ayithe COMMIT." },
    ],
    "20": [
      { q: "Second highest salary, ties unna: edi safe?", options: ["DENSE_RANK() = 2", "ROW_NUMBER() = 2", "LIMIT 2", "MAX(salary) - 1"], why: "ROW_NUMBER tie lo same highest salary ne malli ivvochu." },
      { q: "Interview lo question vinagane mundu em cheyali?", options: ["NULL, ties, duplicates gurinchi adagali", "Ventane code", "Silent ga undali", "Topic marchali"], why: "Question clear ayithe query sagam ayinatte." },
      { q: "Anni products konna customers: key condition?", options: ["COUNT(DISTINCT product_id) = total products", "COUNT(*) > 1", "SUM(price) > 0", "MAX(product_id)"], why: "`HAVING` lo total products count tho compare." },
    ],
  },
};

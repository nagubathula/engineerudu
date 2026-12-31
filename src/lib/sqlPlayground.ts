/**
 * In-browser SQL playground engine.
 *
 * Runs course SQL on SQLite (sql.js, compiled to WebAssembly) entirely in the browser.
 * Every run starts from a fresh copy of the practice database, so examples never
 * interfere with each other. The course is written in MySQL style, so common
 * MySQL-only syntax is translated to SQLite before running.
 */

type SqlValue = number | string | Uint8Array | null;

interface Statement {
  getColumnNames(): string[];
  step(): boolean;
  get(): SqlValue[];
  getSQL(): string;
  free(): boolean;
}

interface Database {
  exec(sql: string): { columns: string[]; values: SqlValue[][] }[];
  iterateStatements(sql: string): Iterable<Statement> & { getRemainingSQL(): string };
  getRowsModified(): number;
  export(): Uint8Array;
  close(): void;
  create_function(name: string, fn: (...args: SqlValue[]) => SqlValue): Database;
}

interface SqlJsStatic {
  Database: new (data?: Uint8Array) => Database;
}

declare global {
  interface Window {
    initSqlJs?: (config: { locateFile: (file: string) => string; useOldExtensionFunctions?: boolean }) => Promise<SqlJsStatic>;
  }
}

/* ------------------------------------------------------------------ */
/* Practice database                                                   */
/* ------------------------------------------------------------------ */

export const SEED_SQL = `
CREATE TABLE departments (
  dept_id INTEGER PRIMARY KEY,
  dept_name VARCHAR(100) NOT NULL
);
INSERT INTO departments VALUES (1,'CSE'),(2,'ECE'),(3,'MECH'),(4,'CIVIL'),(5,'IT');

CREATE TABLE students (
  student_id INTEGER PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  age INT,
  department VARCHAR(50),
  email VARCHAR(100),
  dept_id INT REFERENCES departments(dept_id),
  join_date DATE,
  marks INT,
  maths_marks INT,
  physics_marks INT,
  chemistry_marks INT
);
INSERT INTO students VALUES
 (1,'Ravi Kumar',20,'CSE','ravi@college.in',1,'2023-07-15',85,88,79,90),
 (2,'Sita Reddy',21,'ECE','sita@college.in',2,'2023-07-18',78,72,81,70),
 (3,'Ramesh',19,'CSE','ramesh@college.in',1,'2024-07-10',92,95,90,89),
 (4,'Lakshmi Devi',22,'MECH',NULL,3,'2022-07-20',67,60,70,66),
 (5,'Kiran Varma',20,'IT','kiran@college.in',5,'2023-08-01',74,80,65,77),
 (6,'Priya Sharma',21,'CSE','priya@college.in',1,'2023-07-15',88,91,84,86),
 (7,'Mahesh Babu',23,'CIVIL',NULL,4,'2021-07-25',59,55,62,58),
 (8,'Anjali Naidu',19,'ECE','anjali@college.in',2,'2024-07-12',95,98,93,94),
 (9,'Suresh Goud',20,'MECH','suresh@college.in',3,'2023-07-30',NULL,NULL,NULL,NULL),
 (10,'Divya Teja',18,'IT','divya@college.in',NULL,'2025-07-14',81,85,78,80);

CREATE TABLE employees (
  emp_id INTEGER PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  department VARCHAR(50),
  dept_id INT REFERENCES departments(dept_id),
  salary DECIMAL(10,2),
  manager_id INT,
  join_date DATE,
  email VARCHAR(100),
  city VARCHAR(50)
);
INSERT INTO employees VALUES
 (1,'Venkat Rao','CSE',1,150000,NULL,'2015-04-01','venkat@company.in','Hyderabad'),
 (2,'Padma Priya','CSE',1,95000,1,'2018-06-15','padma@company.in','Hyderabad'),
 (3,'Rahul Varma','CSE',1,60000,2,'2024-01-10','rahul@company.in','Bengaluru'),
 (4,'Swathi K','ECE',2,110000,1,'2016-09-20','swathi@company.in','Vijayawada'),
 (5,'Naveen Kumar','ECE',2,55000,4,'2024-03-05','naveen@company.in','Vijayawada'),
 (6,'Harika Reddy','MECH',3,70000,1,'2019-11-11','harika@company.in','Visakhapatnam'),
 (7,'Srinivas M','MECH',3,35000,6,'2025-02-14',NULL,'Visakhapatnam'),
 (8,'Deepika S','IT',5,98000,2,'2020-07-01','deepika@company.in','Hyderabad'),
 (9,'Ramesh Babu','IT',5,40000,8,'2025-01-08','ramesh@company.in','Tirupati'),
 (10,'Kavya N',NULL,NULL,20000,3,'2025-06-01',NULL,'Hyderabad');

CREATE TABLE courses (
  course_id INTEGER PRIMARY KEY,
  course_name VARCHAR(100) NOT NULL,
  credits INT
);
INSERT INTO courses VALUES (101,'Databases',4),(102,'Data Structures',4),(103,'Operating Systems',3),(104,'Networks',3);

CREATE TABLE enrollments (
  student_id INT,
  course_id INT,
  enrollment_date DATE,
  PRIMARY KEY (student_id, course_id)
);
INSERT INTO enrollments VALUES
 (1,101,'2024-08-01'),(1,102,'2024-08-01'),(2,101,'2024-08-02'),(3,101,'2024-08-01'),
 (3,103,'2024-08-03'),(5,104,'2024-08-05'),(6,102,'2024-08-02'),(8,101,'2024-08-04');

CREATE TABLE categories (
  category_id INTEGER PRIMARY KEY AUTOINCREMENT,
  category_name VARCHAR(100) NOT NULL,
  description TEXT
);
INSERT INTO categories (category_name, description) VALUES
 ('Electronics','Phones, laptops and gadgets'),('Books','Engineering and fiction books'),('Clothing','Shirts, sarees and more');

CREATE TABLE products (
  product_id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_name VARCHAR(200) NOT NULL,
  category_id INT REFERENCES categories(category_id),
  price DECIMAL(10,2),
  stock INT DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO products (product_name, category_id, price, stock, created_at) VALUES
 ('Smartphone',1,15999,25,'2025-01-10'),('Laptop',1,54999,8,'2025-01-12'),('Earbuds',1,1999,120,'2025-02-01'),
 ('SQL Handbook',2,499,40,'2025-02-15'),('Telugu Novel',2,299,0,'2025-03-01'),('Cotton Shirt',3,799,60,'2025-03-10'),
 ('Silk Saree',3,4999,15,'2025-03-20');

CREATE TABLE customers (
  customer_id INTEGER PRIMARY KEY AUTOINCREMENT,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(100) UNIQUE,
  city VARCHAR(100),
  join_date DATE,
  active BOOLEAN DEFAULT TRUE
);
INSERT INTO customers (full_name, email, city, join_date, active) VALUES
 ('Ramya Krishna','ramya@mail.in','Hyderabad','2024-01-05',1),
 ('Sai Teja','sai@mail.in','Vijayawada','2024-02-11',1),
 ('Bhavana Rao','bhavana@mail.in','Guntur','2024-03-22',1),
 ('Chaitanya P','chaitanya@mail.in','Hyderabad','2024-05-30',0),
 ('Gopi Krishna','gopi@mail.in','Tirupati','2025-01-15',1);

CREATE TABLE orders (
  order_id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_id INT NOT NULL REFERENCES customers(customer_id),
  order_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(50) DEFAULT 'Pending',
  amount DECIMAL(10,2)
);
INSERT INTO orders (customer_id, order_date, status, amount) VALUES
 (1,'2025-01-20','Delivered',16498),(2,'2025-02-03','Delivered',54999),(1,'2025-02-18','Shipped',499),
 (3,'2025-03-05','Pending',5798),(5,'2025-03-12','Cancelled',1999),(2,'2025-04-01','Delivered',1598);

CREATE TABLE order_items (
  item_id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INT NOT NULL REFERENCES orders(order_id),
  product_id INT NOT NULL REFERENCES products(product_id),
  quantity INT,
  unit_price DECIMAL(10,2)
);
INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES
 (1,1,1,15999),(1,4,1,499),(2,2,1,54999),(3,4,1,499),(4,7,1,4999),(4,6,1,799),(5,3,1,1999),(6,6,2,799);

CREATE TABLE payments (
  payment_id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INT UNIQUE NOT NULL REFERENCES orders(order_id),
  amount DECIMAL(10,2),
  payment_date DATETIME,
  method VARCHAR(50)
);
INSERT INTO payments (order_id, amount, payment_date, method) VALUES
 (1,16498,'2025-01-20','UPI'),(2,54999,'2025-02-03','Card'),(3,499,'2025-02-18','UPI'),(6,1598,'2025-04-01','Cash');

CREATE TABLE accounts (
  id INTEGER PRIMARY KEY,
  name VARCHAR(100),
  balance DECIMAL(12,2) CHECK (balance >= 0)
);
INSERT INTO accounts VALUES (101,'Ravi Kumar',50000),(102,'Sita Reddy',20000),(103,'Ramesh',7500);

CREATE TABLE sales (
  sale_id INTEGER PRIMARY KEY,
  product VARCHAR(100),
  sale_date DATE,
  amount DECIMAL(10,2)
);
INSERT INTO sales (product, sale_date, amount) VALUES
 ('Laptop','2025-01-08',54999),('Laptop','2025-02-14',52999),('Laptop','2025-03-02',54999),
 ('Smartphone','2025-01-20',15999),('Smartphone','2025-01-28',15999),('Smartphone','2025-03-11',14999),
 ('Earbuds','2025-02-05',1999),('Earbuds','2025-02-21',1999),('Earbuds','2025-03-30',1799);

CREATE TABLE monthly_sales (
  month VARCHAR(7) PRIMARY KEY,
  total_sales DECIMAL(12,2)
);
INSERT INTO monthly_sales VALUES
 ('2025-01',120000),('2025-02',135000),('2025-03',128000),('2025-04',150000),('2025-05',162000),('2025-06',158000);

CREATE TABLE colors (color VARCHAR(20));
INSERT INTO colors VALUES ('Red'),('Blue'),('Green');
CREATE TABLE sizes (size VARCHAR(5));
INSERT INTO sizes VALUES ('S'),('M'),('L');

-- ---------- Advanced SQL course: analytics data ----------
CREATE TABLE app_users (
  user_id INTEGER PRIMARY KEY,
  name VARCHAR(100),
  city VARCHAR(50),
  signup_date DATE
);
INSERT INTO app_users VALUES
 (1,'Ravi','Hyderabad','2025-01-03'),(2,'Sita','Vijayawada','2025-01-10'),(3,'Arjun','Guntur','2025-01-21'),
 (4,'Lakshmi','Hyderabad','2025-02-02'),(5,'Kiran','Warangal','2025-02-14'),(6,'Priya','Tirupati','2025-02-25'),
 (7,'Mahesh','Hyderabad','2025-03-05'),(8,'Anjali','Visakhapatnam','2025-03-18');

CREATE TABLE app_orders (
  order_id INTEGER PRIMARY KEY,
  user_id INT REFERENCES app_users(user_id),
  order_date DATE,
  amount DECIMAL(10,2),
  status VARCHAR(20)
);
INSERT INTO app_orders VALUES
 (1,1,'2025-01-05',1200,'Delivered'),(2,1,'2025-01-20',800,'Delivered'),(3,2,'2025-01-12',2500,'Delivered'),
 (4,3,'2025-01-25',450,'Cancelled'),(5,1,'2025-02-08',1500,'Delivered'),(6,2,'2025-02-15',700,'Delivered'),
 (7,4,'2025-02-05',3200,'Delivered'),(8,5,'2025-02-20',650,'Returned'),(9,3,'2025-02-27',900,'Delivered'),
 (10,1,'2025-03-03',2100,'Delivered'),(11,4,'2025-03-09',1800,'Delivered'),(12,6,'2025-03-01',500,'Delivered'),
 (13,7,'2025-03-08',4100,'Delivered'),(14,2,'2025-03-22',1300,'Delivered'),(15,5,'2025-03-25',750,'Delivered'),
 (16,8,'2025-03-20',2900,'Delivered'),(17,1,'2025-04-02',600,'Delivered'),(18,4,'2025-04-11',2200,'Delivered'),
 (19,7,'2025-04-15',1600,'Cancelled'),(20,6,'2025-04-18',950,'Delivered'),(21,8,'2025-04-28',1100,'Delivered'),
 (22,2,'2025-05-06',3400,'Delivered'),(23,1,'2025-05-19',1250,'Delivered'),(24,7,'2025-05-21',800,'Delivered'),
 (25,4,'2025-05-30',1900,'Delivered'),(26,8,'2025-06-04',2750,'Delivered'),(27,1,'2025-06-10',990,'Delivered'),
 (28,3,'2025-06-14',1500,'Delivered');

CREATE TABLE logins (
  user_id INT,
  login_date DATE,
  PRIMARY KEY (user_id, login_date)
);
INSERT INTO logins VALUES
 (1,'2025-01-01'),(1,'2025-01-02'),(1,'2025-01-03'),(1,'2025-01-05'),(1,'2025-01-06'),(1,'2025-01-10'),
 (2,'2025-01-01'),(2,'2025-01-02'),(2,'2025-01-03'),(2,'2025-01-04'),(2,'2025-01-05'),(2,'2025-01-06'),(2,'2025-01-07'),
 (3,'2025-01-02'),(3,'2025-01-04'),(3,'2025-01-06'),
 (4,'2025-01-03'),(4,'2025-01-04'),(4,'2025-01-05'),(4,'2025-01-06'),(4,'2025-01-09'),(4,'2025-01-10'),(4,'2025-01-11');

CREATE TABLE page_views (
  view_id INTEGER PRIMARY KEY,
  user_id INT,
  view_time DATETIME,
  page VARCHAR(50)
);
INSERT INTO page_views (user_id, view_time, page) VALUES
 (1,'2025-03-01 10:00:00','home'),(1,'2025-03-01 10:05:00','product'),(1,'2025-03-01 10:20:00','cart'),
 (1,'2025-03-01 11:30:00','home'),(1,'2025-03-01 11:32:00','product'),
 (2,'2025-03-01 09:00:00','home'),(2,'2025-03-01 09:50:00','home'),(2,'2025-03-01 09:55:00','product'),
 (2,'2025-03-01 10:10:00','checkout'),
 (3,'2025-03-01 14:00:00','home'),(3,'2025-03-01 14:01:00','search'),(3,'2025-03-01 14:03:00','product');

CREATE TABLE funnel_events (
  user_id INT,
  event VARCHAR(30),
  event_time DATETIME
);
INSERT INTO funnel_events VALUES
 (1,'visit','2025-03-01 10:00:00'),(1,'signup','2025-03-01 10:03:00'),(1,'add_to_cart','2025-03-01 10:10:00'),(1,'purchase','2025-03-01 10:15:00'),
 (2,'visit','2025-03-01 11:00:00'),(2,'signup','2025-03-01 11:05:00'),(2,'add_to_cart','2025-03-01 11:20:00'),
 (3,'visit','2025-03-02 09:00:00'),(3,'signup','2025-03-02 09:02:00'),
 (4,'visit','2025-03-02 12:00:00'),
 (5,'visit','2025-03-03 15:00:00'),(5,'signup','2025-03-03 15:04:00'),(5,'add_to_cart','2025-03-03 15:09:00'),(5,'purchase','2025-03-03 15:30:00'),
 (6,'visit','2025-03-03 18:00:00'),(6,'signup','2025-03-03 18:01:00'),
 (7,'visit','2025-03-04 08:00:00'),(7,'signup','2025-03-04 08:06:00'),(7,'add_to_cart','2025-03-04 08:12:00'),
 (8,'visit','2025-03-04 20:00:00');

CREATE TABLE bank_txns (
  txn_id INTEGER PRIMARY KEY,
  account_id INT,
  txn_date DATE,
  txn_type VARCHAR(10),
  amount DECIMAL(12,2)
);
INSERT INTO bank_txns (account_id, txn_date, txn_type, amount) VALUES
 (101,'2025-01-01','credit',50000),(101,'2025-01-05','debit',12000),(101,'2025-01-09','debit',3000),
 (101,'2025-01-15','credit',8000),(101,'2025-01-20','debit',45000),
 (102,'2025-01-02','credit',20000),(102,'2025-01-03','debit',2500),(102,'2025-01-03','debit',2500),
 (102,'2025-01-18','credit',15000),
 (103,'2025-01-04','credit',7500),(103,'2025-01-10','debit',7000),(103,'2025-01-11','debit',400);

CREATE TABLE routes (
  from_city VARCHAR(50),
  to_city VARCHAR(50),
  distance_km INT
);
INSERT INTO routes VALUES
 ('Hyderabad','Vijayawada',275),('Hyderabad','Warangal',145),('Hyderabad','Kurnool',215),
 ('Warangal','Vijayawada',240),('Vijayawada','Visakhapatnam',350),('Vijayawada','Guntur',35),
 ('Guntur','Nellore',220),('Nellore','Tirupati',135),('Kurnool','Tirupati',330);

CREATE TABLE category_tree (
  id INTEGER PRIMARY KEY,
  name VARCHAR(50),
  parent_id INT
);
INSERT INTO category_tree VALUES
 (1,'Electronics',NULL),(2,'Mobiles',1),(3,'Laptops',1),(4,'Android Phones',2),(5,'iPhones',2),
 (6,'Gaming Laptops',3),(7,'Books',NULL),(8,'Engineering',7),(9,'Databases',8),(10,'Fiction',7);

CREATE TABLE books (
  book_id INTEGER PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  author VARCHAR(100),
  published_year INT,
  copies_available INT DEFAULT 1
);
INSERT INTO books VALUES (1,'Database System Concepts','Silberschatz',2019,3),(2,'Learning SQL','Alan Beaulieu',2020,5),(3,'Clean Code','Robert Martin',2008,2);
`;

/* ------------------------------------------------------------------ */
/* Loading                                                             */
/* ------------------------------------------------------------------ */

let sqlPromise: Promise<SqlJsStatic> | null = null;
let seedBytes: Uint8Array | null = null;

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (existing) {
      if (window.initSqlJs) resolve();
      else existing.addEventListener("load", () => resolve());
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Could not load the SQL engine. Check your connection and try again."));
    document.head.appendChild(s);
  });
}

export function loadSql(): Promise<SqlJsStatic> {
  if (!sqlPromise) {
    sqlPromise = loadScript("/sql/sql-wasm-browser.js")
      .then(() => window.initSqlJs!({ locateFile: (f) => `/sql/${f}`, useOldExtensionFunctions: false }))
      .catch((e) => {
        sqlPromise = null;
        throw e;
      });
  }
  return sqlPromise;
}

/* ------------------------------------------------------------------ */
/* MySQL-style helper functions, implemented in JS                     */
/* ------------------------------------------------------------------ */

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

function toDate(v: SqlValue): Date | null {
  if (v === null || v === undefined) return null;
  const s = String(v);
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(s) ? `${s}T00:00:00` : s.replace(" ", "T"));
  return isNaN(d.getTime()) ? null : d;
}
const pad = (n: number) => String(n).padStart(2, "0");
const isoDate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const isoDateTime = (d: Date) => `${isoDate(d)} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;

function registerFunctions(db: Database) {
  const d1 = (fn: (d: Date) => SqlValue) => (v: SqlValue) => {
    const d = toDate(v);
    return d ? fn(d) : null;
  };
  db.create_function("YEAR", d1((d) => d.getFullYear()));
  db.create_function("MONTH", d1((d) => d.getMonth() + 1));
  db.create_function("DAY", d1((d) => d.getDate()));
  db.create_function("DAYOFMONTH", d1((d) => d.getDate()));
  db.create_function("DAYOFWEEK", d1((d) => d.getDay() + 1));
  db.create_function("HOUR", d1((d) => d.getHours()));
  db.create_function("MINUTE", d1((d) => d.getMinutes()));
  db.create_function("MONTHNAME", d1((d) => MONTHS[d.getMonth()]));
  db.create_function("DAYNAME", d1((d) => DAYS[d.getDay()]));
  db.create_function("QUARTER", d1((d) => Math.floor(d.getMonth() / 3) + 1));
  db.create_function("LAST_DAY", d1((d) => isoDate(new Date(d.getFullYear(), d.getMonth() + 1, 0))));
  db.create_function("CURDATE", () => isoDate(new Date()));
  db.create_function("NOW", () => isoDateTime(new Date()));
  db.create_function("DATEDIFF", (a: SqlValue, b: SqlValue) => {
    const x = toDate(a), y = toDate(b);
    if (!x || !y) return null;
    const utc = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    return Math.round((utc(x) - utc(y)) / 86400000);
  });
  // DATE_ADD / DATE_SUB(x, INTERVAL n UNIT) are rewritten to _DATE_ADD(x, n, 'UNIT').
  db.create_function("_DATE_ADD", (v: SqlValue, n: SqlValue, unit: SqlValue) => {
    const d = toDate(v);
    if (!d || n === null) return null;
    const k = Number(n);
    const u = String(unit).toUpperCase();
    if (u === "DAY") d.setDate(d.getDate() + k);
    else if (u === "WEEK") d.setDate(d.getDate() + 7 * k);
    else if (u === "MONTH") d.setMonth(d.getMonth() + k);
    else if (u === "YEAR") d.setFullYear(d.getFullYear() + k);
    else if (u === "HOUR") d.setHours(d.getHours() + k);
    else if (u === "MINUTE") d.setMinutes(d.getMinutes() + k);
    else if (u === "SECOND") d.setSeconds(d.getSeconds() + k);
    const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(String(v)) && ["DAY", "WEEK", "MONTH", "YEAR"].includes(u);
    return dateOnly ? isoDate(d) : isoDateTime(d);
  });
  // TIMESTAMPDIFF(UNIT, a, b) is rewritten to _TIMESTAMPDIFF('UNIT', a, b).
  db.create_function("_TIMESTAMPDIFF", (unit: SqlValue, a: SqlValue, b: SqlValue) => {
    const x = toDate(a), y = toDate(b);
    if (!x || !y) return null;
    const ms = y.getTime() - x.getTime();
    const months = (y.getFullYear() - x.getFullYear()) * 12 + (y.getMonth() - x.getMonth()) - (y.getDate() < x.getDate() ? 1 : 0);
    const per: Record<string, number> = { SECOND: 1e3, MINUTE: 6e4, HOUR: 36e5, DAY: 864e5, WEEK: 6048e5 };
    const u = String(unit).toUpperCase();
    if (u === "MONTH") return months;
    if (u === "YEAR") return Math.trunc(months / 12);
    return per[u] ? Math.trunc(ms / per[u]) : null;
  });
  db.create_function("LEFT", (s: SqlValue, n: SqlValue) => (s === null ? null : String(s).slice(0, Math.max(0, Number(n)))));
  db.create_function("RIGHT", (s: SqlValue, n: SqlValue) =>
    s === null ? null : Number(n) <= 0 ? "" : String(s).slice(-Number(n))
  );
  db.create_function("CHAR_LENGTH", (s: SqlValue) => (s === null ? null : [...String(s)].length));
  db.create_function("SUBSTRING_INDEX", (s: SqlValue, delim: SqlValue, count: SqlValue) => {
    if (s === null || delim === null) return null;
    const parts = String(s).split(String(delim));
    const c = Number(count);
    return c >= 0 ? parts.slice(0, c).join(String(delim)) : parts.slice(c).join(String(delim));
  });
  // `x REGEXP 'pattern'` calls regexp(pattern, x) in SQLite.
  db.create_function("REGEXP", (pattern: SqlValue, value: SqlValue) => {
    if (pattern === null || value === null) return null;
    try {
      // MySQL un-escapes '\\' inside string literals before the regex sees it; SQLite doesn't.
      return new RegExp(String(pattern).replace(/\\\\/g, "\\"), "i").test(String(value)) ? 1 : 0;
    } catch {
      return 0;
    }
  });
  db.create_function("DATE_FORMAT", (v: SqlValue, f: SqlValue) => {
    const d = toDate(v);
    if (!d || typeof f !== "string") return null;
    // MySQL %u (WEEK mode 1): Monday-first weeks, week 1 = first week with 4+ days in the year.
    const isoWeek = (x: Date) => {
      const t = new Date(Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()));
      const day = t.getUTCDay() || 7;
      t.setUTCDate(t.getUTCDate() + 4 - day);
      const yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
      return { week: Math.ceil(((t.getTime() - yearStart.getTime()) / 864e5 + 1) / 7), year: t.getUTCFullYear() };
    };
    const iw = isoWeek(d);
    const week1 =
      iw.year < d.getFullYear() ? 0 : iw.year > d.getFullYear() ? isoWeek(new Date(d.getFullYear(), 11, 28)).week + 1 : iw.week;
    const map: Record<string, string> = {
      u: pad(week1), v: pad(iw.week),
      Y: String(d.getFullYear()), y: String(d.getFullYear()).slice(2), m: pad(d.getMonth() + 1), c: String(d.getMonth() + 1),
      d: pad(d.getDate()), e: String(d.getDate()), M: MONTHS[d.getMonth()], b: MONTHS[d.getMonth()].slice(0, 3),
      W: DAYS[d.getDay()], a: DAYS[d.getDay()].slice(0, 3), H: pad(d.getHours()), i: pad(d.getMinutes()), s: pad(d.getSeconds()),
      "%": "%",
    };
    return f.replace(/%(.)/g, (m, k) => map[k] ?? m);
  });
  db.create_function("IF", (c: SqlValue, a: SqlValue, b: SqlValue) => (c && c !== "0" ? a : b));
  db.create_function("LPAD", (s: SqlValue, n: SqlValue, p: SqlValue) =>
    s === null ? null : String(s).padStart(Number(n), String(p ?? " ")).slice(0, Number(n))
  );
  db.create_function("RPAD", (s: SqlValue, n: SqlValue, p: SqlValue) =>
    s === null ? null : String(s).padEnd(Number(n), String(p ?? " ")).slice(0, Number(n))
  );
  // JSON_LENGTH(json[, '$.path']) — MySQL name; SQLite only has json_array_length.
  const jsonLength = (doc: SqlValue, path: SqlValue) => {
    if (doc === null) return null;
    try {
      let v: unknown = JSON.parse(String(doc));
      if (path !== null && path !== undefined) {
        for (const key of String(path).replace(/^\$\.?/, "").match(/[^.[\]]+/g) ?? []) {
          v = (v as Record<string, unknown>)?.[key];
        }
      }
      if (v === undefined) return null;
      return Array.isArray(v) ? v.length : v !== null && typeof v === "object" ? Object.keys(v).length : 1;
    } catch {
      return null;
    }
  };
  db.create_function("JSON_LENGTH", (doc: SqlValue, path: SqlValue) => jsonLength(doc, path));
  db.create_function("REPEAT", (s: SqlValue, n: SqlValue) =>
    s === null || n === null ? null : String(s).repeat(Math.max(0, Math.min(1000, Number(n))))
  );
  db.create_function("REVERSE", (s: SqlValue) => (s === null ? null : [...String(s)].reverse().join("")));
  db.create_function("LOCATE", (sub: SqlValue, s: SqlValue) => (s === null || sub === null ? null : String(s).indexOf(String(sub)) + 1));
  db.create_function("TRUNCATE", (n: SqlValue, dp: SqlValue) => {
    if (n === null) return null;
    const f = 10 ** Number(dp ?? 0);
    return Math.trunc(Number(n) * f) / f;
  });
}

/* ------------------------------------------------------------------ */
/* MySQL -> SQLite translation                                         */
/* ------------------------------------------------------------------ */

/** Blocks that are templates or need features a browser database doesn't have. */
const NOT_RUNNABLE =
  /\b(DELIMITER|CREATE\s+(?:OR\s+REPLACE\s+)?(?:DEFINER\s*=\s*\S+\s+)?(?:PROCEDURE|FUNCTION|TRIGGER|USER|ROLE|DATABASE|SCHEMA)|DROP\s+(?:PROCEDURE|FUNCTION|USER|DATABASE)|GRANT|REVOKE|CALL\s+\w+|SET\s+(?:GLOBAL\s+|SESSION\s+)?TRANSACTION|LOCK\s+TABLES|FOR\s+UPDATE|SHOW\s+\w+|USE\s+\w+\s*;|PREPARE|EXECUTE|DEALLOCATE|table_name|column_name|column\d|cte_name|view_name|index_name|table[12]|AGGREGATE_FUNCTION|FROM\s+table)\b|SET\s+@/i;

/** Should this code block get a Run button? Templates and MySQL-server-only features don't. */
export function isRunnable(code: string, lang: string) {
  if (lang && lang.toLowerCase() !== "sql") return false;
  if (!/\b(SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP|WITH|TRUNCATE|DESCRIBE|EXPLAIN)\b/i.test(code)) return false;
  if (/\.\.\.|…|<[a-z_ ]+>/i.test(code)) return false;
  if (/\bCREATE\s+TABLE\s+\w+\s*;/i.test(code)) return false; // syntax illustration, not a real statement
  if (/(?:[<>=!]=?|<>)\s*(?:ALL|ANY|SOME)\s*\(/i.test(code)) return false; // SQLite has no ANY/ALL comparisons
  if (/--\s*MySQL only/i.test(code)) return false; // authors can opt a block out explicitly
  return !NOT_RUNNABLE.test(code);
}

function translate(code: string): { sql: string; notes: string[] } {
  const notes: string[] = [];
  // Drop -- comments first (keeping string literals intact) so rewrites never match comment text.
  let s = code.replace(/('(?:[^']|'')*')|--[^\n]*/g, (m, str: string | undefined) => str ?? "");
  // SQLite can't change a column's type in place. Skip it, and say so, instead of failing the whole example.
  s = s.replace(/\bALTER\s+TABLE\s+(\w+)\s+(MODIFY|CHANGE)\b[^;]*;?/gi, (_m, table: string, kind: string) => {
    notes.push(`ALTER TABLE ${table} ${kind.toUpperCase()} skipped — the browser engine (SQLite) can't change a column in place. It works in MySQL.`);
    return "";
  });
  s = s.replace(/\bINT(?:EGER)?\s+PRIMARY\s+KEY\s+AUTO_INCREMENT\b/gi, "INTEGER PRIMARY KEY AUTOINCREMENT");
  s = s.replace(/\bINT(?:EGER)?\s+AUTO_INCREMENT\s+PRIMARY\s+KEY\b/gi, "INTEGER PRIMARY KEY AUTOINCREMENT");
  s = s.replace(/\s+AUTO_INCREMENT\b/gi, "");
  s = s.replace(/\bDEFAULT\s+NOW\(\)/gi, "DEFAULT CURRENT_TIMESTAMP");
  s = s.replace(/\bDEFAULT\s+\(?CURDATE\(\)\)?/gi, "DEFAULT CURRENT_DATE");
  s = s.replace(/\bTRUNCATE\s+TABLE\s+(\w+)/gi, "DELETE FROM $1");
  s = s.replace(/\bSTART\s+TRANSACTION\b/gi, "BEGIN TRANSACTION");
  s = s.replace(/\bEXPLAIN\s+(?!QUERY\s+PLAN)/gi, "EXPLAIN QUERY PLAN ");
  s = s.replace(/^\s*(?:DESCRIBE|DESC)\s+(\w+)\s*;/gim, "SELECT name AS column_name, type, \"notnull\" AS not_null, pk FROM pragma_table_info('$1');");
  s = s.replace(/\bCREATE\s+OR\s+REPLACE\s+VIEW\s+(\w+)/gi, "DROP VIEW IF EXISTS $1; CREATE VIEW $1");
  s = s.replace(/\bALTER\s+TABLE\s+(\w+)\s+RENAME\s+TO\s+/gi, "ALTER TABLE $1 RENAME TO ");
  s = s.replace(/\bALTER\s+TABLE\s+(\w+)\s+ADD\s+(?!COLUMN\b|CONSTRAINT\b|PRIMARY\b|FOREIGN\b|UNIQUE\b|CHECK\b|INDEX\b)/gi, "ALTER TABLE $1 ADD COLUMN ");
  // DATE_ADD(x, INTERVAL n UNIT) / DATE_SUB(...) — n may be any expression, even a window function.
  s = s.replace(
    /\bDATE_(ADD|SUB)\s*\(\s*((?:[^,()]|\((?:[^()]|\([^()]*\))*\))+?)\s*,\s*INTERVAL\s+(.+?)\s+(SECOND|MINUTE|HOUR|DAY|WEEK|MONTH|YEAR)S?\s*\)/gi,
    (_, op: string, expr: string, n: string, unit: string) =>
      `_DATE_ADD(${expr.trim()}, ${op.toUpperCase() === "SUB" ? `-(${n})` : `(${n})`}, '${unit.toUpperCase()}')`
  );
  s = s.replace(/\bTIMESTAMPDIFF\s*\(\s*(SECOND|MINUTE|HOUR|DAY|WEEK|MONTH|YEAR)\s*,/gi, "_TIMESTAMPDIFF('$1',");
  // GROUP_CONCAT(x [ORDER BY y] SEPARATOR ', ') -> group_concat(x, ', ' [ORDER BY y])
  s = s.replace(
    /\bGROUP_CONCAT\s*\(((?:[^()]|\([^()]*\))*?)\s+SEPARATOR\s+('[^']*')\s*\)/gi,
    (_, inner: string, sep: string) => {
      const m = inner.match(/^(.*?)\s+(ORDER\s+BY\s+.*)$/i);
      return m ? `group_concat(${m[1]}, ${sep} ${m[2]})` : `group_concat(${inner}, ${sep})`;
    }
  );
  s = s.replace(/\bLEAST\s*\(/gi, "min(").replace(/\bGREATEST\s*\(/gi, "max(");
  s = s.replace(/\s*<=>\s*/g, " IS "); // MySQL NULL-safe equality
  s = s.replace(/\bCHAR\s*\(\s*\d+\s*\)\s*CHARACTER\s+SET\s+\w+/gi, "TEXT");
  s = s.replace(/\bINSERT\s+IGNORE\s+INTO\b/gi, "INSERT OR IGNORE INTO");
  s = s.replace(/\bANALYZE\s+TABLE\b/gi, "ANALYZE");
  // MySQL upsert -> SQLite upsert
  s = s.replace(/\bON\s+DUPLICATE\s+KEY\s+UPDATE\b([^;]*)/gi, (_, rest: string) =>
    ` ON CONFLICT DO UPDATE SET${rest.replace(/\bVALUES\s*\(\s*(\w+)\s*\)/gi, "excluded.$1")}`
  );
  // TIMESTAMPDIFF(DAY, a, b)
  // MySQL index names are per table; SQLite's are global — keep repeated names distinct.
  const seen = new Set<string>();
  s = s.replace(/\bCREATE\s+(UNIQUE\s+)?INDEX\s+(\w+)\s+ON\s+(\w+)/gi, (m, u: string | undefined, name: string, table: string) => {
    const key = name.toLowerCase();
    if (seen.has(key)) return `CREATE ${u ?? ""}INDEX ${name}_${table} ON ${table}`;
    seen.add(key);
    return m;
  });
  s = s.replace(/\bDROP\s+INDEX\s+(\w+)\s+ON\s+\w+/gi, "DROP INDEX IF EXISTS $1");
  return { sql: s, notes };
}

/** Objects the snippet creates are dropped first, so its CREATE statements always work. */
function preDrops(sql: string) {
  const drops: string[] = [];
  for (const m of sql.matchAll(/\bCREATE\s+(?:TEMP(?:ORARY)?\s+)?TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?(\w+)/gi))
    drops.push(`DROP TABLE IF EXISTS ${m[1]};`);
  for (const m of sql.matchAll(/\bCREATE\s+VIEW\s+(\w+)/gi)) drops.push(`DROP VIEW IF EXISTS ${m[1]};`);
  for (const m of sql.matchAll(/\bCREATE\s+(?:UNIQUE\s+)?INDEX\s+(\w+)/gi)) drops.push(`DROP INDEX IF EXISTS ${m[1]};`);
  // A rename target is cleared first so re-running works — unless the snippet renames it back again.
  const renames = [...sql.matchAll(/\bALTER\s+TABLE\s+(\w+)\s+RENAME\s+TO\s+(\w+)/gi)];
  const renamedFrom = new Set(renames.map((m) => m[1].toLowerCase()));
  for (const m of renames) if (!renamedFrom.has(m[2].toLowerCase())) drops.push(`DROP TABLE IF EXISTS ${m[2]};`);
  return [...new Set(drops)].join("\n");
}

/* ------------------------------------------------------------------ */
/* Running                                                             */
/* ------------------------------------------------------------------ */

export type ResultSet = { columns: string[]; rows: SqlValue[][]; label?: string };

export type RunResult = {
  results: ResultSet[];
  messages: string[];
  error?: { message: string; statement?: string; hint?: string };
  note?: string;
  ms: number;
};

const MAX_ROWS = 200;

function hintFor(message: string, statement = ""): string | undefined {
  const m = message.toLowerCase();
  if (m.includes("no such column") && /RENAME\s+COLUMN/i.test(statement))
    return "This column only exists in the table version created earlier in the lesson. Run that CREATE TABLE example first, then try again.";
  if (m.includes("no such table"))
    return "That table isn't in the practice database yet. If an earlier example creates it, run that one first — or click “Tables” to see what's available.";
  if (m.includes("no such column")) return "Check the column name — click “Tables” to see each table's columns.";
  if (m.includes("unique constraint")) return "A row with that value already exists. UNIQUE / PRIMARY KEY columns can't repeat.";
  if (m.includes("not null constraint")) return "A NOT NULL column was left empty.";
  if (m.includes("check constraint")) return "The value breaks a CHECK rule on this table — this is the constraint doing its job!";
  if (m.includes("foreign key")) return "The value doesn't exist in the referenced (parent) table — that's the FOREIGN KEY protecting your data.";
  if (/modify|change\s+column/i.test(statement))
    return "SQLite (the browser engine) doesn't support ALTER TABLE … MODIFY/CHANGE. This works in MySQL.";
  if (m.includes("syntax error")) return "Some MySQL-only syntax can't run in the browser engine (SQLite). The query is still valid MySQL if it matches the lesson.";
  return undefined;
}

function tableTouched(statement: string): string | null {
  const m =
    statement.replace(/--.*$/gm, "").match(/^\s*(?:INSERT\s+(?:OR\s+\w+\s+)?INTO|UPDATE|DELETE\s+FROM|CREATE\s+TABLE(?:\s+IF\s+NOT\s+EXISTS)?|ALTER\s+TABLE)\s+(\w+)/i);
  return m ? m[1] : null;
}

/*
 * One practice database is shared by every code block on the page, so a lesson can
 * CREATE a table in one block and INSERT into it in the next — like a real SQL client.
 * "Reset" restores the original practice data.
 */
let session: Database | null = null;
let sessionChanged = false;
const listeners = new Set<(changed: boolean) => void>();

/** Subscribe to "the practice database has been modified / reset". */
export function onPracticeChange(fn: (changed: boolean) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function setChanged(v: boolean) {
  if (sessionChanged === v) return;
  sessionChanged = v;
  listeners.forEach((fn) => fn(v));
}

export function isPracticeChanged() {
  return sessionChanged;
}

export function resetPractice() {
  session?.close();
  session = null;
  setChanged(false);
}

async function freshDatabase() {
  const SQL = await loadSql();
  if (!seedBytes) {
    const seed = new SQL.Database();
    seed.exec(SEED_SQL);
    seedBytes = seed.export();
    seed.close();
  }
  const db = new SQL.Database(seedBytes);
  registerFunctions(db);
  db.exec("PRAGMA foreign_keys = ON;");
  return db;
}

function execute(db: Database, code: string): Omit<RunResult, "ms"> & { modified: boolean } {
  const results: ResultSet[] = [];
  const messages: string[] = [];
  let error: RunResult["error"];
  let lastTouched: string | null = null;
  let modified = false;

  const { sql, notes } = translate(code);
  messages.push(...notes);
  const drops = preDrops(sql);
  if (drops) {
    db.exec(`PRAGMA foreign_keys = OFF;\n${drops}\nPRAGMA foreign_keys = ON;`);
    modified = true;
  }

  let current = "";
  const statements = db.iterateStatements(sql);
  try {
    for (const stmt of statements) {
      current = stmt.getSQL();
      try {
        const columns = stmt.getColumnNames();
        const rows: SqlValue[][] = [];
        let total = 0;
        try {
          while (stmt.step()) {
            total++;
            if (rows.length < MAX_ROWS) rows.push(stmt.get());
          }
        } catch (e) {
          // Lessons often show "COMMIT; -- or -- ROLLBACK;" together. The second one has nothing to end.
          if (/no transaction is active/i.test(String(e))) {
            messages.push(`${current.replace(/--.*$/gm, "").trim().replace(/;$/, "").toUpperCase()} — no open transaction (the previous one already ended)`);
            continue;
          }
          throw e;
        }
        if (columns.length) {
          results.push({ columns, rows, label: total > MAX_ROWS ? `first ${MAX_ROWS} of ${total} rows` : undefined });
        } else {
          modified = true;
          const words = current.replace(/--.*$/gm, "").trim().split(/\s+/);
          const verb = words.slice(0, 2).join(" ").toUpperCase();
          if (/^(INSERT|UPDATE|DELETE)/.test(verb)) {
            const changed = db.getRowsModified();
            const zero =
              changed === 0 && !/^INSERT/i.test(words[0])
                ? " — no row matched the WHERE condition"
                : "";
            messages.push(`${words[0].toUpperCase()}: ${changed} row${changed === 1 ? "" : "s"} affected${zero}`);
          } else {
            messages.push(`${verb.replace(/;$/, "")} — OK`);
          }
          lastTouched = tableTouched(current) ?? lastTouched;
        }
      } finally {
        stmt.free();
      }
      current = "";
    }
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    // A failure inside BEGIN … COMMIT would leave the transaction open and break later examples.
    // Roll it back, the way an application would on error.
    try {
      db.exec("ROLLBACK");
      messages.push("Error inside a transaction — changes in this transaction were rolled back.");
    } catch {
      /* no open transaction */
    }
    // Failed while preparing: the offending statement is the next one in the remaining SQL.
    if (!current) {
      try {
        current = statements.getRemainingSQL().replace(/^(\s*--[^\n]*\n)+/, "").split(";")[0] + ";";
      } catch {
        /* not available */
      }
    }
    error = { message, statement: current.replace(/--.*$/gm, "").trim() || undefined, hint: hintFor(message, current) };
  }

  // Nothing to show? Show the table the snippet changed so its effect is visible.
  if (!results.length && lastTouched) {
    try {
      const r = db.exec(`SELECT * FROM ${lastTouched} LIMIT ${MAX_ROWS}`)[0];
      results.push({ columns: r?.columns ?? [], rows: r?.values ?? [], label: `${lastTouched} after your changes` });
    } catch {
      /* table dropped or renamed — nothing to show */
    }
  }

  return { results, messages, error, modified };
}

// Errors that usually mean an earlier example left the practice data in a different shape.
const SCHEMA_ERROR =
  /no such (table|column)|has \d+ columns but \d+ values|values were supplied|duplicate column|UNIQUE constraint|FOREIGN KEY constraint/i;

/*
 * Code blocks on the current page, in document order. When a block fails because a table or
 * view doesn't exist yet, the nearest earlier block that creates it is run first — so a student
 * can jump straight to any example without hunting for its set-up block.
 */
const pageBlocks: { id: number; code: string }[] = [];
let nextBlockId = 0;

export function registerBlock(code: string) {
  const entry = { id: nextBlockId++, code };
  pageBlocks.push(entry);
  return {
    id: entry.id,
    unregister: () => {
      const i = pageBlocks.indexOf(entry);
      if (i >= 0) pageBlocks.splice(i, 1);
    },
  };
}

/** Lessons mark blocks that should fail (to teach the error) with "-- ❌ Error". */
const INTENDED_ERROR = /❌\s*Error/i;

/** Which table an error says is missing or shaped differently than this block expects. */
function missingObject(message: string, statement = "") {
  const missing = message.match(/no such (?:table|view): (?:main\.)?(\w+)/i);
  if (missing) return missing[1];
  const shape = message.match(/table (\w+) has \d+ columns but \d+ values/i) ?? message.match(/UNIQUE constraint failed: (\w+)\./i);
  if (shape) return shape[1];
  if (/no such column/i.test(message)) {
    return statement.match(/^\s*(?:ALTER\s+TABLE|INSERT\s+(?:OR\s+\w+\s+)?INTO|UPDATE|DELETE\s+FROM)\s+(\w+)/i)?.[1] ?? null;
  }
  return null;
}

function findSetupBlock(name: string, beforeIndex: number) {
  const creates = new RegExp(
    `\\bCREATE\\s+(?:TEMP(?:ORARY)?\\s+)?(?:TABLE|VIEW)\\s+(?:IF\\s+NOT\\s+EXISTS\\s+)?${name}\\b`,
    "i"
  );
  for (let i = beforeIndex - 1; i >= 0; i--) if (creates.test(pageBlocks[i].code)) return i;
  return -1;
}

/** Run `code`; if it needs a table an earlier block creates, run that block first (recursively). */
function executeWithSetup(db: Database, code: string, index: number, created: string[], depth = 0) {
  let out = execute(db, code);
  if (INTENDED_ERROR.test(code)) return out; // intentional error demos stay as they are
  const tried = new Set<string>();
  while (out.error && depth < 4) {
    const name = missingObject(out.error.message, out.error.statement ?? "");
    if (!name || tried.has(name.toLowerCase())) break;
    tried.add(name.toLowerCase());
    const setup = findSetupBlock(name, index);
    if (setup < 0) break;
    const dep = executeWithSetup(db, pageBlocks[setup].code, setup, created, depth + 1);
    if (dep.error) break;
    created.push(name);
    out = execute(db, code);
    out.modified = true;
  }
  return out;
}

export async function runSql(code: string, blockId?: number): Promise<RunResult> {
  const t0 = performance.now();
  if (!session) session = await freshDatabase();

  const index = blockId === undefined ? -1 : pageBlocks.findIndex((b) => b.id === blockId);
  const created: string[] = [];
  let out = index >= 0 ? executeWithSetup(session, code, index, created) : execute(session, code);
  let note: string | undefined =
    created.length && !out.error
      ? `Ran an earlier set-up example first (it creates ${[...new Set(created)].join(", ")}).`
      : undefined;

  // An earlier block may have reshaped a table (e.g. re-created `students` with fewer columns).
  // If that's why this one failed, run it on a fresh copy of the practice data instead.
  // Blocks marked ❌ demonstrate an error on purpose — never "rescue" them.
  if (out.error && sessionChanged && SCHEMA_ERROR.test(out.error.message) && !INTENDED_ERROR.test(code)) {
    const fresh = await freshDatabase();
    const retry = execute(fresh, code);
    if (!retry.error) {
      session.close();
      session = fresh;
      out = retry;
      sessionChanged = false;
      note = "Earlier examples had changed this table, so the practice database was reset first.";
    } else {
      fresh.close();
    }
  }

  if (out.modified) setChanged(true);
  else listeners.forEach((fn) => fn(sessionChanged));

  const { modified: _modified, ...rest } = out;
  void _modified;
  return { ...rest, note, ms: Math.max(1, Math.round(performance.now() - t0)) };
}

/** Tables and columns in the practice database, for the "Tables" panel. */
export async function practiceSchema(): Promise<{ table: string; columns: string[]; rows: number }[]> {
  const SQL = await loadSql();
  const db = new SQL.Database();
  try {
    db.exec(SEED_SQL);
    const tables = db.exec("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name")[0]?.values ?? [];
    return tables.map(([t]) => {
      const name = String(t);
      const cols = db.exec(`SELECT name FROM pragma_table_info('${name}')`)[0]?.values.map((v) => String(v[0])) ?? [];
      const count = Number(db.exec(`SELECT COUNT(*) FROM ${name}`)[0]?.values[0][0] ?? 0);
      return { table: name, columns: cols, rows: count };
    });
  } finally {
    db.close();
  }
}

const cell = (v: unknown) => (typeof v === "number" ? String(Math.round(v * 100) / 100) : String(v ?? "NULL"));

/**
 * Compares a student's query with the homework answer. Column names, column order, row order and extra
 * columns don't matter. Returns null when they match, or what is different in Tenglish.
 */
export function differenceFrom(answer: RunResult, mine: RunResult): string | null {
  const want = answer.results.at(-1);
  const got = mine.results.at(-1);
  if (!want) return "Ee answer ni ippudu check cheyalekapoyam. Reset data nokki malli try cheyandi.";
  if (mine.error) return "Query lo error undi. Paina message chadavandi.";
  if (!got) return "Query result em ivvaledu. `SELECT` tho rayandi.";
  if (got.rows.length !== want.rows.length) return `Answer lo ${want.rows.length} rows unnayi, meeku ${got.rows.length} vachayi. Condition inko sari chudandi.`;
  const left = got.rows.map((r) => r.map(cell));
  for (const row of want.rows) {
    const need = row.map(cell);
    const i = left.findIndex((r) => {
      const rest = [...r];
      return need.every((v) => {
        const k = rest.indexOf(v);
        if (k >= 0) rest.splice(k, 1);
        return k >= 0;
      });
    });
    if (i < 0) return `Rows count correct, kani values veru ga unnayi. Ee columns unnaya chudandi: ${want.columns.join(", ")}.`;
    left.splice(i, 1);
  }
  return null;
}

# 30 Days of Python

> **Namaskaram Students!**
> Ee 30 days lo manam Python ni **zero nunchi** simple Tenglish lo nerchukuntam. Roju ki **50 minutes** chalu.
> Prathi roju: **concept → example → output → common mistakes → practice (answers tho)**.
> Chadivithe artham ayinattu anipisthundi. **Type chesthene nijam ga vasthundi.**


## Table of Contents

| Phase | Days | Topics |
|---|---|---|
| **Phase 1** | Days 1–7 | Basics: variables, input, conditions, loops |
| **Phase 2** | Days 8–14 | Lists, strings, dictionaries, functions |
| **Phase 3** | Days 15–21 | Errors, files, modules, classes, CSV & JSON |
| **Phase 4** | Days 22–30 | 3 projects + GitHub |

**Roju 50 minutes ela split cheyali:**

| Time | Em cheyali |
|---|---|
| **10 min** | Ninnati code ni chudakunda malli rayandi |
| **15 min** | Ivvalti lesson chadivi, prathi example type cheyandi |
| **20 min** | Practice questions. Mundu meeru try cheyandi, tarvathe answer chudandi |
| **5 min** | File save chesi, ivvala chesina oka mistake ni note cheyandi |

**Ee course ela vadali:**
- Code block kindha **output** block unte, mee output kuda ade ravali. Rakapothe spelling, spaces, brackets check cheyandi
- Copy-paste cheyakandi. Type chesinappude mistakes vasthayi, mistakes nunche nerchukuntaru
- Oka roju miss ayithe, next day akkadi nunche continue cheyandi. Day 1 nunchi restart avasaram ledu

> **Important:** Ee course tho Python basics strong avuthayi, 3 small projects ready avuthayi. Kani 30 days lo expert avvaru, idi okkate job teppinchadu. Idi first step matrame.


# PHASE 1 — Python Basics


## Day 1 — Setup, print() & Variables

Ivvala Python install chesi, mana first program run cheddam.


### 1. Python ante Emi?

**Python** = computer ki instructions ivvadaniki vade programming language. English ki daggaraga untundi, anduke beginners ki easy.

Python ni ekkada vadatharu? Data analysis, automation, web backends, AI/ML, testing, IoT. Anni okesari nerchukovalsina pani ledu. Mundu basics.


### 2. Setup (Okka Sari Chesthe Chalu)

**Laptop unte:**

1. [python.org/downloads](https://www.python.org/downloads/) nunchi Python install cheyandi. Windows installer lo **Add python.exe to PATH** option tick cheyandi.
2. [VS Code](https://code.visualstudio.com/) install chesi, andulo Microsoft **Python extension** add cheyandi.
3. `python-30-days` ane folder create chesi, VS Code lo open cheyandi.
4. Terminal open chesi idi type cheyandi. Version number vasthe setup ayipoyindi:

```bash
python --version
```

Mac / Linux lo `python3 --version` try cheyandi.

**Laptop lekapothe:** phone browser lo [Google Colab](https://colab.research.google.com/) open chesi, new notebook create chesi code run cheyochu. Google account kavali.

> **Tip:** Windows lo `python` type chesthe "not found" vasthe, chala sarlu PATH option miss ayi untundi. Installer malli run chesi, aa option tick cheyandi.


### 3. First Program

`day01.py` ane file create chesi idi type cheyandi:

```python
print("Namaskaram!")
print("Nenu Python nerchukuntunna")
```

```output
Namaskaram!
Nenu Python nerchukuntunna
```

Run cheyadaniki terminal lo `python day01.py` type cheyandi, leda VS Code lo Run button click cheyandi.

- `print()` = brackets lo unnadi screen meeda chupisthundi
- Text ni eppudu quotes lo pettali: `"text"` leda `'text'`. Deenni **string** antaru


### 4. Variables

**Variable** = value ki oka peru. Hostel lo steel dabba meeda "Sugar" ani label vesinattu.

```python
name = "Ravi"
branch = "ECE"
year = 2

print(name)
print(name, "is in", branch, "year", year)
```

```output
Ravi
Ravi is in ECE year 2
```

`=` ante "equal" kaadu. **Right side value ni left side peru lo pettu** ani artham. Anduke value ni tarvatha marchochu:

```python
year = 2
year = 3
print(year)
```

```output
3
```

**Variable peru rules:**

| Rule | Correct | Tappu |
|---|---|---|
| Number tho start avvakudadu | `mark1` | `1mark` |
| Spaces undakudadu | `total_marks` | `total marks` |
| Capital / small different | `name` and `Name` veru veru | |
| Python keywords vadakudadu | `class_name` | `class` |


### 5. Comments

`#` tarvatha unnadi Python run cheyadu. Adi manushula kosam.

```python
# Student details
name = "Ravi"   # mee peru ikkada pettandi
print(name)
```

```output
Ravi
```


### 6. Common Mistakes

Quotes marchipothe Python daanni variable anukuntundi:

```python
print(Ravi)
```

```error
NameError: name 'Ravi' is not defined
```

**Error message lo last line mundu chadavandi.** `NameError` ante "ee peru naaku teliyadu" ani.


### Day 1 Practice

1. Mee peru, college branch, year ni 3 variables lo petti, okka line lo print cheyandi.
2. `a = 5`, `b = 10` pettandi. Rendu values ni swap chesi print cheyandi.
3. Kindha output ravali, kani okke `print()` vadali: `Python` next line lo `Day 1`. Hint: `\n` ante new line.

**Answers:**

```python
# 1
name = "Sita"
branch = "CSE"
year = 1
print(name, branch, year)

# 2
a = 5
b = 10
a, b = b, a
print(a, b)

# 3
print("Python\nDay 1")
```

```output
Sita CSE 1
10 5
Python
Day 1
```

**Ivvala ayipoyindi ante:** notes chudakunda oka variable create chesi print cheyagalagali.

> **Next Day (Day 2):** User nunchi input teesukuni, numbers and text madhya difference chuddam.


---


## Day 2 — Data Types & input()

Ninna values manam code lo pettam. Ivvala program run ayyetappudu **user ni adugudam**.


### 1. 4 Main Data Types

| Type | Emiti | Example |
|---|---|---|
| `int` | Whole number | `75` |
| `float` | Decimal number | `8.2` |
| `str` | Text | `"ECE"` |
| `bool` | True leda False | `True` |

`type()` tho eh type o chudochu:

```python
print(type(75))
print(type(8.2))
print(type("75"))
print(type(True))
```

```output
<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
```

Chudandi: `75` number, kani `"75"` text. **Quotes unte adi text**, lopala number unna sare.


### 2. input() — User ni Adagadam

```python
name = input("Mee peru: ")
print("Hello", name)
```

```output
Mee peru: Ravi
Hello Ravi
```

`input()` line daggara program aagi, user type chesi Enter kottevaraku wait chesthundi.


### 3. Andaru Chese Mistake: input() Eppudu Text Isthundi

```python
a = input("First number: ")
b = input("Second number: ")
print(a + b)
```

```output
First number: 10
Second number: 20
1020
```

30 raavali kada? `input()` **eppudu string** isthundi. Strings ni `+` chesthe pakka pakkana athukkuntayi: `"10" + "20"` = `"1020"`.

Fix: number ga convert cheyandi.

```python
a = int(input("First number: "))
b = int(input("Second number: "))
print(a + b)
```

```output
First number: 10
Second number: 20
30
```

Lopala nunchi bayataki chadavandi: mundu `input()` text teesukuntundi, tarvatha `int()` daanni number chesthundi.


### 4. Type Conversion

| Function | Pani | Example |
|---|---|---|
| `int()` | Whole number ga | `int("25")` → `25` |
| `float()` | Decimal ga | `float("8.2")` → `8.2` |
| `str()` | Text ga | `str(25)` → `"25"` |

```python
print(int(8.9))
print(float("8.2") + 1)
```

```output
8
9.2
```

> **Note:** `int(8.9)` round cheyadu, decimal part ni **cut** chesthundi. Round kavali ante `round(8.9)` vadandi.


### 5. Common Mistakes

Text ni number ga marchalekapothe:

```python
age = int("twenty")
```

```error
ValueError: invalid literal for int() with base 10: 'twenty'
```

Text + number direct ga kalapalemu:

```python
marks = 75
print("Marks: " + marks)
```

```error
TypeError: can only concatenate str (not "int") to str
```

Fix: `print("Marks:", marks)` leda repu nerchukune f-string.


### Day 2 Practice

1. User ni birth year adigi, 2027 lo vaalla age print cheyandi.
2. Rendu decimal numbers teesukuni average print cheyandi.
3. Idi enti output? Mundu guess cheyandi: `print("5" * 3)` and `print(5 * 3)`

**Answer 1:**

```python
birth_year = int(input("Birth year: "))
print("Age:", 2027 - birth_year)
```

```output
Birth year: 2006
Age: 21
```

**Answer 2:**

```python
a = float(input("First: "))
b = float(input("Second: "))
print("Average:", (a + b) / 2)
```

```output
First: 7.5
Second: 8.5
Average: 8.0
```

**Answer 3:**

```python
print("5" * 3)
print(5 * 3)
```

```output
555
15
```

Text ni 3 tho multiply chesthe 3 sarlu repeat avuthundi.

**Ivvala ayipoyindi ante:** `input()` ki `int()` enduku kavalo friend ki cheppagalagali.

> **Next Day (Day 3):** Calculations and output ni neat ga chupinche f-strings.


---


## Day 3 — Operators & f-strings

Ivvala calculator laaga Python vadudam, tarvatha output ni neat ga chupiddam.


### 1. Math Operators

```python
a = 17
b = 5

print(a + b)
print(a - b)
print(a * b)
print(a / b)
print(a // b)
print(a % b)
print(a ** 2)
```

```output
22
12
85
3.4
3
2
289
```

| Operator | Peru | Ekkada useful |
|---|---|---|
| `/` | Division | Eppudu decimal isthundi |
| `//` | Floor division | Enni full groups vasthayi |
| `%` | Remainder | Even/odd, last digit |
| `**` | Power | Square, cube |


### 2. % and // — Chinna Operators, Pedda Use

130 minutes ante enni hours, enni minutes?

```python
total = 130
hours = total // 60
minutes = total % 60
print(hours, "hours", minutes, "minutes")
```

```output
2 hours 10 minutes
```

**Even / odd:** `n % 2` 0 ayithe even. **Last digit:** `n % 10`. Ee rendu chala coding questions lo vasthayi.


### 3. Order: BODMAS Ikkada Kuda

```python
print(2 + 3 * 4)
print((2 + 3) * 4)
```

```output
14
20
```

Doubt unte brackets pettandi. Chadavadaniki kuda clear ga untundi.


### 4. f-strings — Text lo Variables Pettadam

Quotes mundu `f` petti, `{ }` lo variable rayandi:

```python
name = "Ravi"
marks = 412
total = 500
percent = marks / total * 100

print(f"{name} scored {marks}/{total}")
print(f"Percentage: {percent:.2f}%")
```

```output
Ravi scored 412/500
Percentage: 82.40%
```

`:.2f` ante decimal tarvatha **2 digits** matrame chupinchu.


### 5. Comparison Operators

Ivi eppudu `True` leda `False` isthayi. Repu `if` lo ive vadatham.

```python
marks = 60
print(marks > 40)
print(marks == 100)
print(marks != 100)
```

```output
True
False
True
```

> **Important:** `=` value pettadaniki. `==` rendu same aa ani adagadaniki. Ee rendu kalipesthe chala bugs vasthayi.


### 6. Common Mistakes

`f` marchipothe error raadu, kani output tappu vasthundi:

```python
name = "Ravi"
print("Hello {name}")
```

```output
Hello {name}
```


### Day 3 Practice

1. Simple interest calculator: `P * T * R / 100`. Principal, time, rate user nunchi teesukondi.
2. Seconds teesukuni, minutes and seconds lo chupinchandi. (`200` → `3 min 20 sec`)
3. Oka 3-digit number digits sum kanukkondi, loop lekunda. Hint: `% 10` and `// 10`.

**Answer 1:**

```python
p = float(input("Principal: "))
t = float(input("Years: "))
r = float(input("Rate: "))
print(f"Interest: {p * t * r / 100:.2f}")
```

```output
Principal: 10000
Years: 2
Rate: 7.5
Interest: 1500.00
```

**Answer 2:**

```python
s = int(input("Seconds: "))
print(f"{s // 60} min {s % 60} sec")
```

```output
Seconds: 200
3 min 20 sec
```

**Answer 3:**

```python
n = 374
last = n % 10
middle = n // 10 % 10
first = n // 100
print(first + middle + last)
```

```output
14
```

**Ivvala ayipoyindi ante:** `17 % 5` enta, enduku ani chudakunda cheppagalagali.

> **Next Day (Day 4):** Program ki decision teesukovadam nerpiddam: `if`, `elif`, `else`.


---


## Day 4 — Conditions: if, elif, else

Ippativaraku code prathi line run ayyindi. Ivvala **condition batti** konni lines matrame run chesela cheddam.


### 1. if and else

```python
marks = 35

if marks >= 40:
    print("Pass")
else:
    print("Fail")

print("Done")
```

```output
Fail
Done
```

Rendu vishayalu gurthupettukondi:
- Line chivara **colon** `:` undali
- Lopala line ki **4 spaces** undali (Tab nokkithe VS Code pedthundi)

Ee spaces ni **indentation** antaru. Python lo idi decoration kaadu: eh line `if` lopala undo Python ki cheppedi ide. `print("Done")` bayata undi kabatti eppudu run avuthundi.


### 2. elif — Rendu Kanna Ekkuva Options

```python
marks = 78

if marks >= 90:
    print("Grade A")
elif marks >= 75:
    print("Grade B")
elif marks >= 40:
    print("Grade C")
else:
    print("Fail")
```

```output
Grade B
```

Python paina nunchi kindaki check chesthundi. **First True ayina daggara aagipothundi.** 78 kuda `>= 40` kani akkadiki velladu.


### 3. Order Enduku Important?

```python
marks = 95

if marks >= 40:
    print("Grade C")
elif marks >= 90:
    print("Grade A")
```

```output
Grade C
```

95 vachina Grade C! Enduku ante first condition ye True ayipoyindi. **Pedda condition (strict) mundu pettandi.**


### 4. and, or, not

```python
attendance = 80
marks = 35

if attendance >= 75 and marks >= 40:
    print("Clear")
else:
    print("Not clear")

if attendance >= 75 or marks >= 40:
    print("At least one is ok")
```

```output
Not clear
At least one is ok
```

| Operator | Eppudu True |
|---|---|
| `and` | Rendu True ayithe |
| `or` | Okkati True ayina chalu |
| `not` | Condition False ayithe |


### 5. Common Mistakes

`if` lo `=` vadithe:

```python
marks = 40
if marks = 40:
    print("Border")
```

```error
SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?
```

Indentation marchipothe:

```python
marks = 50
if marks >= 40:
print("Pass")
```

```error
IndentationError: expected an indented block after 'if' statement on line 2
```

Python eh line lo problem undo kuda cheppindi. **Error ni bayapadakunda chadavandi.**


### Day 4 Practice

1. Number teesukuni even aa odd aa cheppandi.
2. 3 numbers lo peddadi kanukkondi. `max()` vadakandi.
3. Leap year check: 4 tho divide avvali, kani 100 tho avvakudadu. Leda 400 tho divide avvali.

**Answer 1:**

```python
n = int(input("Number: "))
if n % 2 == 0:
    print("Even")
else:
    print("Odd")
```

```output
Number: 7
Odd
```

**Answer 2:**

```python
a, b, c = 12, 45, 30

if a >= b and a >= c:
    print(a)
elif b >= c:
    print(b)
else:
    print(c)
```

```output
45
```

**Answer 3:**

```python
year = int(input("Year: "))
if (year % 4 == 0 and year % 100 != 0) or year % 400 == 0:
    print("Leap year")
else:
    print("Not a leap year")
```

```output
Year: 1900
Not a leap year
```

**Ivvala ayipoyindi ante:** marks to grade program ni chudakunda rayagalagali.

> **Next Day (Day 5):** Okate pani 100 sarlu cheyali ante 100 lines rayala? Avasaram ledu. Loops!


---


## Day 5 — for Loops & range()

**Loop** = oka pani ni repeat cheyadam. Placement coding questions lo chala varaku loops tho ne start avuthayi. Ivvala konchem slow ga, clear ga nerchukondi.


### 1. First Loop

```python
for i in range(5):
    print(i)
```

```output
0
1
2
3
4
```

`range(5)` ante 0 nunchi **5 varaku kaadu, 4 varaku**. Total 5 numbers. Prathi round lo `i` ki next value vasthundi.


### 2. range() 3 Styles

| Code | Values |
|---|---|
| `range(5)` | 0, 1, 2, 3, 4 |
| `range(1, 6)` | 1, 2, 3, 4, 5 |
| `range(1, 10, 2)` | 1, 3, 5, 7, 9 |
| `range(5, 0, -1)` | 5, 4, 3, 2, 1 |

Rule okkate: **start include, stop include kaadu**.


### 3. Multiplication Table

```python
n = 7
for i in range(1, 6):
    print(f"{n} x {i} = {n * i}")
```

```output
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
```


### 4. Accumulator Pattern — Idi Baaga Nerchukondi

1 nunchi 5 varaku sum:

```python
total = 0
for i in range(1, 6):
    total = total + i
print(total)
```

```output
15
```

**Dry run** (paper meeda cheyandi):

| Round | `i` | `total` mundu | `total` tarvatha |
|---|---|---|---|
| 1 | 1 | 0 | 1 |
| 2 | 2 | 1 | 3 |
| 3 | 3 | 3 | 6 |
| 4 | 4 | 6 | 10 |
| 5 | 5 | 10 | 15 |

Pattern: **loop mundu start value, loop lopala update, loop bayata print.** Sum, count, maximum anni ide pattern.

`total = total + i` ni short ga `total += i` ani rayochu.


### 5. Loop + if

1 nunchi 20 lo 3 tho divide ayyevi enni?

```python
count = 0
for i in range(1, 21):
    if i % 3 == 0:
        count += 1
print("Count:", count)
```

```output
Count: 6
```


### 6. String Meeda Loop

```python
for letter in "ECE":
    print(letter)
```

```output
E
C
E
```


### 7. Nested Loop

Loop lopala inko loop. Bayati loop okka sari tirige lopu, lopali loop motham tiruguthundi.

```python
for row in range(1, 5):
    for col in range(row):
        print("*", end=" ")
    print()
```

```output
* 
* * 
* * * 
* * * * 
```

`end=" "` ante next line ki vellakunda pakkane print cheyyi. Khali `print()` next line ki teesukelthundi.


### 8. Common Mistakes

- `range(1, 5)` lo 5 vasthundi anukovadam. Raadu. 5 kavali ante `range(1, 6)`
- `total = 0` ni loop **lopala** pettadam. Prathi round lo malli 0 ayipothundi
- `print(total)` ni loop lopala pettadam. Prathi round lo print avuthundi


### Day 5 Practice

1. User ichina `n` ki factorial kanukkondi. (`5` → `120`)
2. 1 nunchi 50 lo even numbers sum.
3. Number `n` prime aa kaada cheppandi.

**Answer 1:**

```python
n = int(input("n: "))
result = 1
for i in range(1, n + 1):
    result *= i
print(result)
```

```output
n: 5
120
```

**Answer 2:**

```python
total = 0
for i in range(2, 51, 2):
    total += i
print(total)
```

```output
650
```

**Answer 3:**

```python
n = 29
factors = 0
for i in range(1, n + 1):
    if n % i == 0:
        factors += 1

if factors == 2:
    print("Prime")
else:
    print("Not prime")
```

```output
Prime
```

Prime ante sarigga 2 factors: 1 and adhe number.

**Ivvala ayipoyindi ante:** 1 nunchi N sum code raasi, daani dry run table paper meeda veyagalagali.

> **Next Day (Day 6):** Enni sarlu repeat avvalo mundu teliyakapothe? `while` loop.


---


## Day 6 — while, break & continue


### 1. while Loop

`for` = enni sarlu telusu. `while` = **condition True unnanta varaku**.

```python
count = 3
while count > 0:
    print(count)
    count -= 1
print("Start!")
```

```output
3
2
1
Start!
```

While loop ki 3 parts undali:
1. Start value (`count = 3`)
2. Condition (`count > 0`)
3. Update (`count -= 1`)

> **Caution:** Update marchipothe loop eppatiki aagadu (infinite loop). Appudu terminal lo **Ctrl + C** nokki aapandi.


### 2. Digits tho Aadukovadam

Number digits sum. Day 3 lo loop lekunda chesam, ippudu enni digits unna panichesthundi:

```python
n = 5274
total = 0
while n > 0:
    total += n % 10
    n = n // 10
print(total)
```

```output
18
```

| `n` | `n % 10` | `total` |
|---|---|---|
| 5274 | 4 | 4 |
| 527 | 7 | 11 |
| 52 | 2 | 13 |
| 5 | 5 | 18 |


### 3. break — Loop ni Madhyalo Aapadam

```python
while True:
    text = input("Type something (q to quit): ")
    if text == "q":
        break
    print("You typed:", text)
print("Bye")
```

```output
Type something (q to quit): hello
You typed: hello
Type something (q to quit): q
Bye
```

`while True` + `break` = menu programs lo chala common. Day 24 project lo ide vadatham.


### 4. continue — Ee Round Skip

```python
for i in range(1, 7):
    if i == 4:
        continue
    print(i, end=" ")
```

```output
1 2 3 5 6 
```


### 5. Mini Project: Number Guessing Game

`random` module gurinchi Day 17 lo vivaranga chuddam. Ippatiki `randint(1, 50)` 1 nunchi 50 lo oka number isthundi ani telisthe chalu.

```python
import random

secret = random.randint(1, 50)
tries = 0

while True:
    guess = int(input("Guess (1-50): "))
    tries += 1
    if guess < secret:
        print("Too low")
    elif guess > secret:
        print("Too high")
    else:
        print(f"Correct! {tries} tries")
        break
```

Type chesi aadandi. Tarvatha **meere marchandi**: 7 tries matrame ivvandi, daatithe "Game over" ani secret number chupinchandi.


### 6. Common Mistakes

- `while` lo update line marchipovadam → infinite loop
- `while guess != secret` ani raasi, `guess` ni mundu create cheyakapovadam → `NameError`
- `break` ni `if` bayata pettadam → first round lone aagipothundi


### Day 6 Practice

1. Number ni reverse cheyandi: `1234` → `4321`.
2. Correct password vacche varaku adugutune undandi. Password `python123`.
3. Fibonacci: 50 kanna thakkuva unna numbers print cheyandi: `0 1 1 2 3 5 8 13 21 34`.

**Answer 1:**

```python
n = 1234
rev = 0
while n > 0:
    rev = rev * 10 + n % 10
    n //= 10
print(rev)
```

```output
4321
```

**Answer 2:**

```python
password = input("Password: ")
while password != "python123":
    print("Wrong, try again")
    password = input("Password: ")
print("Welcome")
```

```output
Password: abc
Wrong, try again
Password: python123
Welcome
```

**Answer 3:**

```python
a, b = 0, 1
while a < 50:
    print(a, end=" ")
    a, b = b, a + b
```

```output
0 1 1 2 3 5 8 13 21 34 
```

**Ivvala ayipoyindi ante:** `for` eppudu, `while` eppudu vadalo okka sentence lo cheppagalagali.

> **Next Day (Day 7):** Kotha topic ledu. Ee week antha nijam ga vachinda leda test cheddam.


---


## Day 7 — Revision & Self-Test 1

Ivvala **kotha topic ledu**. Ee roju skip cheyakandi: revision lekapothe Week 2 kashtam avuthundi.


### 1. 50 Minutes Plan

| Time | Pani |
|---|---|
| 10 min | Kindha quick questions ki answers paper meeda rayandi |
| 30 min | 4 programs, notes chudakunda |
| 10 min | Raani topic ki velli, aa day examples malli type cheyandi |


### 2. Quick Questions

1. `input()` eh type isthundi?
2. `10 / 2` output `5` aa `5.0` aa?
3. `range(2, 10, 3)` values enti?
4. `break` and `continue` difference?
5. `=` and `==` difference?

**Answers:** 1. `str`. 2. `5.0`. 3. 2, 5, 8. 4. `break` loop motham aaputhundi, `continue` ee round matrame skip chesthundi. 5. `=` value pedthundi, `==` compare chesthundi.


### 3. Program 1 — Bill Calculator

Units teesukuni bill lekkinchandi. Ivi practice kosam pettina rates matrame: first 100 units ki 2 per unit, 100 daatina units ki 5 per unit.

```python
units = int(input("Units: "))
if units <= 100:
    bill = units * 2
else:
    bill = 100 * 2 + (units - 100) * 5
print("Bill:", bill)
```

```output
Units: 150
Bill: 450
```


### 4. Program 2 — FizzBuzz

1 nunchi 15: 3 multiples ki `Fizz`, 5 multiples ki `Buzz`, rendu ayithe `FizzBuzz`.

```python
for i in range(1, 16):
    if i % 15 == 0:
        print("FizzBuzz", end=" ")
    elif i % 3 == 0:
        print("Fizz", end=" ")
    elif i % 5 == 0:
        print("Buzz", end=" ")
    else:
        print(i, end=" ")
```

```output
1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz 
```

`i % 15` ni mundu enduku check chesam? Day 4 lo chusina order rule gurthu techukondi.


### 5. Program 3 — Palindrome Number

`121` ni reverse chesina `121`. Idi palindrome.

```python
n = int(input("Number: "))
original = n
rev = 0
while n > 0:
    rev = rev * 10 + n % 10
    n //= 10

if rev == original:
    print("Palindrome")
else:
    print("Not a palindrome")
```

```output
Number: 121
Palindrome
```


### 6. Program 4 — Average of N Numbers

```python
n = int(input("How many: "))
total = 0
for i in range(n):
    total += float(input(f"Number {i + 1}: "))
print(f"Average: {total / n:.1f}")
```

```output
How many: 3
Number 1: 10
Number 2: 20
Number 3: 33
Average: 21.0
```


### 7. Mee Score Batti Em Cheyali

| Chudakunda chesina programs | Next step |
|---|---|
| 3 or 4 | Day 8 ki vellandi |
| 2 | Raani rendu ivvale malli rayandi, repu Day 8 |
| 0 or 1 | Day 4, 5, 6 inko sari cheyandi. 3 days late ayina parledu |

> **Next Day (Day 8):** Okka variable lo 60 mandi marks. Lists!


---


# PHASE 2 — Collections & Functions


## Day 8 — Lists

60 students marks store cheyali ante `marks1`, `marks2`... `marks60` ani rayala? Ledu. **Okka list chalu.**


### 1. List ante Emi?

**List** = values ni order lo pettukune container. Train lo coaches laaga: prathi coach ki number untundi.

```python
marks = [72, 45, 90, 38]

print(marks)
print(marks[0])
print(marks[2])
print(marks[-1])
print(len(marks))
```

```output
[72, 45, 90, 38]
72
90
38
4
```

| Value | 72 | 45 | 90 | 38 |
|---|---|---|---|---|
| Index | 0 | 1 | 2 | 3 |
| Negative index | -4 | -3 | -2 | -1 |

**Index 0 nunchi start avuthundi.** `-1` ante last item.


### 2. Value Marchadam & Add Cheyadam

```python
marks = [72, 45, 90]
marks[1] = 50
marks.append(66)
print(marks)
```

```output
[72, 50, 90, 66]
```


### 3. List Meeda Loop

```python
marks = [72, 45, 90, 38]

for m in marks:
    if m >= 40:
        print(m, "Pass")
    else:
        print(m, "Fail")
```

```output
72 Pass
45 Pass
90 Pass
38 Fail
```

Index kuda kavali ante `enumerate()`:

```python
names = ["Ravi", "Sita", "Kiran"]
for i, name in enumerate(names, start=1):
    print(i, name)
```

```output
1 Ravi
2 Sita
3 Kiran
```


### 4. Largest Number — max() Lekunda

Day 5 lo accumulator pattern gurthunda? Adhe idea:

```python
marks = [72, 45, 90, 38]
largest = marks[0]

for m in marks:
    if m > largest:
        largest = m

print(largest)
```

```output
90
```

First item ne peddadi anukuni start chesi, inka peddadi kanipisthe marchuthunnam. Interview lo "max() vadakunda" ani adigithe idi rayandi.

Daily pani ki built-ins vadandi: `max(marks)`, `min(marks)`, `sum(marks)`, `sorted(marks)`.


### 5. in — List lo Unda?

```python
names = ["Ravi", "Sita", "Kiran"]
print("Sita" in names)
print("Anil" in names)
```

```output
True
False
```


### 6. Common Mistakes

4 items unna list lo index 4 ledu (0, 1, 2, 3 matrame):

```python
marks = [72, 45, 90, 38]
print(marks[4])
```

```error
IndexError: list index out of range
```


### Day 8 Practice

1. List lo 40 kanna thakkuva marks enni unnayo count cheyandi.
2. User nunchi 3 names teesukuni list lo petti print cheyandi.
3. List lo **second largest** number kanukkondi, sort cheyakunda.

**Answer 1:**

```python
marks = [72, 35, 90, 38, 41]
count = 0
for m in marks:
    if m < 40:
        count += 1
print(count)
```

```output
2
```

**Answer 2:**

```python
names = []
for i in range(3):
    names.append(input("Name: "))
print(names)
```

```output
Name: Ravi
Name: Sita
Name: Kiran
['Ravi', 'Sita', 'Kiran']
```

**Answer 3:**

```python
nums = [12, 45, 7, 38]
first = second = float("-inf")

for n in nums:
    if n > first:
        second = first
        first = n
    elif n > second and n != first:
        second = n

print(second)
```

```output
38
```

`float("-inf")` ante anni numbers kanna chinnadi. Anduke start value ga safe.

**Ivvala ayipoyindi ante:** `max()` lekunda largest number code rayagalagali.

> **Next Day (Day 9):** Lists ni cut cheyadam, sort cheyadam, and oka tricky copy bug.


---


## Day 9 — List Methods & Slicing


### 1. Important Methods

```python
langs = ["C", "Java", "Python"]

langs.append("Go")
langs.insert(1, "C++")
print(langs)

langs.remove("Java")
last = langs.pop()
print(langs)
print("Removed:", last)
```

```output
['C', 'C++', 'Java', 'Python', 'Go']
['C', 'C++', 'Python']
Removed: Go
```

| Method | Pani |
|---|---|
| `append(x)` | Chivara add |
| `insert(i, x)` | `i` position lo add |
| `remove(x)` | First `x` ni teesesthundi |
| `pop()` | Last item teesi, daanni return chesthundi |
| `sort()` | List ne sort chesthundi |
| `count(x)` | `x` enni sarlu undi |


### 2. sort() vs sorted()

```python
marks = [72, 45, 90]

new_list = sorted(marks)
print(marks, new_list)

marks.sort(reverse=True)
print(marks)
```

```output
[72, 45, 90] [45, 72, 90]
[90, 72, 45]
```

- `sorted(marks)` → **kotha list** isthundi, original safe
- `marks.sort()` → original ne marchuthundi, `None` isthundi

Anduke `marks = marks.sort()` ani rayakandi. Mee list poyi `None` migulutundi.


### 3. Slicing — List lo Mukka

`list[start:stop]`. `range()` laage: start include, stop include kaadu.

```python
nums = [10, 20, 30, 40, 50]

print(nums[1:4])
print(nums[:2])
print(nums[3:])
print(nums[-2:])
print(nums[::-1])
```

```output
[20, 30, 40]
[10, 20]
[40, 50]
[40, 50]
[50, 40, 30, 20, 10]
```

`[::-1]` ante reverse. Strings meeda kuda panichesthundi.


### 4. Tricky Bug: Copy Avvaledu!

```python
a = [1, 2, 3]
b = a
b.append(4)
print(a)
```

```output
[1, 2, 3, 4]
```

`b` lo add chesthe `a` kuda enduku marindi? `b = a` **copy cheyadu**. Rendu perlu okate list ki. Oke intiki rendu name boards laaga.

Nijamaina copy kavali ante:

```python
a = [1, 2, 3]
b = a.copy()
b.append(4)
print(a, b)
```

```output
[1, 2, 3] [1, 2, 3, 4]
```


### 5. Duplicates Teeseyadam

```python
nums = [3, 1, 3, 2, 1]
unique = []

for n in nums:
    if n not in unique:
        unique.append(n)

print(unique)
```

```output
[3, 1, 2]
```


### 6. Common Mistakes

Loop tirugutunnappudu adhe list nunchi remove chesthe items skip avuthayi:

```python
nums = [2, 4, 6, 7]
for n in nums:
    if n % 2 == 0:
        nums.remove(n)
print(nums)
```

```output
[4, 7]
```

4 migilipoyindi! Fix: kavalsinavi **kotha list** lo pettukondi.

```python
nums = [2, 4, 6, 7]
odds = []
for n in nums:
    if n % 2 != 0:
        odds.append(n)
print(odds)
```

```output
[7]
```


### Day 9 Practice

1. List lo top 3 marks print cheyandi.
2. `[1, 2, 3, 4, 5]` ni slicing lekunda reverse cheyandi.
3. List ni 1 position right ki rotate cheyandi: `[1, 2, 3, 4]` → `[4, 1, 2, 3]`.

**Answers:**

```python
# 1
marks = [56, 91, 78, 83, 60]
print(sorted(marks, reverse=True)[:3])

# 2
nums = [1, 2, 3, 4, 5]
rev = []
for n in nums:
    rev.insert(0, n)
print(rev)

# 3
nums = [1, 2, 3, 4]
print(nums[-1:] + nums[:-1])
```

```output
[91, 83, 78]
[5, 4, 3, 2, 1]
[4, 1, 2, 3]
```

**Ivvala ayipoyindi ante:** `b = a` enduku copy kaado cheppagalagali.

> **Next Day (Day 10):** Strings: interviews lo ekkuva adige topic lo okati.


---


## Day 10 — Strings in Depth


### 1. String Kuda List Laage

```python
word = "python"

print(word[0])
print(word[-1])
print(word[0:3])
print(word[::-1])
print(len(word))
```

```output
p
n
pyt
nohtyp
6
```

Kani oka difference: string ni **marchalemu** (immutable).

```python
word = "python"
word[0] = "P"
```

```error
TypeError: 'str' object does not support item assignment
```

Marchali ante kotha string create cheyali: `word = "P" + word[1:]`


### 2. Useful Methods

```python
text = "  Hello World  "

print(text.strip())
print(text.strip().lower())
print(text.strip().upper())
print(text.strip().replace("World", "Python"))
```

```output
Hello World
hello world
HELLO WORLD
Hello Python
```

> **Important:** Ee methods original ni marchavu, **kotha string isthayi**. Save cheyali ante `text = text.strip()` ani rayali.

User input meeda `.strip().lower()` alavaatu chesukondi. User `" YES "` type chesina `"yes"` tho compare avuthundi.


### 3. split() and join()

```python
line = "ravi,sita,kiran"
names = line.split(",")
print(names)

print(" | ".join(names))
```

```output
['ravi', 'sita', 'kiran']
ravi | sita | kiran
```

- `split()` = string → list
- `join()` = list → string


### 4. Characters Check Cheyadam

```python
password = "Python30"

digits = 0
for ch in password:
    if ch.isdigit():
        digits += 1

print("Digits:", digits)
print(password.isalpha())
print(password.startswith("Py"))
```

```output
Digits: 2
False
True
```


### 5. Palindrome — Interview Classic

```python
text = input("Word: ").strip().lower()

if text == text[::-1]:
    print("Palindrome")
else:
    print("Not a palindrome")
```

```output
Word: Madam
Palindrome
```


### 6. Common Mistakes

```python
name = "ravi"
name.upper()
print(name)
```

```output
ravi
```

Result ni save cheyaledu. `name = name.upper()` kavali.


### Day 10 Practice

1. Sentence lo vowels enni unnayo count cheyandi.
2. Sentence lo longest word kanukkondi.
3. Rendu words **anagrams** aa? (`listen`, `silent`: adhe letters, veru order.)

**Answers:**

```python
# 1
text = "Engineering student"
count = 0
for ch in text.lower():
    if ch in "aeiou":
        count += 1
print(count)

# 2
sentence = "practice makes coding easier"
longest = ""
for word in sentence.split():
    if len(word) > len(longest):
        longest = word
print(longest)

# 3
a, b = "listen", "silent"
print(sorted(a) == sorted(b))
```

```output
7
practice
True
```

**Ivvala ayipoyindi ante:** `split()` and `join()` ki okkokka example chudakunda rayagalagali.

> **Next Day (Day 11):** Tuples and sets: chinna topics, kani correct place lo chala useful.


---


## Day 11 — Tuples & Sets


### 1. Tuple = Marchaleni List

```python
point = (17, 78)
print(point[0])

lat, lon = point
print(lat, lon)
```

```output
17
17 78
```

Marchadaniki try chesthe:

```python
point = (17, 78)
point[0] = 20
```

```error
TypeError: 'tuple' object does not support item assignment
```

**Eppudu vadali?** Marakudani values ki: date of birth, coordinates, `(name, roll_no)` laanti fixed pairs.

Meeru already tuple vadaru! Day 1 lo `a, b = b, a` swap venaka unnadi ide.


### 2. Set = Duplicates Undani Collection

```python
nums = [3, 1, 3, 2, 1]
unique = set(nums)

print(len(unique))
print(sorted(unique))
```

```output
3
[1, 2, 3]
```

Set ki **order undadu**, index undadu. Order lo kavali ante `sorted()` vadandi.


### 3. Set Operations — Venn Diagram

Python workshop ki vachinavaallu, SQL workshop ki vachinavaallu:

```python
python = {"Ravi", "Sita", "Kiran"}
sql = {"Sita", "Kiran", "Anil"}

print(sorted(python & sql))
print(sorted(python | sql))
print(sorted(python - sql))
```

```output
['Kiran', 'Sita']
['Anil', 'Kiran', 'Ravi', 'Sita']
['Ravi']
```

| Operator | Artham |
|---|---|
| `&` | Renditlo unnavi (common) |
| pipe symbol (Shift + backslash) | Motham andaru |
| `-` | First lo undi, second lo lenivi |


### 4. add() and in

```python
seen = set()
seen.add("Ravi")
seen.add("Ravi")
print(len(seen))
print("Ravi" in seen)
```

```output
1
True
```

Pedda data lo `in` check ki list kanna set chala fast, enduku ante motham vethakakunda direct ga chusthundi.


### 5. Eh Collection Eppudu?

| Kavalsindi | Vadandi |
|---|---|
| Order undali, marchali | `list` |
| Order undali, marakudadu | `tuple` |
| Duplicates vaddu | `set` |
| Peru tho value vethakali | `dict` (repu) |


### 6. Common Mistakes

Khali set ki `{}` vadithe adi set kaadu, dictionary:

```python
print(type({}))
print(type(set()))
```

```output
<class 'dict'>
<class 'set'>
```

Okka item tuple ki comma kavali: `(5,)`. `(5)` ante just number 5.


### Day 11 Practice

1. Rendu lists lo common items: `[1, 2, 3, 4]` and `[3, 4, 5]`.
2. String lo anni characters unique aa? (`"code"` → True, `"hello"` → False)
3. List lo **first repeat ayina** number kanukkondi: `[5, 3, 8, 3, 5]` → `3`.

**Answers:**

```python
# 1
print(sorted(set([1, 2, 3, 4]) & set([3, 4, 5])))

# 2
for word in ["code", "hello"]:
    print(word, len(set(word)) == len(word))

# 3
seen = set()
for n in [5, 3, 8, 3, 5]:
    if n in seen:
        print(n)
        break
    seen.add(n)
```

```output
[3, 4]
code True
hello False
3
```

**Ivvala ayipoyindi ante:** list, tuple, set difference okko sentence lo cheppagalagali.

> **Next Day (Day 12):** Dictionaries: real projects lo prathi chota kanipinche topic.


---


## Day 12 — Dictionaries

Phone contacts lo number ni **peru tho** vethukutharu, "45th contact" ani kaadu. Dictionary kuda anthe.


### 1. Key and Value

```python
student = {
    "name": "Ravi",
    "branch": "ECE",
    "marks": 78,
}

print(student["name"])
student["marks"] = 82
student["year"] = 2
print(student)
```

```output
Ravi
{'name': 'Ravi', 'branch': 'ECE', 'marks': 82, 'year': 2}
```

Left side **key**, right side **value**. Kotha key ki value isthe add avuthundi, unna key ayithe update avuthundi.


### 2. Leni Key Adigithe?

```python
student = {"name": "Ravi"}
print(student["phone"])
```

```error
KeyError: 'phone'
```

Safe way: `.get()`. Key lekapothe default value isthundi.

```python
student = {"name": "Ravi"}
print(student.get("phone"))
print(student.get("phone", "Not given"))
```

```output
None
Not given
```


### 3. Loop

```python
marks = {"Maths": 78, "Physics": 65, "C": 88}

for subject, score in marks.items():
    print(f"{subject}: {score}")

print("Total:", sum(marks.values()))
```

```output
Maths: 78
Physics: 65
C: 88
Total: 231
```

`.keys()` = keys matrame, `.values()` = values matrame, `.items()` = rendu.


### 4. Counting Pattern — Idi Tappakunda Nerchukondi

Prathi letter enni sarlu vachindi?

```python
word = "banana"
counts = {}

for ch in word:
    counts[ch] = counts.get(ch, 0) + 1

print(counts)
```

```output
{'b': 1, 'a': 3, 'n': 2}
```

**Middle line artham:** "Ee letter ki ippativaraku unna count (lekapothe 0) teesuko, 1 kalupu, malli pettu."

Word frequency, votes count, duplicates: anni ide pattern. Coding rounds lo chala useful.


### 5. List of Dictionaries

Real data ila untundi:

```python
students = [
    {"name": "Ravi", "marks": 78},
    {"name": "Sita", "marks": 91},
    {"name": "Kiran", "marks": 36},
]

for s in students:
    if s["marks"] >= 40:
        print(s["name"], s["marks"])
```

```output
Ravi 78
Sita 91
```

Mana Week 4 projects renditlo data ila ne store chesthamu.


### 6. Common Mistakes

- `student.name` ani rayadam. Dictionary ki `student["name"]`
- Same key rendu sarlu pettadam. Last value matrame migulutundi
- Quotes marchipovadam: `student[name]` ante `name` ane variable kosam vethukutundi


### Day 12 Practice

1. Sentence lo prathi word enni sarlu undo count cheyandi.
2. Dictionary lo highest marks vachina student peru kanukkondi.
3. `{"a": 1, "b": 2}` lo keys and values ni swap cheyandi.

**Answers:**

```python
# 1
counts = {}
for w in "code daily and code small".split():
    counts[w] = counts.get(w, 0) + 1
print(counts)

# 2
marks = {"Ravi": 78, "Sita": 91, "Kiran": 36}
top = None
for name in marks:
    if top is None or marks[name] > marks[top]:
        top = name
print(top)

# 3
d = {"a": 1, "b": 2}
swapped = {}
for k, v in d.items():
    swapped[v] = k
print(swapped)
```

```output
{'code': 2, 'daily': 1, 'and': 1, 'small': 1}
Sita
{1: 'a', 2: 'b'}
```

**Ivvala ayipoyindi ante:** letter counting code ni chudakunda rayagalagali.

> **Next Day (Day 13):** Code ni malli malli rayakunda, okka sari raasi eppudaina vadadam: functions.


---


## Day 13 — Functions


### 1. Enduku Functions?

Mixer grinder laaga: lopala ela panichesthundo prathi sari alochincham. Items vestham, result vasthundi.

```python
def greet(name):
    print(f"Hello {name}")

greet("Ravi")
greet("Sita")
```

```output
Hello Ravi
Hello Sita
```

- `def` = function create cheyadam
- `name` = **parameter** (lopaliki vacche value peru)
- `greet("Ravi")` = function **call**. Call cheyakapothe lopali code run avvadu


### 2. return vs print — Andariki Unna Confusion

```python
def add(a, b):
    return a + b

result = add(10, 20)
print(result)
print(add(1, 2) * 10)
```

```output
30
30
```

- `print` = screen meeda **chupisthundi**, anthe
- `return` = value ni **venakki isthundi**, daanni malli vadukovachu

`return` lekapothe em avuthundo chudandi:

```python
def add(a, b):
    print(a + b)

result = add(10, 20)
print(result)
```

```output
30
None
```

Function em return cheyakapothe Python `None` isthundi. **Rule: functions lo lekkinchi return cheyandi, print bayata cheyandi.**


### 3. Default Values

```python
def power(base, exp=2):
    return base ** exp

print(power(5))
print(power(5, 3))
print(power(exp=4, base=2))
```

```output
25
125
16
```


### 4. Rendu Values Return Cheyadam

```python
def min_max(nums):
    return min(nums), max(nums)

low, high = min_max([45, 12, 90])
print(low, high)
```

```output
12 90
```


### 5. return Function ni Akkade Aaputhundi

```python
def is_prime(n):
    if n < 2:
        return False
    for i in range(2, n):
        if n % i == 0:
            return False
    return True

print(is_prime(29))
print(is_prime(30))
```

```output
True
False
```

30 ki `i = 2` lone `return False` ayipoyindi, migatha loop run avvaledu.


### 6. Scope — Lopali Variable Bayata Undadu

```python
def test():
    secret = 10

test()
print(secret)
```

```error
NameError: name 'secret' is not defined
```

Function lopala create chesina variable function lone untundi. Bayata kavali ante `return` cheyandi.


### Day 13 Practice

1. `grade(marks)` function: 75+ "Distinction", 40+ "Pass", lekapothe "Fail" return cheyali.
2. `count_vowels(text)` function.
3. `average(nums)` function. Khali list vasthe `0` return cheyali.

**Answers:**

```python
def grade(marks):
    if marks >= 75:
        return "Distinction"
    if marks >= 40:
        return "Pass"
    return "Fail"

def count_vowels(text):
    count = 0
    for ch in text.lower():
        if ch in "aeiou":
            count += 1
    return count

def average(nums):
    if not nums:
        return 0
    return sum(nums) / len(nums)

print(grade(80), grade(50), grade(20))
print(count_vowels("Engineerudu"))
print(average([10, 20, 30]), average([]))
```

```output
Distinction Pass Fail
6
20.0 0
```

**Ivvala ayipoyindi ante:** `print` and `return` difference ni oka example tho chupinchagalagali.

> **Next Day (Day 14):** Week 2 revision. Rendu weeks lo nerchukunnavi kalipi programs.


---


## Day 14 — Revision & Self-Test 2

Kotha topic ledu. Ivvala programs lo **lists + dictionaries + functions** kalipi vadatham.


### 1. Quick Questions

1. `[1, 2, 3][-1]` enti?
2. `sorted(x)` and `x.sort()` difference?
3. `"a,b".split(",")` output?
4. `d.get("x", 0)` em chesthundi?
5. Function lo `return` lekapothe em vasthundi?

**Answers:** 1. `3`. 2. `sorted` kotha list isthundi, `.sort()` original ni marchuthundi. 3. `['a', 'b']`. 4. Key `x` unte value, lekapothe 0. 5. `None`.


### 2. Program 1 — Class Report

```python
def report(marks):
    passed = []
    failed = []
    for name, score in marks.items():
        if score >= 40:
            passed.append(name)
        else:
            failed.append(name)
    return passed, failed

marks = {"Ravi": 78, "Sita": 91, "Kiran": 36}
passed, failed = report(marks)
print("Passed:", passed)
print("Failed:", failed)
```

```output
Passed: ['Ravi', 'Sita']
Failed: ['Kiran']
```


### 3. Program 2 — Two Sum

List lo eh rendu numbers kalipithe target vasthundo vaati **indexes** ivvandi. Coding practice sites lo chala famous question.

Simple way: prathi pair check cheyadam.

```python
def two_sum(nums, target):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return i, j
    return None

print(two_sum([2, 7, 11, 15], 18))
```

```output
(1, 2)
```

Fast way: chusina numbers ni dictionary lo gurthupettukovadam.

```python
def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        need = target - n
        if need in seen:
            return seen[need], i
        seen[n] = i
    return None

print(two_sum([2, 7, 11, 15], 18))
```

```output
(1, 2)
```

Rendo version okka loop tho aipoyindi. Dictionary power ide.


### 4. Program 3 — First Non-Repeating Letter

```python
def first_unique(text):
    counts = {}
    for ch in text:
        counts[ch] = counts.get(ch, 0) + 1
    for ch in text:
        if counts[ch] == 1:
            return ch
    return None

print(first_unique("aabbcde"))
```

```output
c
```


### 5. Raasina Tarvatha

- Prathi program lo oka line marchi output em avuthundo **mundu guess** chesi, tarvatha run cheyandi
- Raani topic ki velli aa day practice malli cheyandi
- 3 lo 2 programs meere raasthe Week 3 ki ready

> **Next Day (Day 15):** Errors ni bayapadakunda chadavadam, program crash avvakunda chudadam.


---


# PHASE 3 — Writing Real Programs


## Day 15 — Errors, try/except & Debugging

Errors ravadam ante meeru weak ani kaadu. Experienced developers ki kuda roju vasthayi. Difference okkate: vaallu message **chaduvutharu**.


### 1. Traceback Ela Chadavali?

```python
def average(nums):
    return sum(nums) / len(nums)

print(average([]))
```

```error
ZeroDivisionError: division by zero
```

Mee screen meeda inka ekkuva lines kanipisthayi. **Kindha nunchi paiki** chadavandi:

1. **Last line:** em error (`ZeroDivisionError`)
2. **Daani paina:** eh file, eh line number
3. Aa line lo variables values enti ani alochinchandi. Ikkada `len(nums)` 0


### 2. Common Errors List

| Error | Chala sarlu reason |
|---|---|
| `NameError` | Spelling tappu leda variable create cheyaledu |
| `TypeError` | Text + number laanti wrong type mix |
| `ValueError` | `int("abc")` |
| `IndexError` | List lo leni position |
| `KeyError` | Dictionary lo leni key |
| `IndentationError` | Spaces tappu |
| `ModuleNotFoundError` | Module install cheyaledu leda peru tappu |


### 3. try / except — Crash Avvakunda

```python
try:
    age = int(input("Age: "))
    print("Next year:", age + 1)
except ValueError:
    print("Numbers matrame type cheyandi")
```

```output
Age: twenty
Numbers matrame type cheyandi
```

`try` lo error vasthe Python crash avvakunda `except` loki velthundi.


### 4. Correct Input Vacche Varaku Adagadam

Ee function mee projects annitilo vadukovachu:

```python
def read_int(prompt):
    while True:
        try:
            return int(input(prompt))
        except ValueError:
            print("Please enter a number")

marks = read_int("Marks: ")
print("Saved", marks)
```

```output
Marks: abc
Please enter a number
Marks: 75
Saved 75
```


### 5. Tappudu Alavaatu: Khali except

```text
try:
    ...
except:
    pass
```

Idi **anni errors ni daachesthundi**, mee spelling mistakes tho saha. Eppudu specific error peru rayandi: `except ValueError:`


### 6. Error Raadu, Kani Answer Tappu

Idi **logic bug**. Best tool: `print()` tho madhyalo values chudadam.

```python
def average(nums):
    total = 0
    for n in nums:
        total = n
        print("debug:", n, total)
    return total / len(nums)

print(average([10, 20, 30]))
```

```output
debug: 10 10
debug: 20 20
debug: 30 30
10.0
```

`total` perigedi poyi, prathi sari maaripothundi. Ante `total = n` tappu, `total += n` undali. Dorikaka debug print teeseyandi.


### 7. Stuck Ayithe Em Cheyali?

1. Error last line chadavandi (2 min)
2. Values print chesi chudandi (5 min)
3. Error last line ni search cheyandi (5 min)
4. Appudu friend ni leda AI tool ni adagandi. "Fix chey" ani kaadu, **"idi enduku vachindi?"** ani adagandi


### Day 15 Practice

1. Rendu numbers divide chese program. Zero tho divide chesina, text type chesina crash avvakudadu.
2. Ee code lo bug kanukkondi: 1 nunchi 5 sum 15 raavali, kani 10 vasthundi.

```python
total = 0
for i in range(1, 5):
    total += i
print(total)
```

```output
10
```

**Answer 1:**

```python
try:
    a = float(input("a: "))
    b = float(input("b: "))
    print(a / b)
except ValueError:
    print("Numbers only")
except ZeroDivisionError:
    print("b zero undakudadu")
```

```output
a: 10
b: 0
b zero undakudadu
```

**Answer 2:** `range(1, 5)` 4 daggara aagipothundi. `range(1, 6)` kavali.

**Ivvala ayipoyindi ante:** eh error vachina last line chadivi reason cheppagalagali.

> **Next Day (Day 16):** Program close ayina data undipovali: files.


---


## Day 16 — Files: Read & Write

Variables lo data program aagipothe pothundi. File lo pedithe untundi.


### 1. File lo Rayadam

```python
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Day 16\n")
    f.write("Files nerchukunna\n")

print("Saved")
```

```output
Saved
```

Mee folder lo `notes.txt` create ayi untundi, open chesi chudandi.

- `with` = pani ayyaka file ni automatic ga close chesthundi
- `"w"` = write mode
- `\n` = new line. `write()` daantlo adi add cheyadu, mana pani
- `encoding="utf-8"` = Telugu text kuda correct ga save avvadaniki


### 2. Modes

| Mode | Pani |
|---|---|
| `"r"` | Read. File lekapothe error |
| `"w"` | Write. **Paatha content motham pothundi** |
| `"a"` | Append. Chivara add chesthundi |

> **Caution:** Unna file ni `"w"` tho open chesina kshaname adi khali avuthundi. Add cheyali ante `"a"` vadandi.


### 3. File Chadavadam

```python
with open("notes.txt", "a", encoding="utf-8") as f:
    f.write("Append kuda chesa\n")

with open("notes.txt", encoding="utf-8") as f:
    for line in f:
        print(line.strip())
```

```output
Day 16
Files nerchukunna
Append kuda chesa
```

`strip()` enduku? Prathi line chivara `\n` untundi. Adi teeseyakapothe madhyalo khali lines vasthayi.


### 4. File Lekapothe

```python
try:
    with open("missing.txt", encoding="utf-8") as f:
        print(f.read())
except FileNotFoundError:
    print("File ledu, kothadi create cheddam")
```

```output
File ledu, kothadi create cheddam
```


### 5. Data Process Cheyadam

```python
with open("marks.txt", "w", encoding="utf-8") as f:
    f.write("Ravi,78\nSita,91\nKiran,36\n")

total = 0
count = 0
with open("marks.txt", encoding="utf-8") as f:
    for line in f:
        name, score = line.strip().split(",")
        total += int(score)
        count += 1

print(f"Average: {total / count:.1f}")
```

```output
Average: 68.3
```

Chudandi: loop, split, int, accumulator, f-string. Anni meeku mundu telisinave.


### 6. Common Mistakes

- File vere folder lo undi, terminal inko folder lo undi → `FileNotFoundError`. Terminal ni mee project folder lo open cheyandi
- `f.write(75)` → `TypeError`. `f.write(str(75))` kavali


### Day 16 Practice

1. Diary program: user type chesina line ni `diary.txt` ki append cheyandi.
2. File lo enni lines, enni words unnayo count cheyandi.

**Answer 1:**

```python
text = input("Today: ")
with open("diary.txt", "a", encoding="utf-8") as f:
    f.write(text + "\n")
print("Saved")
```

```output
Today: Files topic complete
Saved
```

**Answer 2:**

```python
with open("notes.txt", encoding="utf-8") as f:
    lines = f.readlines()

words = 0
for line in lines:
    words += len(line.split())
print(len(lines), "lines", words, "words")
```

```output
3 lines 7 words
```

**Ivvala ayipoyindi ante:** `"w"` and `"a"` difference gurthundali. Idi marchipothe data pothundi.

> **Next Day (Day 17):** Vere vaallu raasina code ni vadukovadam: modules.


---


## Day 17 — Modules: random, datetime, math


### 1. Module ante Emi?

**Module** = already raasi pettina functions unna Python file. Python tho paate chala modules vasthayi, install avasaram ledu.

```python
import math

print(math.sqrt(144))
print(math.ceil(4.2))
print(math.floor(4.8))
print(round(math.pi, 2))
```

```output
12.0
5
4
3.14
```

Okka function matrame kavali ante:

```python
from math import sqrt
print(sqrt(81))
```

```output
9.0
```


### 2. random

```python
import random

print(random.randint(1, 6))
print(random.choice(["Ravi", "Sita", "Kiran"]))

cards = [1, 2, 3, 4, 5]
random.shuffle(cards)
print(cards)
```

Prathi sari veru output vasthundi. 3 sarlu run chesi chudandi.


### 3. datetime

```python
from datetime import date

start = date(2027, 1, 1)
exam = date(2027, 4, 15)

days_left = (exam - start).days
print(days_left, "days left")
print(exam.strftime("%d-%m-%Y"))
```

```output
104 days left
15-04-2027
```

Ivvalti date kavali ante `date.today()` vadandi.


### 4. Mee Own Module

Mee `.py` file kuda oka module. `helpers.py` create cheyandi:

```python
with open("helpers.py", "w", encoding="utf-8") as f:
    f.write("def is_even(n):\n    return n % 2 == 0\n")
```

(File ni VS Code lo direct ga kuda create cheyochu, ade better.) Ippudu ade folder lo inko file nunchi:

```python
from helpers import is_even

print(is_even(10))
```

```output
True
```

Pedda projects ila ne chinna files ga split chestharu.


### 5. pip — Bayati Libraries

Python tho raani libraries ni `pip` tho install chestharu. Ivi vere developers free ga publish chesinavi. Example:

```bash
python -m pip install requests
```

Ee course ki extra libraries avasaram ledu. Tarvatha meeru choose chese direction batti install cheskondi. Peru spelling correct ga chusi install cheyandi, similar perlu unna fake packages kuda untayi.


### 6. Common Mistake: File Peru `random.py`

Mee file ki `random.py` leda `math.py` ani peru pettakandi. `import random` chesthe Python mee file ne teesukuntundi, `AttributeError` vasthundi. Idi beginners ki hours waste chese bug.


### Day 17 Practice

1. Rendu dice roll chesi total print cheyandi.
2. User exam date (`2027-04-15` format) isthe enni days unnayo cheppandi. Hint: `date.fromisoformat()`.
3. 8 characters random password generate cheyandi.

**Answers:**

```python
import random
from datetime import date

# 1
a = random.randint(1, 6)
b = random.randint(1, 6)
print(a, b, "Total:", a + b)

# 2 (input badulu ikkada direct ga ichanu)
exam = date.fromisoformat("2027-04-15")
print((exam - date.today()).days, "days")

# 3
letters = "abcdefghijkmnpqrstuvwxyz23456789"
password = ""
for i in range(8):
    password += random.choice(letters)
print(password)
```

> **Note:** `random` practice ki matrame. Nijamaina passwords ki Python lo `secrets` module vadatharu.

**Ivvala ayipoyindi ante:** oka module import chesi, daantlo function vadagalagali.

> **Next Day (Day 18):** 4 lines loop ni 1 line lo: comprehensions.


---


## Day 18 — List Comprehensions & Sorting with key


### 1. 4 Lines → 1 Line

Meeku telisina way:

```python
nums = [1, 2, 3, 4]
squares = []
for n in nums:
    squares.append(n * n)
print(squares)
```

```output
[1, 4, 9, 16]
```

Comprehension:

```python
nums = [1, 2, 3, 4]
squares = [n * n for n in nums]
print(squares)
```

```output
[1, 4, 9, 16]
```

Ila chadavandi: "`nums` lo prathi `n` ki, `n * n` ivvu."


### 2. Condition tho Filter

```python
marks = [78, 35, 91, 22, 60]
passed = [m for m in marks if m >= 40]
print(passed)
```

```output
[78, 91, 60]
```


### 3. if / else Kavali Ante Position Maaruthundi

```python
marks = [78, 35, 91]
result = ["Pass" if m >= 40 else "Fail" for m in marks]
print(result)
```

```output
['Pass', 'Fail', 'Pass']
```

- Filter `if` → **chivara**
- `if/else` value choose cheyadaniki → **mundu**


### 4. Dictionary Comprehension

```python
names = ["Ravi", "Sita"]
lengths = {name: len(name) for name in names}
print(lengths)
```

```output
{'Ravi': 4, 'Sita': 4}
```


### 5. Input Shortcut

Coding tests lo okka line lo chala numbers isthaaru:

```python
nums = [int(x) for x in input("Numbers: ").split()]
print(sum(nums))
```

```output
Numbers: 10 20 30
60
```

Idi baaga gurthupettukondi, online coding rounds lo chala sarlu kavali.


### 6. Sorting with key

Dictionary list ni marks batti sort cheyali:

```python
students = [
    {"name": "Ravi", "marks": 78},
    {"name": "Sita", "marks": 91},
    {"name": "Kiran", "marks": 36},
]

ranked = sorted(students, key=lambda s: s["marks"], reverse=True)
for s in ranked:
    print(s["name"], s["marks"])
```

```output
Sita 91
Ravi 78
Kiran 36
```

`lambda s: s["marks"]` = peru leni chinna function. "Student `s` isthe daani marks ivvu" ani.


### 7. Eppudu Vadakudadu?

Okka line lo rendu loops, rendu conditions unte chadavadam kashtam. Appudu normal loop ye better. **Short code kanna clear code goppadi.**


### Day 18 Practice

1. 1–20 lo 3 tho divide ayye numbers list.
2. Names list ni uppercase cheyandi.
3. Words ni length batti sort cheyandi.

**Answers:**

```python
print([n for n in range(1, 21) if n % 3 == 0])

names = ["ravi", "sita"]
print([n.upper() for n in names])

words = ["python", "c", "java"]
print(sorted(words, key=len))
```

```output
[3, 6, 9, 12, 15, 18]
['RAVI', 'SITA']
['c', 'java', 'python']
```

**Ivvala ayipoyindi ante:** paatha loops lo 3 ni comprehension ga marchagalagali.

> **Next Day (Day 19):** Data and functions ni okka chota pettadam: classes.


---


## Day 19 — Classes & Objects (OOP Basics)


### 1. Class vs Object

**Class** = blueprint. **Object** = aa blueprint tho kattina illu. Okka plan tho chala illu kattochu, prathi illu ki veru address.

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

s1 = Student("Ravi", 78)
s2 = Student("Sita", 91)

print(s1.name, s1.marks)
print(s2.name, s2.marks)
```

```output
Ravi 78
Sita 91
```

- `__init__` = object create ayyetappudu automatic ga run avuthundi
- `self` = **ee object**. `s1` create chesetappudu `self` ante `s1`
- `self.name` = ee object yokka name


### 2. Methods — Class lopali Functions

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def is_passed(self):
        return self.marks >= 40

    def add_bonus(self, extra):
        self.marks += extra

s = Student("Kiran", 36)
print(s.is_passed())
s.add_bonus(5)
print(s.marks, s.is_passed())
```

```output
False
41 True
```

Call chesetappudu `self` ivvakkarledu. `s.is_passed()` ante Python ye `s` ni `self` ga pampisthundi.


### 3. Object ni Print Chesthe

`print(s)` chesthe memory address laantidi vasthundi. Neat ga kavali ante `__str__`:

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def __str__(self):
        return f"{self.name}: {self.marks}"

print(Student("Ravi", 78))
```

```output
Ravi: 78
```


### 4. Inheritance — Chinna Idea

Unna class ki extra features add cheyadam:

```python
class Person:
    def __init__(self, name):
        self.name = name

    def hello(self):
        return f"Hi, I am {self.name}"

class Student(Person):
    def __init__(self, name, branch):
        super().__init__(name)
        self.branch = branch

s = Student("Sita", "CSE")
print(s.hello(), "from", s.branch)
```

```output
Hi, I am Sita from CSE
```

`hello()` ni `Student` lo rayaledu, `Person` nunchi vachindi.


### 5. Interview lo Adige 4 Words

| Word | Simple meaning |
|---|---|
| Encapsulation | Data and daani functions okka chota |
| Inheritance | Parent class features child ki |
| Polymorphism | Okate method peru, class batti veru pani |
| Abstraction | Lopali details daachi, simple ga vadukovadam |

Definition matrame kaadu, prathi daaniki **chinna example code** raasi pettukondi.


### 6. Common Mistakes

`self` marchipothe:

```python
class Student:
    def hello():
        print("Hi")

Student().hello()
```

```error
TypeError: Student.hello() takes 0 positional arguments but 1 was given
```

Ee message chusthe mundu `self` undo ledo check cheyandi.


### Day 19 Practice

`BankAccount` class: owner, balance. `deposit(amount)`, `withdraw(amount)`. Balance kanna ekkuva withdraw chesthe "Not enough balance" print cheyali.

**Answer:**

```python
class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount

    def withdraw(self, amount):
        if amount > self.balance:
            print("Not enough balance")
            return
        self.balance -= amount

acc = BankAccount("Ravi", 500)
acc.deposit(200)
acc.withdraw(1000)
acc.withdraw(300)
print(acc.balance)
```

```output
Not enough balance
400
```

**Ivvala ayipoyindi ante:** `self` ante enti ani friend ki cheppagalagali. First day lo motham artham kakapoyina parledu, Week 4 tarvatha malli chadavandi.

> **Next Day (Day 20):** Excel sheets and web APIs vade formats: CSV and JSON.


---


## Day 20 — CSV & JSON


### 1. CSV — Excel laanti Data

**CSV** = Comma Separated Values. Excel, Google Sheets nunchi export cheyochu.

```python
import csv

rows = [
    {"name": "Ravi", "branch": "ECE", "marks": 78},
    {"name": "Sita", "branch": "CSE", "marks": 91},
    {"name": "Kiran", "branch": "ECE", "marks": 36},
]

with open("students.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["name", "branch", "marks"])
    writer.writeheader()
    writer.writerows(rows)

with open("students.csv", encoding="utf-8") as f:
    print(f.read())
```

```output
name,branch,marks
Ravi,ECE,78
Sita,CSE,91
Kiran,ECE,36
```

`newline=""` marchipothe Windows lo prathi line madhya khali line vasthundi.


### 2. CSV Chadivi Lekkinchadam

```python
import csv

total = 0
count = 0
with open("students.csv", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        if row["branch"] == "ECE":
            total += int(row["marks"])
            count += 1

print(f"ECE average: {total / count}")
```

```output
ECE average: 57.0
```

> **Important:** CSV nunchi vacchinavi anni **strings**. `int(row["marks"])` marchipovaddu. Day 2 lo `input()` tho vachina problem ye idi.


### 3. JSON — Dictionary ni File lo

```python
import json

data = {"name": "Ravi", "skills": ["Python", "SQL"], "year": 2}

with open("profile.json", "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2)

with open("profile.json", encoding="utf-8") as f:
    loaded = json.load(f)

print(loaded["skills"][0])
print(loaded == data)
```

```output
Python
True
```

`profile.json` open chesi chudandi, Python dictionary laage untundi.

| Function | Pani |
|---|---|
| `json.dump(data, f)` | Data → file |
| `json.load(f)` | File → data |
| `json.dumps(data)` | Data → string |
| `json.loads(text)` | String → data |


### 4. CSV aa JSON aa?

| Data | Vadandi |
|---|---|
| Rows & columns table | CSV |
| Lists lopala dictionaries laanti nested data | JSON |

Mana expense tracker CSV, quiz app JSON vadathayi.


### 5. Common Mistakes

- `json.dump` ki file ivvakunda string kavali anukovadam. Appudu `dumps`
- JSON file ni chetho edit chesi single quotes pettadam. JSON lo **double quotes** matrame


### Day 20 Practice

1. `students.csv` lo highest marks vachina student ni print cheyandi.
2. Branch-wise enni students unnaro count cheyandi.

**Answers:**

```python
import csv

with open("students.csv", encoding="utf-8") as f:
    students = list(csv.DictReader(f))

top = max(students, key=lambda s: int(s["marks"]))
print(top["name"], top["marks"])

counts = {}
for s in students:
    counts[s["branch"]] = counts.get(s["branch"], 0) + 1
print(counts)
```

```output
Sita 91
{'ECE': 2, 'CSE': 1}
```

**Ivvala ayipoyindi ante:** CSV file chadivi average print cheyagalagali.

> **Next Day (Day 21):** Last revision. Tarvatha antha projects ye!


---


## Day 21 — Revision & Self-Test 3


### 1. Quick Questions

1. Traceback lo mundu eh line chadavali?
2. `"w"` mode unna file ni em chesthundi?
3. CSV nunchi vacche marks eh type?
4. `[n for n in nums if n > 5]` em isthundi?
5. `self` ante enti?

**Answers:** 1. Last line. 2. Paatha content teesesthundi. 3. `str`. 4. 5 kanna pedda numbers unna kotha list. 5. Method ni call chesina object.


### 2. Program 1 — Log File Analyzer

File lo enni errors unnayo count cheyali:

```python
with open("app.log", "w", encoding="utf-8") as f:
    f.write("INFO started\nERROR disk full\nINFO saved\nERROR timeout\n")

counts = {}
with open("app.log", encoding="utf-8") as f:
    for line in f:
        level = line.split()[0]
        counts[level] = counts.get(level, 0) + 1

print(counts)
```

```output
{'INFO': 2, 'ERROR': 2}
```


### 3. Program 2 — Safe Marks Report

Wrong data unna crash avvakudadu:

```python
raw = ["Ravi,78", "Sita,abc", "Kiran,36", "bad line"]
good = []
bad = []

for line in raw:
    try:
        name, score = line.split(",")
        good.append((name, int(score)))
    except ValueError:
        bad.append(line)

print("Good:", good)
print("Bad:", bad)
```

```output
Good: [('Ravi', 78), ('Kiran', 36)]
Bad: ['Sita,abc', 'bad line']
```

Real data eppudu clean ga undadu. Ee alavaatu chala important.


### 4. Repu Projects Start: Ela Alochinchali?

Project mundu **code open cheyakandi**. Paper teesukuni 4 questions ki answer rayandi:

1. User em cheyagalagali? (add, view, total)
2. Data ela untundi? (list of dictionaries)
3. Data ekkada save avvali? (CSV / JSON)
4. Prathi pani ki oka function peru enti?

Expense tracker ki idi ivvale raasi pettukondi. Repu mana version tho compare cheyandi.

> **Next Day (Day 22):** Project 1: Expense Tracker start.


---


# PHASE 4 — Projects & GitHub


## Day 22 — Project 1: Expense Tracker (Plan + Core Functions)

3 days lo **Expense Tracker** build cheddam: roju kharchu add cheyadam, chudadam, category-wise total, file lo save.


### 1. Plan

| User em cheyali | Function |
|---|---|
| Expense add cheyali | `add_expense()` |
| Anni chudali | `show_expenses()` |
| Category totals | `category_totals()` |
| Program close ayina data undali | `save()` and `load()` (repu) |

**Data ela untundi?** List of dictionaries:

```python
expenses = [
    {"date": "2027-01-05", "category": "food", "amount": 60.0},
    {"date": "2027-01-05", "category": "bus", "amount": 25.0},
]
print(len(expenses))
```

```output
2
```


### 2. Core Functions

`expense_tracker` folder create chesi, andulo `tracker.py` file lo idi rayandi:

```python
def add_expense(expenses, date, category, amount):
    expenses.append({
        "date": date,
        "category": category.strip().lower(),
        "amount": float(amount),
    })

def show_expenses(expenses):
    if not expenses:
        print("No expenses yet")
        return
    for e in expenses:
        print(f"{e['date']}  {e['category']:<10} {e['amount']:>8.2f}")

def category_totals(expenses):
    totals = {}
    for e in expenses:
        cat = e["category"]
        totals[cat] = totals.get(cat, 0) + e["amount"]
    return totals

my = []
show_expenses(my)
add_expense(my, "2027-01-05", "Food", 60)
add_expense(my, "2027-01-05", "bus", "25")
add_expense(my, "2027-01-06", " food ", 45.5)
show_expenses(my)
print(category_totals(my))
```

```output
No expenses yet
2027-01-05  food          60.00
2027-01-05  bus           25.00
2027-01-06  food          45.50
{'food': 105.5, 'bus': 25.0}
```


### 3. Em Jarigindi?

- `category.strip().lower()`: `"Food"` and `" food "` okate category ga count avvadaniki
- `{:<10}` = 10 spaces lo left align, `{:>8.2f}` = 8 spaces lo right align, 2 decimals
- `category_totals` Day 12 counting pattern ye. Ikkada 1 badulu amount add chesthunnam


### Day 22 Task

1. `total_spent(expenses)` function rayandi. Motham amount return cheyali.
2. 5 mee own expenses tho test cheyandi.
3. Prathi function em chesthundo oka line comment rayandi.

**Task 1 answer:**

```python
def total_spent(expenses):
    return sum(e["amount"] for e in expenses)

print(total_spent([{"amount": 60.0}, {"amount": 25.0}]))
```

```output
85.0
```

> **Next Day (Day 23):** Program close chesina data undela CSV lo save cheddam.


---


## Day 23 — Project 1: File lo Save & Load


### 1. storage.py

Data save/load code ni veru file lo pedadam. `expense_tracker/storage.py`:

```python
import csv

FIELDS = ["date", "category", "amount"]

def save(expenses, path="expenses.csv"):
    with open(path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(expenses)

def load(path="expenses.csv"):
    try:
        with open(path, newline="", encoding="utf-8") as f:
            rows = list(csv.DictReader(f))
    except FileNotFoundError:
        return []
    for row in rows:
        row["amount"] = float(row["amount"])
    return rows

if __name__ == "__main__":
    print(load("no_file.csv"))
    save([{"date": "2027-01-05", "category": "food", "amount": 60.0}], "test.csv")
    print(load("test.csv"))
```

```output
[]
[{'date': '2027-01-05', 'category': 'food', 'amount': 60.0}]
```


### 2. Important Points

- First time run chesinappudu file undadu. Anduke `FileNotFoundError` ki khali list return chesthunnam
- `float(row["amount"])`: CSV nunchi anni strings ga vasthayi, gurthunda?
- `if __name__ == "__main__":` ante "ee file ni **direct ga** run chesthene kindha code run cheyyi". `import storage` chesinappudu test code run avvadu


### 3. Test Cheyandi

1. `python storage.py` run cheyandi. Paina output vasthunda?
2. `test.csv` open chesi chudandi
3. Test ayyaka `test.csv` delete cheyandi


### Day 23 Task

Mee `tracker.py` lo unna 3 functions unchi, kindha unna test code (`my = []` nunchi) teeseyandi. Repu adi module ga vadatham.

**Alochinchandi:** Prathi expense add chesina ventane save cheyala, leda program chivarlo okka sari aa? Madhyalo laptop off ayithe em avuthundi? Repu answer chuddam.

> **Next Day (Day 24):** Menu petti project complete cheddam.


---


## Day 24 — Project 1: Menu & Finish


### 1. Complete Program

Easy ga run avvadaniki motham okka file lo ikkada undi. Meeru rendu files ga pettukunte `from storage import save, load` cheyandi. File peru `expense_tracker.py`:

```python
import csv
from datetime import date

FILE = "expenses.csv"
FIELDS = ["date", "category", "amount"]

def load():
    try:
        with open(FILE, newline="", encoding="utf-8") as f:
            rows = list(csv.DictReader(f))
    except FileNotFoundError:
        return []
    for row in rows:
        row["amount"] = float(row["amount"])
    return rows

def save(expenses):
    with open(FILE, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(expenses)

def read_amount():
    while True:
        try:
            amount = float(input("Amount: "))
        except ValueError:
            print("Numbers only")
            continue
        if amount > 0:
            return amount
        print("Amount must be more than 0")

def add(expenses):
    category = input("Category: ").strip().lower()
    amount = read_amount()
    expenses.append({
        "date": date.today().isoformat(),
        "category": category,
        "amount": amount,
    })
    save(expenses)
    print("Added")

def show(expenses):
    if not expenses:
        print("No expenses yet")
    for e in expenses:
        print(f"{e['date']}  {e['category']:<10} {e['amount']:>8.2f}")

def summary(expenses):
    totals = {}
    for e in expenses:
        totals[e["category"]] = totals.get(e["category"], 0) + e["amount"]
    for cat, amount in sorted(totals.items(), key=lambda x: x[1], reverse=True):
        print(f"{cat:<10} {amount:>8.2f}")
    print(f"{'total':<10} {sum(totals.values()):>8.2f}")

def main():
    expenses = load()
    while True:
        print("1.Add 2.Show 3.Summary 4.Exit")
        choice = input("Choice: ").strip()
        if choice == "1":
            add(expenses)
        elif choice == "2":
            show(expenses)
        elif choice == "3":
            summary(expenses)
        elif choice == "4":
            break
        else:
            print("Choose 1 to 4")

if __name__ == "__main__":
    main()
```

```output
1.Add 2.Show 3.Summary 4.Exit
Choice: 1
Category: Food
Amount: abc
Numbers only
Amount: 60
Added
1.Add 2.Show 3.Summary 4.Exit
Choice: 1
Category: bus
Amount: 25
Added
1.Add 2.Show 3.Summary 4.Exit
Choice: 3
food          60.00
bus           25.00
total         85.00
1.Add 2.Show 3.Summary 4.Exit
Choice: 4
```


### 2. Ninnati Question ki Answer

Prathi `add` tarvatha ventane `save()` chesthunnam. Laptop off ayina, add chesinavi pothavu.


### 3. Test Checklist

Okkokkati run chesi check cheyandi:

1. File lekunda first time run chesthe crash avvakudadu
2. Amount lo `abc`, `-5`, khali Enter try cheyandi
3. Exit chesi malli run chesthe paatha data undali
4. Choice lo `9` type cheyandi


### 4. Mee Own Feature Add Cheyandi (Compulsory)

Okati choose cheyandi. **Idi lekapothe adi naa project, mee project kaadu:**

- Last expense delete cheyadam
- Ee month expenses matrame chupinchadam. Hint: `e["date"].startswith("2027-01")`
- Category ki limit petti, daatithe warning

> **Next Day (Day 25):** Project 2: Quiz App.


---


## Day 25 — Project 2: Quiz App (Questions in JSON)

Mee subject questions tho quiz app. Friends tho kuda aadinchochu.


### 1. Mundu Meere Plan Cheyandi

Day 21 lo 4 questions ki answers paper meeda rayandi. Tarvatha kindha compare cheyandi.

- **User:** question chusi, option select chesi, chivarlo score chudali
- **Data:** list of dictionaries, JSON lo
- **Functions:** `load_questions()`, `ask()`, `main()`


### 2. questions.json

VS Code lo `quiz_app` folder lo `questions.json` create cheyandi:

```json
[
  {
    "question": "input() eh type isthundi?",
    "options": ["int", "str", "float"],
    "answer": 2
  },
  {
    "question": "10 // 3 enta?",
    "options": ["3", "3.33", "1"],
    "answer": 1
  }
]
```

`answer` = correct option number (1 nunchi count).


### 3. Load Chesi Chudadam

```python
import json

def load_questions(path="questions.json"):
    with open(path, encoding="utf-8") as f:
        return json.load(f)

questions = load_questions()
print(len(questions), "questions")
print(questions[0]["question"])
```

```output
2 questions
input() eh type isthundi?
```

`JSONDecodeError` vasthe: comma miss ayindi, leda last item tarvatha extra comma undi. Error lo line number chudandi.


### Day 25 Task

Mee semester subject nunchi **10 questions** raasi JSON lo pettandi. Idi chesetappude subject revision kuda aipothundi.

> **Next Day (Day 26):** Question adagadam, answer check cheyadam.


---


## Day 26 — Project 2: Ask, Check & Score


### 1. Okka Question Adige Function

```python
def ask(q, number):
    print(f"Q{number}. {q['question']}")
    for i, option in enumerate(q["options"], start=1):
        print(f"  {i}) {option}")

    while True:
        choice = input("Answer: ").strip()
        if choice.isdigit() and 1 <= int(choice) <= len(q["options"]):
            break
        print("Valid option number type cheyandi")

    if int(choice) == q["answer"]:
        print("Correct")
        return True
    print("Wrong. Answer:", q["options"][q["answer"] - 1])
    return False

q = {"question": "10 // 3 enta?", "options": ["3", "3.33", "1"], "answer": 1}
print(ask(q, 1))
```

```output
Q1. 10 // 3 enta?
  1) 3
  2) 3.33
  3) 1
Answer: 7
Valid option number type cheyandi
Answer: 2
Wrong. Answer: 3
False
```


### 2. Enduku `answer - 1`?

User ki options 1, 2, 3. List index 0, 1, 2. Anduke `- 1`. Ee **off by one** mistake chala common, eppudu check chesukondi.


### 3. Enduku True / False Return?

`ask()` score gurinchi alochinchadu. Correct aa kaada matrame cheppthundi. Score lekkinchadam `main()` pani. **Oka function ki oka pani** unte code test cheyadam easy.


### Day 26 Task

`ask()` ni mee 10 questions lo 3 tho test cheyandi. Wrong option, letters, khali Enter anni try cheyandi.

> **Next Day (Day 27):** Shuffle, score, complete app.


---


## Day 27 — Project 2: Finish the Quiz App


### 1. Complete Program

`quiz.py`:

```python
import json
import random

def load_questions(path="questions.json"):
    with open(path, encoding="utf-8") as f:
        return json.load(f)

def ask(q, number):
    print(f"Q{number}. {q['question']}")
    for i, option in enumerate(q["options"], start=1):
        print(f"  {i}) {option}")
    while True:
        choice = input("Answer: ").strip()
        if choice.isdigit() and 1 <= int(choice) <= len(q["options"]):
            break
        print("Valid option number type cheyandi")
    if int(choice) == q["answer"]:
        print("Correct")
        return True
    print("Wrong. Answer:", q["options"][q["answer"] - 1])
    return False

def main():
    questions = load_questions()
    random.shuffle(questions)
    score = 0
    wrong = []
    for number, q in enumerate(questions, start=1):
        if ask(q, number):
            score += 1
        else:
            wrong.append(q["question"])

    print(f"Score: {score}/{len(questions)}")
    if wrong:
        print("Revise these:")
        for text in wrong:
            print("-", text)

if __name__ == "__main__":
    main()
```


### 2. Test Checklist

1. Anni correct answers → full score vasthunda?
2. Anni wrong → "Revise these" list correct aa?
3. Rendu sarlu run chesthe order maaruthunda?
4. `questions.json` peru marchi run chesthe em avuthundi? `try/except` add cheyandi


### 3. Mee Own Feature (Okati Compulsory)

- Highest score ni file lo save cheyadam
- Topic field add chesi, user topic select chesthe aa questions matrame adagadam
- Prathi question ki entha time pattindo chupinchadam. Hint: `time.time()`

> **Next Day (Day 28):** Ippudu meeru choose chesina project.


---


## Day 28 — Project 3: Mee Own Idea (Plan + First Version)

Ee project ki nenu code ivvanu. **Idi course lo most important part.** Tutorial lekunda build cheyadame asalu skill.


### 1. Idea Ela Choose Cheyali?

Mee life lo chinna problem okati teesukondi. Ideas:

| Idea | Vade topics |
|---|---|
| **Attendance calculator:** 75% ki inka enni classes attend avvali | Loops, functions, files |
| **CGPA calculator:** semester-wise save | Dictionaries, JSON |
| **Hostel bill splitter:** evaru evariki entha ivvali | Dictionaries, functions |
| **File organizer:** folder lo files ni type batti sort | Modules (`pathlib`, `shutil`) |
| **Study log:** roju enni minutes chadivaro, weekly total | CSV, datetime |

> **Caution:** File organizer choose chesthe mundu **copy chesina test folder** meeda matrame run cheyandi. Tappu code nijamaina files ni move chesthundi.


### 2. Size Rule

Okka sentence lo cheppalekapothe idea pedda di. "Attendance percentage batti, inka enni classes attend avvalo chepthundi" → correct size.


### 3. 50 Minutes Plan

| Time | Pani |
|---|---|
| 10 min | Paper meeda: user pani, data, file, functions |
| 10 min | Functions perlu matrame rayandi, lopala `pass` pettandi |
| 25 min | Most important function okati complete chesi test |
| 5 min | Repu em cheyalo raasukondi |

Skeleton ila untundi:

```python
def load_data():
    pass

def classes_needed(attended, total):
    pass

def main():
    pass

main()
```

`pass` ante "ippatiki em ledu". Error raadu, okkokkati nimpukuntu vellochu.


### 4. Stuck Ayithe

- Pedda problem ni inka chinna ga cheyandi: "app build cheyali" kaadu, "2 numbers teesukuni percentage print cheyali"
- Day 15 lo stuck steps follow avvandi
- AI vadithe, motham project adagakandi. Oka function matrame adagandi, prathi line **meeku artham ayyaka** ne pettandi

> **Next Day (Day 29):** Project complete chesi, code clean cheddam.


---


## Day 29 — Project 3: Finish, Test & Clean


### 1. Finish

Mundu **panichese simple version**. Features tarvatha. Sagam chesina 5 features kanna, complete ayina 2 features better.


### 2. Test Like a User

1. Khali Enter nokkandi
2. Number adigina chota text type cheyandi
3. 0 and chala pedda number ivvandi
4. Data file delete chesi run cheyandi
5. Friend ki ivvandi, em cheppakandi. Vaallu ekkada confuse ayyaro chudandi


### 3. Code Clean Checklist

| Check | Example |
|---|---|
| Clear names | `x` kaadu, `total_classes` |
| Function okate pani | Input, calculation, print veru veru |
| Debug prints teesesara? | `print("debug", x)` |
| Same code rendu sarlu unda? | Function cheyandi |
| Password / phone number code lo unda? | Teeseyandi, GitHub public |


### 4. Self Interview

Prathi project ki ee 4 questions ki bayataki gattiga answer cheppandi:

1. Idi em problem solve chesthundi?
2. Data ela store chesaru, enduku?
3. Hardest bug enti, ela fix chesaru?
4. Inko week unte em add chestharu?

Resume lo project pedithe interviewer adigevi chala varaku ive. Cheppalekapothe aa code malli chadavandi.

> **Next Day (Day 30):** GitHub ki upload chesi, next enti ani decide cheddam.


---


## Day 30 — GitHub ki Upload & Next Steps


### 1. README Rayandi

Prathi project folder lo `README.md`:

```text
# Expense Tracker

Command-line app to record daily expenses and see totals by category.

## Features
- Add an expense with input checks
- Category-wise summary
- Data saved in a CSV file

## How to run
python expense_tracker.py

## What I learned
- Reading and writing CSV files
- Splitting a program into functions
```


### 2. Upload

GitHub lo khali repository create cheyandi (README add cheyakunda). Tarvatha project folder lo:

```bash
git init
git add .
git commit -m "Add expense tracker"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/expense-tracker.git
git push -u origin main
```

`git add .` mundu personal data files (`expenses.csv`) unte, `.gitignore` file create chesi andulo aa peru rayandi.

Git kotha ayithe [15 Days of Git & GitHub](/courses/6) lo Day 1, 2, 4, 9 mundu chudandi.


### 3. Final Self-Check

Tutorial lekunda ivi cheyagalara?

1. List teesukuni result return chese function
2. File nunchi data chadivi process cheyadam
3. Error message chadivi fix cheyadam
4. Dictionary tho counting
5. Mee 3 projects lo prathi line explain cheyadam

4 or 5 ayithe munduku vellandi. Lekapothe aa topic days malli cheyandi. **Late ayina parledu, gaps tho vellakandi.**


### 4. Next Enti? (Okkate Choose Cheyandi)

| Mee goal | Next step |
|---|---|
| **Placements** | Roju 2 coding problems Python lo + [30 Days of SQL](/courses/4) |
| **Data** | SQL, tarvatha pandas |
| **Web** | Flask leda Django tho oka complete project |
| **ECE / IoT** | MicroPython tho [Raspberry Pi Pico projects](/blog/5-raspberry-pi-pico-github-projects-for-your-resume) |

> **Course Complete!**
> 30 days mundu khali file chusi aagipoyaru. Ippudu 3 projects unnayi. Ee basics ni vadutune undandi, roju 50 minutes alavaatu ni aapakandi.

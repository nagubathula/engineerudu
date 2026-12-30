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
- **Extra practice** compulsory kaadu. Time unte cheyandi, lekapothe revision days lo cheyandi
- Days 9, 12, 13, 19 pedda lessons. 50 minutes lo avvakapothe **rendu rojulu teesukondi**, parledu
- Oka roju miss ayithe, next day akkadi nunche continue cheyandi. Day 1 nunchi restart avasaram ledu

> **Important:** Ee course tho Python basics strong avuthayi, 3 small projects ready avuthayi. Kani 30 days lo expert avvaru, idi okkate job teppinchadu. Idi first step matrame.


### Mundu Mana Robo ni Kaluddam

Ee course antha oka chinna robo tho nerchukuntam. Daani peru **Pai**.

Pai ki 3 gunalu unnayi:

1. **Cheppindi matrame chesthundi.** "Neellu teesukura" ante glass lekunda chethulatho testhundi. Glass gurinchi meeru cheppaledu kada!
2. **Okkokka pani, line lo chesthundi.** Mundu first line, tarvatha second line.
3. **Artham kakapothe aagipoyi chepthundi.** Kopam kaadu, "ee mukka naaku artham kaaledu" ani help adugutundi. Adhe error.

Python lo code rayadam ante **Pai ki letter rayadam**. Anthe.

**Kotha words, simple ga:**

| Word | Chinna pilladiki cheppalante |
|---|---|
| Code | Robo ki rase letter |
| Run | "Ippudu cheyyi" ani cheppadam |
| Output | Robo ichina answer |
| Variable | Peru rasina dabba |
| Loop | Malli malli cheyyi |
| Condition | "Vaana padithe godugu teesuko" |
| Function | Robo ki nerpina kotha pani |
| Error | Robo help adagadam |
| Bug | Mana letter lo tappu |


# PHASE 1 — Python Basics


## Day 1 — Setup, print() & Variables

**Ivvala nerchukunedi:** Python install, first program, variables, comments, first error ni chadavadam.

Ivvala Python install chesi, mana first program run cheddam.


### Chinna Pilladiki Cheppinattu

Mee amma vantinti lo dabbala meeda perlu rasi pettindi: **Sugar**, **Salt**, **Tea**. "Sugar dabba teesukura" ante meeru anni dabbalu open cheyaru, peru chusi testharu.

**Variable ante aa dabba.** Peru bayata, vasthuvu lopala.

```python
chocolates = 5
print(chocolates)
```

```output
5
```

- `chocolates = 5` → "Pai, `chocolates` ani peru rasina dabba lo 5 pettu"
- `print(chocolates)` → "Aa dabba lo em undo **naaku chupinchu**"

Friend inko 2 ichadu anukondi:

```python
chocolates = 5
chocolates = chocolates + 2
print(chocolates)
```

```output
7
```

Dabba lo 5 teesadu, 2 kalipadu, 7 malli ade dabba lo pettadu.

**Quotes enduku?** `print(Ravi)` ante Pai "Ravi" ane **dabba** kosam vethukuthundi. `print("Ravi")` ante "idi dabba kaadu, **ide maata cheppu**" ani.

> **Tip:** Okka line lo gurthupettuko: variable = peru unna dabba, print = chupinchu.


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


> **Note:** Ikkadi nunchi **konchem deep**. First time kashtam ga unte skip chesi direct ga **Day 1 Practice** ki vellandi. Tarvatha malli randi.


### 7. Program Run Ayyetappudu Em Jaruguthundi?

Python mee file ni **paina nunchi kindaki, okko line** chaduvuthundi. Idi chala important:

```python
price = 20
total = price * 3
price = 50
print(total)
```

```output
60
```

`price` 50 ki marina `total` 60 ye enduku? Rendo line run ayyetappudu `price` 20. Appude `total` lo **60 ane value** save ayipoyindi. Tarvatha `price` marithe `total` automatic ga maaradu.

| Line | `price` | `total` |
|---|---|---|
| 1 | 20 | ledu |
| 2 | 20 | 60 |
| 3 | 50 | 60 |

Ila table veyadanni **dry run** antaru. Confuse ayina prathi sari paper meeda idi cheyandi.


### 8. print() ni Control Cheyadam: sep and end

`print()` values madhya space pedthundi, chivara next line ki velthundi. Rendu marchochu:

```python
print("05", "01", "2027", sep="-")
print("Loading", end="...")
print("done")
```

```output
05-01-2027
Loading...done
```

- `sep` = values **madhya** em undali
- `end` = **chivara** em undali


### 9. Quotes and Special Characters

Text lopala quote unte bayata inko type quote vadandi. Leda `\` pettandi:

```python
print("It's Day 1")
print('He said "start today"')
print("Name:\tRavi")
print("C:\\python-30-days")
```

```output
It's Day 1
He said "start today"
Name:	Ravi
C:\python-30-days
```

| Code | Artham |
|---|---|
| `\n` | New line |
| `\t` | Tab space |
| `\\` | Oka `\` |
| `\"` | Quote character |

Chala lines text ki triple quotes:

```python
print("""Name: Ravi
Branch: ECE
Goal: 30 days complete""")
```

```output
Name: Ravi
Branch: ECE
Goal: 30 days complete
```


### 10. Inko Rendu First-Day Errors

Bracket close cheyakapothe:

```python
print("Hello"
```

```error
SyntaxError: '(' was never closed
```

Capital letter tho rasthe:

```python
Print("Hello")
```

```error
NameError: name 'Print' is not defined. Did you mean: 'print'?
```

Python ye hint isthundi. Anduke error ni skip cheyakunda chadavandi.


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

**Extra practice** (time unte):

4. Mee peru, branch, goal ni oka `print()` lo 3 lines ga chupinchandi.
5. Run cheyakunda output cheppandi: `x = 10`, `y = x`, `x = 20`, `print(x, y)`.
6. `python`, `is`, `easy` ni `python-is-easy` ga print cheyandi, `sep` vadi.

```python
# 4
print("Sita\nCSE\n3 projects build cheyali")

# 5
x = 10
y = x
x = 20
print(x, y)

# 6
print("python", "is", "easy", sep="-")
```

```output
Sita
CSE
3 projects build cheyali
20 10
python-is-easy
```

**Ivvala ayipoyindi ante:** notes chudakunda oka variable create chesi print cheyagalagali.

> **Next Day (Day 2):** User nunchi input teesukuni, numbers and text madhya difference chuddam.


---


## Day 2 — Data Types & input()

**Ivvala nerchukunedi:** `int`, `float`, `str`, `bool`, user input teesukovadam, types ni convert cheyadam.

Ninna values manam code lo pettam. Ivvala program run ayyetappudu **user ni adugudam**.


### Chinna Pilladiki Cheppinattu

Shop lo rendu rakala vasthuvulu untayi: **lekka pettevi** (5 apples) and **chadivevi** (name board). Shop number board meeda "10" ani rasunte, daaniki 5 kalapagalama? Ledu, adi bomma laantidi.

Python lo kuda anthe:

- `10` → nijamaina number, lekka pettochu
- `"10"` → 10 laaga kanipinche **bomma** (text)

Rendu number bommalu pakka pakkana pedithe?

```python
print("10" + "20")
print(10 + 20)
```

```output
1020
30
```

Bommalu athukkunnayi: 1020. Numbers kalisayi: 30.

`input()` ante Pai mimmalni question adagadam. Kani Pai meeru cheppindi eppudu **bomma** gane raasukuntundi. Lekka pettali ante `int()` ane machine lo veyali. Bomma lopaliki velthundi, nijamaina number bayataki vasthundi.

```python
age = int(input("Nee age? "))
print(age + 1)
```

```output
Nee age? 10
11
```

> **Tip:** `input()` eppudu bomma isthundi. Lekka kavala? `int()` machine lo vey.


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


> **Note:** Ikkadi nunchi **konchem deep**. First time kashtam ga unte skip chesi direct ga **Day 2 Practice** ki vellandi. Tarvatha malli randi.


### 6. input() Line ni Step by Step Chuddam

`age = int(input("Age: "))` lo 4 panulu jaruguthunnayi. User `19` type chesadu anukondi:

| Step | Em jarigindi | Value |
|---|---|---|
| 1 | Screen meeda `Age: ` kanipisthundi | |
| 2 | User type chesindi `input()` isthundi | `"19"` (text) |
| 3 | `int()` convert chesthundi | `19` (number) |
| 4 | `=` peru lo save chesthundi | `age` lo `19` |

Confuse ayithe rendu lines ga rayandi. Rendu correct ye:

```python
text = input("Age: ")
age = int(text)
print(age + 1)
```

```output
Age: 19
20
```


### 7. Decimals lo Oka Surprise

```python
print(0.1 + 0.2)
print(round(0.1 + 0.2, 2))
```

```output
0.30000000000000004
0.3
```

Idi Python bug kaadu. Computers decimals ni binary lo store chesthayi, konni exact ga pattavu. Mundu gurthunchukondi: decimals ni `==` tho compare cheyakandi, chupinchetappudu `round()` vadandi.


### 8. bool ga Marchadam: Emi True, Emi False?

```python
print(bool(0), bool(5))
print(bool(""), bool("hi"))
print(bool("0"))
```

```output
False True
False True
True
```

`0`, khali text, tarvatha nerchukune khali list: ivi False. Migathavi True. `"0"` text kabatti, adi khali kaadu kabatti True.


### 9. None — "Em Ledu"

```python
result = None
print(result)
print(type(result))
```

```output
None
<class 'NoneType'>
```

`None` ante 0 kaadu, khali text kaadu. "Inka value ledu" ani. Day 13 functions lo malli kanipisthundi.


### 10. Complete Example: Marks Percentage

Ivvalti topics anni kalipi:

```python
name = input("Name: ")
maths = int(input("Maths: "))
physics = int(input("Physics: "))
c = int(input("C: "))

total = maths + physics + c
percent = total / 300 * 100

print(name, "total:", total)
print("Percentage:", round(percent, 1))
```

```output
Name: Ravi
Maths: 78
Physics: 65
C: 88
Ravi total: 231
Percentage: 77.0
```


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

**Extra practice:**

4. Celsius teesukuni Fahrenheit print cheyandi: `C * 9 / 5 + 32`.
5. `int("8.2")` em avuthundi? Try chesi, fix cheyandi.
6. Hostel mess: roju kharchu and days teesukuni motham print cheyandi.

```python
c = float(input("Celsius: "))
print(c * 9 / 5 + 32)
```

```output
Celsius: 37
98.6
```

```python
print(int(float("8.2")))

per_day = float(input("Per day: "))
days = int(input("Days: "))
print("Total:", per_day * days)
```

```output
8
Per day: 90
Days: 30
Total: 2700.0
```

`int("8.2")` direct ga `ValueError` isthundi. Mundu `float`, tarvatha `int`.

**Ivvala ayipoyindi ante:** `input()` ki `int()` enduku kavalo friend ki cheppagalagali.

> **Next Day (Day 3):** Calculations and output ni neat ga chupinche f-strings.


---


## Day 3 — Operators & f-strings

**Ivvala nerchukunedi:** maths operators, `%` and `//` tricks, neat output, comparisons.

Ivvala calculator laaga Python vadudam, tarvatha output ni neat ga chupiddam.


### Chinna Pilladiki Cheppinattu

Mee daggara **17 chocolates**, 5 friends. Andariki samanam ga panchandi.

- Prathi okkariki enni? **3** → `17 // 5`
- Mee chethilo enni migilayi? **2** → `17 % 5`

```python
print(17 // 5)
print(17 % 5)
```

```output
3
2
```

Anthe! `//` = **okkokkariki enni**, `%` = **enni migilayi**.

Migilindi 0 ayithe andariki sarigga vachinatte. Anduke `number % 2` 0 ayithe even: iddariki panchithe em migalaledu.

**f-string** ante khali chotu unna greeting card: "Hello ____, you got ____ chocolates". Pai aa khalilu nimputhundi.

```python
name = "Chintu"
count = 3
print(f"Hello {name}, you got {count} chocolates")
```

```output
Hello Chintu, you got 3 chocolates
```

`{ }` = khali chotu. Mundu `f` = "Pai, khalilu nimpu" ani signal.

> **Tip:** `//` panchadam, `%` migilindi.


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


> **Note:** Ikkadi nunchi **konchem deep**. First time kashtam ga unte skip chesi direct ga **Day 3 Practice** ki vellandi. Tarvatha malli randi.


### 7. Shortcut Operators

```python
score = 10
score += 5
score *= 2
score -= 3
print(score)
```

```output
27
```

`score += 5` ante `score = score + 5`. Loops lo (Day 5) roju vadatharu.


### 8. f-string lo Formatting

```python
amount = 1234567.891
print(f"{amount:.2f}")
print(f"{amount:,.2f}")
print(f"{7:03d}")
print(f"{0.825:.1%}")
```

```output
1234567.89
1,234,567.89
007
82.5%
```

| Format | Pani |
|---|---|
| `:.2f` | 2 decimals |
| `:,` | Commas |
| `:03d` | Mundu zeros petti 3 digits |
| `:.1%` | Percentage ga |

Columns align cheyadam:

```python
print(f"{'Name':<8}{'Marks':>6}")
print(f"{'Ravi':<8}{78:>6}")
print(f"{'Sita':<8}{91:>6}")
```

```output
Name     Marks
Ravi        78
Sita        91
```

`<` left align, `>` right align, number ante enni spaces.


### 9. % ni Real ga Ekkada Vadatham?

```python
# 53 students, prathi bench ki 4
students = 53
print("Full benches:", students // 4)
print("Migilinavaallu:", students % 4)

# Ivvala Wednesday (3). 10 days tarvatha eh roju? (0 = Sunday)
print("Day number:", (3 + 10) % 7)
```

```output
Full benches: 13
Migilinavaallu: 1
Day number: 6
```

Clock, calendar, rounds ga tirige prathi daaniki `%` vadatharu.


### 10. Comparisons ni Kalapadam

```python
marks = 65
print(40 <= marks < 75)
print("apple" < "banana")
print("10" == 10)
```

```output
True
True
False
```

- `40 <= marks < 75` Python lo direct ga rayochu
- Strings dictionary order lo compare avuthayi
- `"10"` text, `10` number. Rendu same kaadu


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

**Extra practice:**

4. `2467` rupees ki enni 500, 100, 50, 10 notes kavali, chillara entha?
5. Circle radius teesukuni area 2 decimals tho. Pi `3.14159`.
6. Run cheyakunda cheppandi: `2 + 10 % 4 * 3`.

```python
# 4
amount = 2467
print("500:", amount // 500)
amount %= 500
print("100:", amount // 100)
amount %= 100
print("50:", amount // 50)
amount %= 50
print("10:", amount // 10)
print("Chillara:", amount % 10)

# 5
r = 7
print(f"{3.14159 * r ** 2:.2f}")

# 6
print(2 + 10 % 4 * 3)
```

```output
500: 4
100: 4
50: 1
10: 1
Chillara: 7
153.94
8
```

6th: mundu `10 % 4` = 2, tarvatha `2 * 3` = 6, chivarlo `2 + 6` = 8.

**Ivvala ayipoyindi ante:** `17 % 5` enta, enduku ani chudakunda cheppagalagali.

> **Next Day (Day 4):** Program ki decision teesukovadam nerpiddam: `if`, `elif`, `else`.


---


## Day 4 — Conditions: if, elif, else

**Ivvala nerchukunedi:** decisions teesukune programs, conditions order, conditions kalapadam.

Ippativaraku code prathi line run ayyindi. Ivvala **condition batti** konni lines matrame run chesela cheddam.


### Chinna Pilladiki Cheppinattu

Amma chepthundi: **"Vaana padithe godugu teesuko, lekapothe cap pettuko."**

Meeru kitiki nunchi chustharu. Vaana undi? Godugu. Ledu? Cap. Rendu okesari teesukoru.

```python
rain = True

if rain:
    print("Godugu")
else:
    print("Cap")
```

```output
Godugu
```

- `if` = **okavela**
- `else` = **lekapothe**
- `elif` = "adi kaakapothe, **idi chudu**"

Line mundu unna khali chotu (4 spaces) enduku? Adi "ee pani aa condition ki **sambandhinchindi**" ani cheppadaniki. Amma chethi kindha pillalu nilabaddattu: `if` amma, lopali lines pillalu.

Oka roller coaster board: "Height 120 kanna ekkuva unte ekkochu".

```python
height = 110
if height >= 120:
    print("Ekku")
else:
    print("Next year ra")
```

```output
Next year ra
```

> **Tip:** `if` ante question. Answer avunu ayithe lopali pani jaruguthundi, kaadu ayithe jaragadu.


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


> **Note:** Ikkadi nunchi **konchem deep**. First time kashtam ga unte skip chesi direct ga **Day 4 Practice** ki vellandi. Tarvatha malli randi.


### 6. Nested if — if Lopala if

```python
attendance = 82
marks = 35

if attendance >= 75:
    print("Exam rayochu")
    if marks >= 40:
        print("Pass")
    else:
        print("Supply undi")
else:
    print("Exam ki allow cheyaru")
```

```output
Exam rayochu
Supply undi
```

Lopali `if` ki 8 spaces. 3 levels kanna ekkuva ayithe code chadavadam kashtam, appudu `and` vadandi leda functions (Day 13) ga split cheyandi.


### 7. Separate ifs vs elif — Difference Chudandi

```python
marks = 92

if marks >= 90:
    print("A")
if marks >= 75:
    print("B")
if marks >= 40:
    print("C")
```

```output
A
B
C
```

Prathi `if` **veru question**. Anduke mudu print ayyayi. `elif` vadithe okkate print avuthundi.

- Options lo **okkate** correct → `if / elif / else`
- Prathi condition ni **separate** ga check cheyali → veru veru `if`


### 8. or lo Pedda Trap

```python
answer = "no"
if answer == "yes" or "y":
    print("Continue")
```

```output
Continue
```

`"no"` ichina Continue vachindi! Python idi ila chaduvuthundi: `(answer == "yes") or ("y")`. `"y"` khali text kaadu, so eppudu True (Day 2 gurthunda?).

Correct ways:

```python
answer = "no"
if answer == "yes" or answer == "y":
    print("Continue")
elif answer in ("no", "n"):
    print("Stop")
```

```output
Stop
```


### 9. Okka Line if (Ternary)

```python
marks = 55
status = "Pass" if marks >= 40 else "Fail"
print(status)
```

```output
Pass
```

Chinna rendu options ki matrame vadandi.


### 10. Complete Example: Login Check

```python
username = input("Username: ").strip()
password = input("Password: ")

if username == "":
    print("Username khali ga undi")
elif username != "ravi":
    print("User ledu")
elif password != "py30":
    print("Password tappu")
else:
    print("Welcome", username)
```

```output
Username: ravi
Password: abc
Password tappu
```

Pattern chudandi: **mundu tappu cases anni teesesi**, chivarlo success. Real programs lo ide style. (Nijamaina apps lo password ni code lo ila pettaru, idi practice kosam.)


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

**Extra practice:**

4. Ticket price: age 5 lopu free, 5–17 ki 50, 18–59 ki 100, 60+ ki 70.
5. 3 sides isthe triangle possible aa, ayithe equilateral / isosceles / scalene cheppandi.
6. Oka letter vowel aa consonant aa.

```python
# 4
age = 16
if age < 5:
    price = 0
elif age < 18:
    price = 50
elif age < 60:
    price = 100
else:
    price = 70
print("Ticket:", price)

# 5
a, b, c = 5, 5, 8
if a + b <= c or b + c <= a or a + c <= b:
    print("Triangle kaadu")
elif a == b == c:
    print("Equilateral")
elif a == b or b == c or a == c:
    print("Isosceles")
else:
    print("Scalene")

# 6
letter = "E".lower()
print("Vowel" if letter in "aeiou" else "Consonant")
```

```output
Ticket: 50
Isosceles
Vowel
```

4th lo `elif age < 18` ki `age >= 5` malli rayaledu. Akkadiki vacchindi ante already 5 kanna thakkuva kaadu ani telusu.

**Ivvala ayipoyindi ante:** marks to grade program ni chudakunda rayagalagali.

> **Next Day (Day 5):** Okate pani 100 sarlu cheyali ante 100 lines rayala? Avasaram ledu. Loops!


---


## Day 5 — for Loops & range()

**Ivvala nerchukunedi:** `range()`, sum / count / max patterns, dry run, nested loops.

**Loop** = oka pani ni repeat cheyadam. Placement coding questions lo chala varaku loops tho ne start avuthayi. Ivvala konchem slow ga, clear ga nerchukondi.


### Chinna Pilladiki Cheppinattu

Teacher: "Ground chuttu **5 rounds** kottu." Meeru prathi round ki number cheppukuntaru: 1, 2, 3, 4, 5. Aipoyaka aaguthaaru.

**`for` loop ante ade.** Pai ki enni rounds o cheppali, `i` lo ippudu eh round o untundi.

```python
for i in range(1, 6):
    print("Round", i)
```

```output
Round 1
Round 2
Round 3
Round 4
Round 5
```

`range(1, 6)` lo 6 daggara **gate** undi anukondi. Pai gate daaka velthundi, kani gate ni daatadu. Anduke 5 tho aaguthundi.

Ippudu piggy bank. Roju konni coins vestham:

```python
bank = 0
for coins in [2, 5, 3]:
    bank = bank + coins
    print("Bank lo:", bank)
```

```output
Bank lo: 2
Bank lo: 7
Bank lo: 10
```

Mundu bank khali (`0`). Prathi round lo konni veyyi. Chivarlo motham.

Khali bank ni loop **lopala** pedithe? Roju kotha khali bank techinattu, paatha coins poyinatte!

> **Tip:** Loop = rounds. Piggy bank ni eppudu loop mundu pettu.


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


> **Note:** Ikkadi nunchi **konchem deep**. First time kashtam ga unte skip chesi direct ga **Day 5 Practice** ki vellandi. Tarvatha malli randi.


### 9. Mudu Patterns, Okate Skeleton

Loop questions chala varaku ee mudu lo okati:

| Pattern | Start | Loop lopala |
|---|---|---|
| Sum | `total = 0` | `total += i` |
| Count | `count = 0` | condition True ayithe `count += 1` |
| Product | `result = 1` | `result *= i` |

Product ki start `0` pedithe answer eppudu 0. Anduke `1`.


### 10. Nested Loop ni Slow Motion lo Chuddam

```python
for i in range(1, 4):
    for j in range(1, 3):
        print(i, j)
```

```output
1 1
1 2
2 1
2 2
3 1
3 2
```

Clock laaga: `i` hour hand, `j` minute hand. Minute hand motham tirigaka hour okka step kadulthundi. Total rounds = 3 × 2 = 6.


### 11. Pattern Questions Ela Solve Cheyali?

Prathi pattern ki 3 questions adagandi:

1. Enni **rows**? → outer loop
2. Prathi row lo enni **items**? Row number tho relation enti? → inner loop
3. **Em** print cheyali?

```python
n = 4
for row in range(1, n + 1):
    spaces = " " * (n - row)
    stars = "*" * (2 * row - 1)
    print(spaces + stars)
```

```output
   *
  ***
 *****
*******
```

| Row | Spaces (`n - row`) | Stars (`2 * row - 1`) |
|---|---|---|
| 1 | 3 | 1 |
| 2 | 2 | 3 |
| 3 | 1 | 5 |
| 4 | 0 | 7 |

Mundu table vesthe formula daanantata ade kanipisthundi.


### 12. Loop lo User Input

```python
total = 0
for day in range(1, 4):
    minutes = int(input(f"Day {day} minutes: "))
    total += minutes
print("Total:", total, "Average:", total / 3)
```

```output
Day 1 minutes: 50
Day 2 minutes: 40
Day 3 minutes: 60
Total: 150 Average: 50.0
```


### 13. Prime Check ni Fast Cheyadam

Practice lo 1 nunchi `n` varaku check chestham. Kani square root varaku chalu. 36 factors: `4 × 9` lo 4 dorikithe 9 kuda dorikinatte.

```python
n = 97
is_prime = n > 1
for i in range(2, int(n ** 0.5) + 1):
    if n % i == 0:
        is_prime = False
print(is_prime)
```

```output
True
```

97 ki 97 rounds badulu 8 rounds. "Inka fast ga cheyagalava?" ani interview lo adigithe idi cheppandi.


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

**Extra practice:**

4. Ee pattern print cheyandi: `1`, `1 2`, `1 2 3`, `1 2 3 4`.
5. 1 nunchi 30 lo 3 **and** 5 rendu tho divide ayye numbers.
6. `n` factors anni print cheyandi.

```python
# 4
for row in range(1, 5):
    for col in range(1, row + 1):
        print(col, end=" ")
    print()

# 5
for i in range(1, 31):
    if i % 3 == 0 and i % 5 == 0:
        print(i)

# 6
n = 12
for i in range(1, n + 1):
    if n % i == 0:
        print(i, end=" ")
```

```output
1 
1 2 
1 2 3 
1 2 3 4 
15
30
1 2 3 4 6 12 
```

**Ivvala ayipoyindi ante:** 1 nunchi N sum code raasi, daani dry run table paper meeda veyagalagali.

> **Next Day (Day 6):** Enni sarlu repeat avvalo mundu teliyakapothe? `while` loop.


---


## Day 6 — while, break & continue

**Ivvala nerchukunedi:** condition batti repeat cheyadam, loop ni aapadam, number digits problems, first game.


### Chinna Pilladiki Cheppinattu

Amma: "**Plate khali ayyevaraku** tinu." Enni muddalu? Evariki teliyadu. Plate chusthu tintaru.

- `for` = "**5 rounds** kottu" (number telusu)
- `while` = "**plate khali ayyevaraku** tinu" (number teliyadu)

```python
plate = 3
while plate > 0:
    print("Oka mudda, migilindi:", plate - 1)
    plate = plate - 1
print("Khali!")
```

```output
Oka mudda, migilindi: 2
Oka mudda, migilindi: 1
Oka mudda, migilindi: 0
Khali!
```

`plate = plate - 1` line marchipothe? Mudda teesukuntunnav kani plate thaggatledu. Eppatiki tintune untav! Adhe **infinite loop**. Appudu Ctrl + C.

Rendu special words:

- `break` = "**Aata aapeyyi**, intiki raa"
- `continue` = "Ee **okka round vadiley**, next round aadu"

> **Tip:** `while` rasina prathi sari adugu: "naa plate thagguthunda?"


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


> **Note:** Ikkadi nunchi **konchem deep**. First time kashtam ga unte skip chesi direct ga **Day 6 Practice** ki vellandi. Tarvatha malli randi.


### 7. Okate Program, Rendu Loops

```python
for i in range(1, 4):
    print("for", i)

i = 1
while i <= 3:
    print("while", i)
    i += 1
```

```output
for 1
for 2
for 3
while 1
while 2
while 3
```

| Situation | Loop |
|---|---|
| Enni sarlu telusu, leda list / string meeda | `for` |
| User `q` nokke varaku, correct answer vacche varaku | `while` |


### 8. Loop Aagatledu? Ila Kanukkondi

`while` lo first line ga print pettandi:

```python
n = 40
while n > 1:
    print("n =", n)
    n = n // 3
```

```output
n = 40
n = 13
n = 4
```

Value prathi round lo **condition False ayye vaipu** velthunda? Velthe loop aaguthundi. Value maarakapothe infinite loop.


### 9. Flag Pattern

"Dorikinda leda" ani gurthupettukune variable:

```python
n = 91
divisor = 2
found = False

while divisor * divisor <= n and not found:
    if n % divisor == 0:
        found = True
    else:
        divisor += 1

if found:
    print("Prime kaadu, divide chesindi:", divisor)
else:
    print("Prime")
```

```output
Prime kaadu, divide chesindi: 7
```


### 10. GCD — Chinna Loop, Famous Question

12 and 18 rendinti divide chese pedda number:

```python
a, b = 18, 12
while b != 0:
    print(a, b)
    a, b = b, a % b
print("GCD:", a)
```

```output
18 12
12 6
GCD: 6
```

Idi Euclid method. Rendo number 0 ayye varaku, pedda daanni remainder tho replace chesthunnam.


### 11. break Nested Loop lo

`break` **daggari loop ni matrame** aaputhundi:

```python
for i in range(1, 4):
    for j in range(1, 4):
        if j == 2:
            break
        print(i, j)
```

```output
1 1
2 1
3 1
```

Lopali loop aagindi, bayati loop continue ayindi.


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

**Extra practice:**

4. Number lo enni digits unnayi? (`90210` → 5)
5. Armstrong number: `153` = 1³ + 5³ + 3³. Check cheyandi.
6. User `done` type chese varaku numbers teesukuni sum print cheyandi.

```python
# 4
n = 90210
count = 0
while n > 0:
    count += 1
    n //= 10
print(count)

# 5
n = 153
total = 0
temp = n
while temp > 0:
    total += (temp % 10) ** 3
    temp //= 10
print("Armstrong" if total == n else "Kaadu")
```

```output
5
Armstrong
```

```python
total = 0
while True:
    text = input("Number: ")
    if text == "done":
        break
    total += int(text)
print("Sum:", total)
```

```output
Number: 10
Number: 25
Number: done
Sum: 35
```

**Ivvala ayipoyindi ante:** `for` eppudu, `while` eppudu vadalo okka sentence lo cheppagalagali.

> **Next Day (Day 7):** Kotha topic ledu. Ee week antha nijam ga vachinda leda test cheddam.


---


## Day 7 — Revision & Self-Test 1

Ivvala **kotha topic ledu**. Ee roju skip cheyakandi: revision lekapothe Week 2 kashtam avuthundi.


### Chinna Pilladiki Cheppinattu

Cycle nerchukunnappudu video chusi raadu kada? **Padi, lechi, malli thokkithe** vasthundi. Ivvala alanti roju.

Ee week mana Pai ki nerpinavi:

| Nerchukunnadi | Gurthuku |
|---|---|
| Variable | Peru unna dabba |
| `input()` | Pai question adugutundi, bomma ga raasukuntundi |
| `int()` | Bomma ni number chese machine |
| `//` and `%` | Panchadam, migilindi |
| `if` | Vaana padithe godugu |
| `for` | 5 rounds |
| `while` | Plate khali ayyevaraku |

Ee table lo **right side matrame** chusi, left side enti ani cheppandi. Anni vasthe test start cheyandi. Edaina raakapothe aa day story malli chadavandi, 2 nimishalu chalu.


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

### 8. Output Guess Cheyandi (Run Cheyakunda)

Paper meeda answer rayandi, tarvatha run cheyandi:

```python
# A
x = 5
x += 2
print(x // 2, x % 2)

# B
for i in range(3, 0, -1):
    print(i, end=" ")
print()

# C
n = 10
while n > 0:
    n -= 4
print(n)

# D
print("3" + "4", 3 + 4)

# E
total = 0
for i in range(1, 6):
    if i == 3:
        continue
    total += i
print(total)
```

```output
3 1
3 2 1 
-2
34 7
12
```

| Tappu ayithe | Malli chudandi |
|---|---|
| A | Day 3: `//` and `%` |
| B | Day 5: `range` 3 styles |
| C | Day 6: loop eppudu aaguthundi |
| D | Day 2: text vs number |
| E | Day 6: `continue` |


### 9. Bug Pattandi

Ee program 1 nunchi 5 product (120) ivvali:

```python
result = 0
for i in range(1, 5):
    result *= i
print(result)
```

```output
0
```

Rendu bugs unnayi. **Answer:** start `1` undali (0 tho em multiply chesina 0), and `range(1, 6)` kavali.


### 10. Bonus Program — Simple Calculator

```python
while True:
    op = input("Operation (+ - * / or q): ")
    if op == "q":
        print("Bye")
        break
    if op not in ("+", "-", "*", "/"):
        print("Wrong operation")
        continue

    a = float(input("a: "))
    b = float(input("b: "))

    if op == "+":
        print(a + b)
    elif op == "-":
        print(a - b)
    elif op == "*":
        print(a * b)
    elif b == 0:
        print("Zero tho divide cheyalemu")
    else:
        print(a / b)
```

```output
Operation (+ - * / or q): /
a: 10
b: 4
2.5
Operation (+ - * / or q): x
Wrong operation
Operation (+ - * / or q): q
Bye
```

Ee week topics anni indulo unnayi: input, conversion, conditions, loop, `break`, `continue`.


> **Next Day (Day 8):** Okka variable lo 60 mandi marks. Lists!


---


# PHASE 2 — Collections & Functions


## Day 8 — Lists

**Ivvala nerchukunedi:** chala values okka chota, index, loop, search, 2D lists.

60 students marks store cheyali ante `marks1`, `marks2`... `marks60` ani rayala? Ledu. **Okka list chalu.**


### Chinna Pilladiki Cheppinattu

Ippativaraku okka dabba lo okka vasthuvu. Kani **egg tray** chusara? Okka tray, chala gunthalu, prathi guntha lo oka egg. Tray ki okkate peru.

**List ante egg tray.**

```python
tray = ["red", "blue", "green"]
print(tray[0])
print(tray[2])
```

```output
red
green
```

Gunthala numbers **0 nunchi** start avuthayi. Enduku? Number ante "start nunchi **enni adugulu veyyali**" ani. First guntha daggare unnaru, so 0 adugulu. Third daaniki 2 adugulu.

3 gunthalu unna tray lo `tray[3]` adigithe? 3 adugulu vesthe tray bayata padatharu! Pai "alanti guntha ledu" ani chepthundi: `IndexError`.

Kotha guntha chivara add cheyadam:

```python
tray = ["red", "blue"]
tray.append("yellow")
print(tray)
```

```output
['red', 'blue', 'yellow']
```

> **Tip:** Index = enni adugulu. Lekka 0 nunchi.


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


> **Note:** Ikkadi nunchi **konchem deep**. First time kashtam ga unte skip chesi direct ga **Day 8 Practice** ki vellandi. Tarvatha malli randi.


### 7. Khali List tho Start Chesi Nimpadam

Idi roju vade pattern: khali list → loop → condition → append.

```python
marks = [72, 35, 90, 38, 41]
failed = []

for m in marks:
    if m < 40:
        failed.append(m)

print(failed)
print("Count:", len(failed))
```

```output
[35, 38]
Count: 2
```


### 8. Values Loop vs Index Loop

```python
marks = [72, 45, 90]

for m in marks:
    m = m + 5
print(marks)

for i in range(len(marks)):
    marks[i] = marks[i] + 5
print(marks)
```

```output
[72, 45, 90]
[77, 50, 95]
```

First loop lo `m` ante value copy laanti peru, daanni marchithe list maaradu. List ne marchali ante **index** kavali.


### 9. Rendu Lists Okesari: zip()

```python
names = ["Ravi", "Sita", "Kiran"]
marks = [78, 91, 36]

for name, mark in zip(names, marks):
    print(name, mark)
```

```output
Ravi 78
Sita 91
Kiran 36
```


### 10. Linear Search — Position Kanukkovadam

```python
marks = [72, 45, 90, 38]
target = 90
position = -1

for i in range(len(marks)):
    if marks[i] == target:
        position = i
        break

print(position)
```

```output
2
```

`-1` ante "dorakaledu" ani. Dorikaka `break`, migatha vethakakkarledu.


### 11. 2D List — Rows and Columns

3 students, 2 subjects:

```python
table = [
    [78, 65],
    [91, 88],
    [36, 50],
]

print(table[1][0])

for row in table:
    print(row, "Total:", sum(row))
```

```output
91
[78, 65] Total: 143
[91, 88] Total: 179
[36, 50] Total: 86
```

`table[1][0]` = 2nd row, 1st column. Matrix, game board, Excel sheet anni ila ne.

Column total ki row maarchali, column fix:

```python
table = [[78, 65], [91, 88], [36, 50]]
for col in range(2):
    total = 0
    for row in range(3):
        total += table[row][col]
    print("Subject", col + 1, total)
```

```output
Subject 1 205
Subject 2 203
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

**Extra practice:**

4. List lo even and odd numbers ni rendu lists ga split cheyandi.
5. List sorted order lo unda (chinna nunchi pedda)?
6. 2D list lo motham lo peddadi kanukkondi.

```python
# 4
nums = [4, 7, 10, 3, 8]
even = []
odd = []
for n in nums:
    if n % 2 == 0:
        even.append(n)
    else:
        odd.append(n)
print(even, odd)

# 5
nums = [1, 4, 6, 5]
is_sorted = True
for i in range(len(nums) - 1):
    if nums[i] > nums[i + 1]:
        is_sorted = False
print(is_sorted)

# 6
table = [[5, 12], [9, 3], [20, 1]]
largest = table[0][0]
for row in table:
    for value in row:
        if value > largest:
            largest = value
print(largest)
```

```output
[4, 10, 8] [7, 3]
False
20
```

5th lo `len(nums) - 1` enduku? `nums[i + 1]` last item daatakunda.

**Ivvala ayipoyindi ante:** `max()` lekunda largest number code rayagalagali.

> **Next Day (Day 9):** Lists ni cut cheyadam, sort cheyadam, and oka tricky copy bug.


---


## Day 9 — List Methods & Slicing

**Ivvala nerchukunedi:** add / remove / sort, slicing, copy bug, sorting ela panichesthundi.


### Chinna Pilladiki Cheppinattu

**Slicing** ante cake cut cheyadam. "Ikkada nunchi ikkadiki mukka ivvu."

```python
cake = ["A", "B", "C", "D", "E"]
print(cake[1:4])
```

```output
['B', 'C', 'D']
```

1 daggara kathi pettu, 4 **mundu** kathi pettu. Madhyalo mukka meedi.

Ippudu oka magic trick. Chintu ki inko peru "Bunny". Bunny ki cap pedithe Chintu ki kuda cap untunda? Avunu, **iddaru okkare**!

```python
chintu = ["shirt"]
bunny = chintu
bunny.append("cap")
print(chintu)
```

```output
['shirt', 'cap']
```

`bunny = chintu` kotha pillodini create cheyaledu, **inko peru** pettindi anthe. Nijamga inko pillodu kavali ante xerox teeyali: `.copy()`.

```python
chintu = ["shirt"]
friend = chintu.copy()
friend.append("cap")
print(chintu, friend)
```

```output
['shirt'] ['shirt', 'cap']
```

> **Tip:** `=` ante inko peru. `.copy()` ante xerox.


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


> **Note:** Ikkadi nunchi **konchem deep**. First time kashtam ga unte skip chesi direct ga **Day 9 Practice** ki vellandi. Tarvatha malli randi.


### 7. append vs extend vs +

```python
a = [1, 2]
a.append([3, 4])
print(a, len(a))

b = [1, 2]
b.extend([3, 4])
print(b, len(b))

print([1, 2] + [3, 4])
```

```output
[1, 2, [3, 4]] 3
[1, 2, 3, 4] 4
[1, 2, 3, 4]
```

`append` = **okka item** ga pedthundi (list ayina sare). `extend` = items ni vippi okkokkati add chesthundi.


### 8. Remove Cheyadaniki 3 Ways

| Way | Em ivvali | Lekapothe |
|---|---|---|
| `remove(x)` | Value | `ValueError` |
| `pop(i)` | Index | `IndexError` |
| `del a[i]` | Index | `IndexError` |

```python
a = [10, 20, 30, 20]
a.remove(20)
print(a)

x = a.pop(0)
print(x, a)

if 99 in a:
    a.remove(99)
print(a)
```

```output
[10, 30, 20]
10 [30, 20]
[30, 20]
```

`remove(20)` first 20 ni matrame teesindi. Leni value ki mundu `in` tho check cheyandi.


### 9. Sorting Lopala Ela Panichesthundi? (Bubble Sort)

Daily pani ki `sorted()`. Kani exams lo, interviews lo "sort logic rayandi" ani adugutharu:

```python
nums = [5, 2, 9, 1]

for i in range(len(nums) - 1):
    for j in range(len(nums) - 1 - i):
        if nums[j] > nums[j + 1]:
            nums[j], nums[j + 1] = nums[j + 1], nums[j]
    print("Round", i + 1, nums)
```

```output
Round 1 [2, 5, 1, 9]
Round 2 [2, 1, 5, 9]
Round 3 [1, 2, 5, 9]
```

Pakka pakka values compare chesi, tappu order lo unte swap. Prathi round lo **peddadi chivariki** cheruthundi. Anduke `- i`: chivari `i` items already set.


### 10. Binary Search — Sorted List lo Fast

Dictionary book lo word vethikinattu: madhyalo open chesi, sagam vadileyadam.

```python
nums = [3, 8, 15, 23, 42, 57, 91]
target = 42
low = 0
high = len(nums) - 1
position = -1

while low <= high:
    mid = (low + high) // 2
    print("Checking", nums[mid])
    if nums[mid] == target:
        position = mid
        break
    if nums[mid] < target:
        low = mid + 1
    else:
        high = mid - 1

print("Position:", position)
```

```output
Checking 23
Checking 57
Checking 42
Position: 4
```

7 items lo 3 checks. 1000 items unna 10 checks kanna ekkuva avasaram undadu. **Condition: list sorted ayi undali.**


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

**Extra practice:**

4. Rendu sorted lists ni kalipi oka sorted list.
5. Zeros anni chivariki: `[0, 5, 0, 3, 8]` → `[5, 3, 8, 0, 0]`.
6. List ni sagam ga split cheyandi.

```python
# 4
print(sorted([1, 4, 9] + [2, 3, 10]))

# 5
nums = [0, 5, 0, 3, 8]
result = []
for n in nums:
    if n != 0:
        result.append(n)
result.extend([0] * nums.count(0))
print(result)

# 6
nums = [1, 2, 3, 4, 5, 6]
half = len(nums) // 2
print(nums[:half], nums[half:])
```

```output
[1, 2, 3, 4, 9, 10]
[5, 3, 8, 0, 0]
[1, 2, 3] [4, 5, 6]
```

**Ivvala ayipoyindi ante:** `b = a` enduku copy kaado cheppagalagali.

> **Next Day (Day 10):** Strings: interviews lo ekkuva adige topic lo okati.


---


## Day 10 — Strings in Depth

**Ivvala nerchukunedi:** string indexing, cleaning, split / join, interview string questions.


### Chinna Pilladiki Cheppinattu

**String ante poosala danda.** Prathi poosa oka letter. `"CAT"` = C, A, T ane 3 poosalu.

```python
beads = "CAT"
print(beads[0])
print(len(beads))
print(beads[::-1])
```

```output
C
3
TAC
```

Ee danda ki glue vesaru. Oka poosa matrame marchalemu, **kotha danda** cheyali. Anduke `beads[0] = "B"` ante error.

Rendu useful panulu:

- `split()` = danda ni **katthirinchadam**, mukkalu list lo vasthayi
- `join()` = mukkalani malli **okka daaram lo** ekkinchadam

```python
line = "I love mango"
pieces = line.split()
print(pieces)
print("-".join(pieces))
```

```output
['I', 'love', 'mango']
I-love-mango
```

`"-"` ante mukkala madhya pette mudi.

> **Tip:** String marchalemu, kothadi cheyali. Result ni malli dabba lo pettadam marchipoku.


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


> **Note:** Ikkadi nunchi **konchem deep**. First time kashtam ga unte skip chesi direct ga **Day 10 Practice** ki vellandi. Tarvatha malli randi.


### 7. find, count, in

```python
text = "learn python, build python"

print("python" in text)
print(text.count("python"))
print(text.find("python"))
print(text.find("java"))
```

```output
True
2
6
-1
```

`find()` first position isthundi, lekapothe `-1`.


### 8. Kotha String Build Cheyadam

String marchalemu kabatti, khali string tho start chesi nimputham:

```python
text = "p-y-t-h-o-n"
clean = ""
for ch in text:
    if ch != "-":
        clean += ch
print(clean)
```

```output
python
```


### 9. Character Checks Table

| Method | Eppudu True |
|---|---|
| `isdigit()` | Anni digits |
| `isalpha()` | Anni letters |
| `isalnum()` | Letters leda digits |
| `isupper()` / `islower()` | Capitals / small |
| `isspace()` | Spaces matrame |

Password checker:

```python
password = input("Password: ")

has_digit = False
has_upper = False
for ch in password:
    if ch.isdigit():
        has_digit = True
    if ch.isupper():
        has_upper = True

if len(password) < 8:
    print("8 characters kavali")
elif not has_digit:
    print("Oka number kavali")
elif not has_upper:
    print("Oka capital letter kavali")
else:
    print("Rules ki match ayindi")
```

```output
Password: python2027
Oka capital letter kavali
```


### 10. Real Input Clean Cheyadam

Forms lo users ila type chestharu:

```python
raw = "  RAVI   kumar  "
words = raw.split()
print(words)

name = " ".join(words).title()
print(name)
```

```output
['RAVI', 'kumar']
Ravi Kumar
```

`split()` ki em ivvakapothe enni spaces unna sariga split chesthundi. `split(" ")` ayithe khali items vasthayi.


### 11. Letters ki Numbers: ord() and chr()

```python
print(ord("A"), ord("a"))
print(chr(66))

message = "abc xyz"
secret = ""
for ch in message:
    if ch.isalpha():
        secret += chr((ord(ch) - ord("a") + 3) % 26 + ord("a"))
    else:
        secret += ch
print(secret)
```

```output
65 97
B
def abc
```

Prathi letter 3 steps munduku velthundi: `a` → `d`. `% 26` valla `x` tarvatha malli `a` nunchi start avuthundi.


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

**Extra practice:**

4. Sentence lo prathi word ni reverse cheyandi, order same: `code daily` → `edoc yliad`.
5. `aaabbc` → `a3b2c1`.
6. Email lo username teeyandi: `ravi@example.com` → `ravi`.

```python
# 4
words = "code daily".split()
result = []
for w in words:
    result.append(w[::-1])
print(" ".join(result))

# 5
text = "aaabbc"
output = ""
count = 1
for i in range(1, len(text) + 1):
    if i < len(text) and text[i] == text[i - 1]:
        count += 1
    else:
        output += text[i - 1] + str(count)
        count = 1
print(output)

# 6
print("ravi@example.com".split("@")[0])
```

```output
edoc yliad
a3b2c1
ravi
```

5th konchem tough. Paper meeda `i`, `count`, `output` table vesi chudandi.

**Ivvala ayipoyindi ante:** `split()` and `join()` ki okkokka example chudakunda rayagalagali.

> **Next Day (Day 11):** Tuples and sets: chinna topics, kani correct place lo chala useful.


---


## Day 11 — Tuples & Sets

**Ivvala nerchukunedi:** tuple, set, eppudu edi vadali, unpacking.


### Chinna Pilladiki Cheppinattu

Moodu rakala dabbalu:

- **List** = school bag. Pettochu, teeyochu, order untundi
- **Tuple** = **seal vesina** gift box. Chudochu, marchalemu. Mee birthday laaga: adi maaradu kada
- **Set** = sticker album. **Same sticker rendu sarlu** athikincharu

```python
stickers = ["lion", "tiger", "lion", "lion"]
album = set(stickers)
print(len(stickers), len(album))
```

```output
4 2
```

4 stickers konnaru, kani album lo 2 rakale.

Iddaru friends albums pakkana pedithe:

```python
me = {"lion", "tiger"}
friend = {"tiger", "bear"}
print(me & friend)
print(me - friend)
```

```output
{'tiger'}
{'lion'}
```

- `&` = iddari daggara unnavi
- `-` = naa daggara undi, friend daggara ledu

> **Tip:** Maaredi list, maaranidi tuple, repeat vaddante set.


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


> **Note:** Ikkadi nunchi **konchem deep**. First time kashtam ga unte skip chesi direct ga **Day 11 Practice** ki vellandi. Tarvatha malli randi.


### 7. Tuple Unpacking Prathi Chota

```python
students = [("Ravi", 78), ("Sita", 91), ("Kiran", 36)]

for name, marks in students:
    print(name, "->", marks)

first, *rest = [10, 20, 30, 40]
print(first, rest)
```

```output
Ravi -> 78
Sita -> 91
Kiran -> 36
10 [20, 30, 40]
```

`*rest` ante "migathavi anni".


### 8. Tuple List Sort Cheyadam

Tuples first item tho compare avuthayi, same ayithe second:

```python
data = [(91, "Sita"), (78, "Ravi"), (91, "Anil")]
print(sorted(data))
```

```output
[(78, 'Ravi'), (91, 'Anil'), (91, 'Sita')]
```


### 9. Set nunchi Remove

```python
skills = {"python", "sql"}
skills.discard("java")
skills.discard("sql")
print(skills)
```

```output
{'python'}
```

`discard` leni item ki error ivvadu. `remove` ayithe `KeyError` isthundi.


### 10. Real Example: Attendance

```python
all_students = {"Ravi", "Sita", "Kiran", "Anil"}
monday = {"Ravi", "Sita", "Kiran"}
tuesday = {"Sita", "Anil"}

print("Rendu days:", sorted(monday & tuesday))
print("Okka roju ayina:", sorted(monday | tuesday))
print("Tuesday absent:", sorted(all_students - tuesday))
print("Okka roje vacharu:", sorted(monday ^ tuesday))
```

```output
Rendu days: ['Sita']
Okka roju ayina: ['Anil', 'Kiran', 'Ravi', 'Sita']
Tuesday absent: ['Kiran', 'Ravi']
Okka roje vacharu: ['Anil', 'Kiran', 'Ravi']
```

Idi lists tho cheyali ante nested loops kavali. Set tho okka line.


### 11. Subset Check

```python
required = {"python", "sql"}
my_skills = {"python", "git", "excel"}

print(required <= my_skills)
print("Missing:", required - my_skills)
```

```output
False
Missing: {'sql'}
```


### 12. Set lo List Pettalemu

```python
s = {[1, 2]}
```

```error
TypeError: cannot use 'list' as a set element (unhashable type: 'list')
```

Set items marakunda undali. Badulu tuple: `{(1, 2)}`. Mee Python version batti message konchem veru undochu, `unhashable type: 'list'` ane mukka common.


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

**Extra practice:**

4. Sentence lo enni **different** words unnayi?
5. Rendu lists lo okka daantlo matrame unna items.
6. `(name, marks)` tuples lo 40+ vachina names matrame.

```python
# 4
print(len(set("code daily code small daily".split())))

# 5
print(sorted(set([1, 2, 3]) ^ set([3, 4])))

# 6
students = [("Ravi", 78), ("Kiran", 36), ("Sita", 91)]
passed = []
for name, marks in students:
    if marks >= 40:
        passed.append(name)
print(passed)
```

```output
3
[1, 2, 4]
['Ravi', 'Sita']
```

**Ivvala ayipoyindi ante:** list, tuple, set difference okko sentence lo cheppagalagali.

> **Next Day (Day 12):** Dictionaries: real projects lo prathi chota kanipinche topic.


---


## Day 12 — Dictionaries

**Ivvala nerchukunedi:** key-value data, safe access, counting, grouping, nested data.

Phone contacts lo number ni **peru tho** vethukutharu, "45th contact" ani kaadu. Dictionary kuda anthe.


### Chinna Pilladiki Cheppinattu

School lo shoes rack undi. Prathi arra meeda **peru** undi. Mee shoes kavali ante "7th arra" ani lekka pettaru, **"Chintu"** ani peru chustharu.

**Dictionary ante perlu unna arralu.** Peru = key, lopala unnadi = value.

```python
rack = {"Chintu": "black shoes", "Sita": "white shoes"}
print(rack["Sita"])
```

```output
white shoes
```

Leni peru adigithe Pai kangaru padutundi: `KeyError`. Mariyada ga adagali: "Unte ivvu, lekapothe 'ledu' ani cheppu". Adhe `.get()`.

```python
rack = {"Chintu": "black shoes"}
print(rack.get("Ravi", "ledu"))
```

```output
ledu
```

Ippudu class monitor election. Board meeda prathi peru pakkana geethalu geesthunnam:

```python
votes = {}
for name in ["Sita", "Ravi", "Sita"]:
    votes[name] = votes.get(name, 0) + 1
print(votes)
```

```output
{'Sita': 2, 'Ravi': 1}
```

Middle line = "Ee peru ki ippudu enni geethalu? Lekapothe 0. Inko geetha gey."

> **Tip:** List lo number tho vethukutham, dictionary lo peru tho vethukutham.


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


> **Note:** Ikkadi nunchi **konchem deep**. First time kashtam ga unte skip chesi direct ga **Day 12 Practice** ki vellandi. Tarvatha malli randi.


### 7. Counting Line ni Slow Motion lo

`counts[ch] = counts.get(ch, 0) + 1` word `"aba"` ki:

| Letter | `counts.get(ch, 0)` | Tarvatha `counts` |
|---|---|---|
| `a` | 0 (key ledu) | `{'a': 1}` |
| `b` | 0 (key ledu) | `{'a': 1, 'b': 1}` |
| `a` | 1 | `{'a': 2, 'b': 1}` |


### 8. Grouping Pattern

Counting laantide, kani number badulu **list**:

```python
students = [("Ravi", "ECE"), ("Sita", "CSE"), ("Anil", "ECE")]
groups = {}

for name, branch in students:
    if branch not in groups:
        groups[branch] = []
    groups[branch].append(name)

print(groups)
```

```output
{'ECE': ['Ravi', 'Anil'], 'CSE': ['Sita']}
```

"Branch-wise", "date-wise", "category-wise" ani question lo unte ide pattern.


### 9. Nested Dictionary

```python
college = {
    "101": {"name": "Ravi", "marks": {"C": 88, "Maths": 78}},
    "102": {"name": "Sita", "marks": {"C": 95, "Maths": 90}},
}

print(college["101"]["marks"]["C"])

for roll, info in college.items():
    total = sum(info["marks"].values())
    print(roll, info["name"], total)
```

```output
88
101 Ravi 166
102 Sita 185
```

`college["101"]["marks"]["C"]` ni left nunchi right okkokkati open cheyandi. Address laaga: college → student → marks → subject.


### 10. Value Batti Sort

```python
votes = {"Ravi": 12, "Sita": 30, "Kiran": 21}

names = sorted(votes, key=votes.get, reverse=True)
for name in names:
    print(name, votes[name])
```

```output
Sita 30
Kiran 21
Ravi 12
```

`key=votes.get` ante "prathi name ki daani vote count chusi sort cheyyi". `key` gurinchi Day 18 lo inka chuddam.


### 11. Delete and Check

```python
stock = {"pen": 10, "book": 5}

if "pen" in stock:
    del stock["pen"]

removed = stock.pop("bag", 0)
print(stock, removed)
```

```output
{'book': 5} 0
```

`in` **keys** ni matrame check chesthundi, values ni kaadu.


### 12. Complete Example: Mini Phone Book

```python
contacts = {}

while True:
    action = input("add / find / quit: ").strip().lower()
    if action == "quit":
        break
    elif action == "add":
        name = input("Name: ").strip().lower()
        contacts[name] = input("Phone: ").strip()
        print("Saved")
    elif action == "find":
        name = input("Name: ").strip().lower()
        print(contacts.get(name, "Not found"))
```

```output
add / find / quit: add
Name: Ravi
Phone: 90000
Saved
add / find / quit: find
Name: ravi
90000
add / find / quit: quit
```

Phone number ni `int` cheyaledu, enduku? Daanitho lekkalu cheyyam, mundu 0 unte pothundi. Anduke text.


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

**Extra practice:**

4. List lo ekkuva sarlu vachina item: `[3, 1, 3, 2, 3, 1]` → `3`.
5. Rendu dictionaries kalapandi, common keys values add cheyandi.
6. Words ni first letter batti group cheyandi.

```python
# 4
counts = {}
for n in [3, 1, 3, 2, 3, 1]:
    counts[n] = counts.get(n, 0) + 1
print(max(counts, key=counts.get))

# 5
jan = {"food": 500, "bus": 200}
feb = {"food": 450, "books": 300}
total = jan.copy()
for k, v in feb.items():
    total[k] = total.get(k, 0) + v
print(total)

# 6
groups = {}
for w in ["pen", "book", "paper", "bag"]:
    groups.setdefault(w[0], []).append(w)
print(groups)
```

```output
3
{'food': 950, 'bus': 200, 'books': 300}
{'p': ['pen', 'paper'], 'b': ['book', 'bag']}
```

`setdefault(key, [])` = key lekapothe khali list petti, aa list ivvu. Grouping ki shortcut.

**Ivvala ayipoyindi ante:** letter counting code ni chudakunda rayagalagali.

> **Next Day (Day 13):** Code ni malli malli rayakunda, okka sari raasi eppudaina vadadam: functions.


---


## Day 13 — Functions

**Ivvala nerchukunedi:** functions create cheyadam, `return`, parameters, scope, oka problem ni functions ga split cheyadam.


### Chinna Pilladiki Cheppinattu

Mixer ki pandu isthe juice isthundi. Prathi sari mixer ela panichesthundo alochincharu kada?

**Function ante meeru tayaru chesina machine.** Peru pettu, em veyalo cheppu, em bayataki raavalo cheppu.

```python
def juice(fruit):
    return fruit + " juice"

print(juice("mango"))
print(juice("apple"))
```

```output
mango juice
apple juice
```

- `def juice` = machine tayaru cheyadam
- `(fruit)` = pandu vese chotu
- `return` = juice bayataki vacche gottam

Machine tayaru chesinantha matrana juice raadu. **Switch nokkali**: `juice("mango")`.

**`print` vs `return`:** 
- `print` = juice ni glass goda nunchi **chupinchadam**. Meeru taagaleru
- `return` = glass **mee chethiki ivvadam**. Taagochu, friend ki ivvochu, ice veyochu

```python
def double(n):
    return n * 2

print(double(double(3)))
```

```output
12
```

First machine 6 mana chethiki ichindi, anduke daanni malli machine lo veyagaligam.

> **Tip:** `def` tayaru cheyyi, peru tho piluvu, `return` tho chethiki ivvu.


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


> **Note:** Ikkadi nunchi **konchem deep**. First time kashtam ga unte skip chesi direct ga **Day 13 Practice** ki vellandi. Tarvatha malli randi.


### 7. Function Call lo Em Jaruguthundi?

```python
def square(n):
    print("lopala n =", n)
    result = n * n
    return result

print("start")
answer = square(4)
print("answer =", answer)
```

```output
start
lopala n = 4
answer = 16
```

1. `def` line run ayinappudu lopali code run avvadu, function peru matrame gurthupettukuntundi
2. `square(4)` daggara lopaliki veltundi, `n` = 4
3. `return` tho 16 teesukuni **call chesina chotike** vasthundi


### 8. Pedda Program ni Functions ga Split Cheyadam

Mundu ila untundi: anni okka chota. Tarvatha ila:

```python
def total(marks):
    return sum(marks)

def percentage(marks, max_each=100):
    return total(marks) / (len(marks) * max_each) * 100

def result(marks):
    for m in marks:
        if m < 40:
            return "Fail"
    return "Pass"

def print_report(name, marks):
    print(f"{name}: {total(marks)} | {percentage(marks):.1f}% | {result(marks)}")

print_report("Ravi", [78, 65, 88])
print_report("Kiran", [90, 36, 70])
```

```output
Ravi: 231 | 77.0% | Pass
Kiran: 196 | 65.3% | Fail
```

Prathi function ki **okka pani**. Tappu vasthe aa function lone vethukutharu.


### 9. List ni Function ki Isthe Jagratha

```python
def add_item(items):
    items.append("new")

my_list = ["old"]
add_item(my_list)
print(my_list)
```

```output
['old', 'new']
```

Function lopala marchithe bayata list kuda marindi. Day 9 lo chusina `b = a` laantide: okate list ki rendu perlu.


### 10. Default ga List Pettakandi

```python
def add(item, box=[]):
    box.append(item)
    return box

print(add(1))
print(add(2))
```

```output
[1]
[1, 2]
```

Rendo call ki `[2]` anukuntam, kani paatha list ye migili undi. Default value okka sari matrame create avuthundi. Fix:

```python
def add(item, box=None):
    if box is None:
        box = []
    box.append(item)
    return box

print(add(1))
print(add(2))
```

```output
[1]
[2]
```

Interviews lo adige question idi.


### 11. *args — Enni Values Ayina

```python
def average(*nums):
    return sum(nums) / len(nums)

print(average(10, 20))
print(average(10, 20, 30, 40))
```

```output
15.0
25.0
```


### 12. Recursion — Function Thana ne Pilavadam

```python
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))
```

```output
120
```

`factorial(5)` = 5 × `factorial(4)` = 5 × 4 × `factorial(3)`... `n <= 1` daggara aaguthundi. Aa aage condition ni **base case** antaru. Adi lekapothe `RecursionError`.

First day lo idi weird ga anipisthundi, parledu. `factorial(3)` ni paper meeda expand chesi chudandi.


### 13. Docstring — Function em Chesthundo Rayadam

```python
def is_even(n):
    """n even ayithe True isthundi."""
    return n % 2 == 0

help(is_even)
```

```output
Help on function is_even in module __main__:

is_even(n)
    n even ayithe True isthundi.
```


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

**Extra practice:**

4. `is_palindrome(text)`: capitals, spaces ignore cheyali.
5. `count_if_above(nums, limit)`: limit kanna pedda numbers enni.
6. Recursion tho 1 nunchi n sum.

```python
def is_palindrome(text):
    clean = text.lower().replace(" ", "")
    return clean == clean[::-1]

def count_if_above(nums, limit):
    count = 0
    for n in nums:
        if n > limit:
            count += 1
    return count

def sum_to(n):
    if n == 0:
        return 0
    return n + sum_to(n - 1)

print(is_palindrome("Never odd or even"))
print(count_if_above([10, 50, 70], 40))
print(sum_to(10))
```

```output
True
2
55
```

**Ivvala ayipoyindi ante:** `print` and `return` difference ni oka example tho chupinchagalagali.

> **Next Day (Day 14):** Week 2 revision. Rendu weeks lo nerchukunnavi kalipi programs.


---


## Day 14 — Revision & Self-Test 2

Kotha topic ledu. Ivvala programs lo **lists + dictionaries + functions** kalipi vadatham.


### Chinna Pilladiki Cheppinattu

Rendu weeks ayyayi! Mana daggara unna **toy box** chuddam:

| Toy | Gurthuku |
|---|---|
| List | Egg tray, 0 nunchi lekka |
| `=` vs `.copy()` | Inko peru vs xerox |
| String | Glue vesina poosala danda |
| Tuple | Seal vesina gift box |
| Set | Sticker album, repeat undadu |
| Dictionary | Perlu unna shoes rack |
| Function | Juice machine |

Ivvala ee toys ni **kalipi** aadatham. LEGO laaga: okkokka mukka chinnade, kalipithe illu avuthundi.

Program chudagane bayam vesthe ila adugu: "**Ivvala naaku eh toy kavali?**" Lekka pettala? Dictionary. Malli malli cheyala? Loop. Mundu toy choose cheyyi, tarvatha code.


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

### 6. Output Guess Cheyandi (Run Cheyakunda)

```python
# A
a = [1, 2, 3]
b = a
b[0] = 99
print(a)

# B
print("a-b-c".split("-")[-1])

# C
d = {"x": 1}
d["x"] += 5
print(d.get("y", d["x"]))

# D
def f(n):
    if n > 5:
        return "big"
    print("small")

print(f(3))

# E
print([1, 2, 3, 4, 5][1:4][::-1])
```

```output
[99, 2, 3]
c
6
small
None
[4, 3, 2]
```

| Tappu ayithe | Malli chudandi |
|---|---|
| A | Day 9: copy bug |
| B | Day 10: `split` |
| C | Day 12: `.get()` |
| D | Day 13: `return` lekapothe `None` |
| E | Day 9: slicing |


### 7. Two Sum Fast Version Dry Run

`nums = [2, 7, 11, 15]`, `target = 18`:

| `i` | `n` | `need` | `seen` lo unda? | `seen` tarvatha |
|---|---|---|---|---|
| 0 | 2 | 16 | Ledu | `{2: 0}` |
| 1 | 7 | 11 | Ledu | `{2: 0, 7: 1}` |
| 2 | 11 | 7 | **Undi, index 1** | return `(1, 2)` |

Interview lo code tho paatu ila explain cheyagalagadam chala help avuthundi.


### 8. Mini Project — Shopping Bill

Lists, dictionaries, functions anni kalipi:

```python
prices = {"pen": 10, "book": 60, "bag": 700}

def add_to_cart(cart, item, qty):
    if item not in prices:
        return False
    cart[item] = cart.get(item, 0) + qty
    return True

def cart_total(cart):
    total = 0
    for item, qty in cart.items():
        total += prices[item] * qty
    return total

def print_bill(cart):
    for item, qty in cart.items():
        print(f"{item:<6} x{qty:<3} {prices[item] * qty:>6}")
    print(f"{'Total':<11} {cart_total(cart):>6}")

cart = {}
add_to_cart(cart, "pen", 3)
add_to_cart(cart, "book", 2)
add_to_cart(cart, "pen", 2)
print("Laptop added:", add_to_cart(cart, "laptop", 1))
print_bill(cart)
```

```output
Laptop added: False
pen    x5       50
book   x2      120
Total          170
```

**Mee turn:** `remove_from_cart(cart, item)` function add cheyandi. Item lekapothe crash avvakudadu.


> **Next Day (Day 15):** Errors ni bayapadakunda chadavadam, program crash avvakunda chudadam.


---


# PHASE 3 — Writing Real Programs


## Day 15 — Errors, try/except & Debugging

**Ivvala nerchukunedi:** traceback chadavadam, crash ni aapadam, bug ni step by step pattukovadam.

Errors ravadam ante meeru weak ani kaadu. Experienced developers ki kuda roju vasthayi. Difference okkate: vaallu message **chaduvutharu**.


### Chinna Pilladiki Cheppinattu

Pai ki letter rasaru: "Fridge nunchi **eluka** teesukura". Pai vethiki, akkade nilabadi chepthundi: "Fridge lo eluka ledu. Line 3 lo cheppav." 

**Error ante ade.** Pai mimmalni thittatledu. **Ekkada** aagindo, **enduku** aagindo chepthundi. Chala manchi robo!

Ippudu `try` / `except`. Cycle thokketappudu helmet pettukuntaru. Padatharani kaadu, **okavela** padithe debba thagalakunda.

```python
try:
    number = int("abc")
    print("Number:", number)
except ValueError:
    print("Adi number kaadu, malli cheppu")
```

```output
Adi number kaadu, malli cheppu
```

- `try` = "ee pani **try cheyyi**"
- `except` = "padithe **ila cheyyi**, edavaku"

Helmet lekapothe program akkade aagipoyedi.

> **Tip:** Error vasthe last line chadivi, "Pai naaku em chepthundi?" ani adugu.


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


> **Note:** Ikkadi nunchi **konchem deep**. First time kashtam ga unte skip chesi direct ga **Day 15 Practice** ki vellandi. Tarvatha malli randi.


### 8. Nijamaina Traceback Chaduvudam

Function lopala function lo error vasthe ila kanipisthundi:

```text
Traceback (most recent call last):
  File "report.py", line 8, in <module>
    show("Ravi", [])
  File "report.py", line 5, in show
    print(name, average(marks))
  File "report.py", line 2, in average
    return sum(marks) / len(marks)
ZeroDivisionError: division by zero
```

Kindha nunchi chadavandi:

| Line | Em chepthundi |
|---|---|
| `ZeroDivisionError` | Em ayindi |
| line 2, in `average` | Ekkada pagilindi |
| line 5, in `show` | Daanni evaru pilicharu |
| line 8 | Motham ekkada start ayindi |

Error line 2 lo vachina, **reason line 8**: khali list pampincham. "Ekkada pagilindi" and "enduku pagilindi" veru veru chotlu undochu.


### 9. else and finally

```python
def divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        print("Zero tho divide cheyalemu")
    else:
        print("Answer:", result)
    finally:
        print("Aipoyindi")

divide(10, 4)
divide(10, 0)
```

```output
Answer: 2.5
Aipoyindi
Zero tho divide cheyalemu
Aipoyindi
```

- `else` = error **rakapothe**
- `finally` = error vachina, rakapoyina **eppudu**


### 10. Error Message ni Pattukovadam

```python
try:
    int("abc")
except ValueError as e:
    print("Problem:", e)
```

```output
Problem: invalid literal for int() with base 10: 'abc'
```


### 11. raise — Mana Function ye Error Ivvadam

```python
def set_marks(marks):
    if not 0 <= marks <= 100:
        raise ValueError("Marks 0-100 madhya undali")
    return marks

try:
    set_marks(150)
except ValueError as e:
    print(e)
```

```output
Marks 0-100 madhya undali
```

Tappu data ni silent ga accept cheyadam kanna, ventane error ivvadam better.


### 12. assert tho Chinna Tests

Function correct aa ani prathi sari chetho check cheyakunda:

```python
def grade(marks):
    if marks >= 75:
        return "Distinction"
    if marks >= 40:
        return "Pass"
    return "Fail"

assert grade(75) == "Distinction"
assert grade(74) == "Pass"
assert grade(40) == "Pass"
assert grade(39) == "Fail"
print("All tests passed")
```

```output
All tests passed
```

**Border values** (75, 74, 40, 39) test cheyandi. Bugs ekkuva akkade untayi.


### 13. VS Code Debugger

1. Line number pakkana click cheyandi, red dot (breakpoint) vasthundi
2. **F5** nokkandi, "Python File" select cheyandi
3. Program aa line daggara aaguthundi. Left side lo anni variables values kanipisthayi
4. **F10** nokkithe next line ki velthundi

`print` debugging tho paatu idi kuda ivvala oka sari try cheyandi.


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

**Extra practice:**

3. List nunchi index teesukuni value print cheyandi. Text type chesina, range daatina crash avvakudadu.
4. Mixed list lo numbers matrame sum: `["10", "abc", "20", ""]` → `30`.

```python
items = ["pen", "book", "bag"]
try:
    i = int(input("Index: "))
    print(items[i])
except ValueError:
    print("Number kavali")
except IndexError:
    print("0 nunchi", len(items) - 1, "varaku matrame")
```

```output
Index: 7
0 nunchi 2 varaku matrame
```

```python
total = 0
for text in ["10", "abc", "20", ""]:
    try:
        total += int(text)
    except ValueError:
        print("Skip:", repr(text))
print(total)
```

```output
Skip: 'abc'
Skip: ''
30
```

**Ivvala ayipoyindi ante:** eh error vachina last line chadivi reason cheppagalagali.

> **Next Day (Day 16):** Program close ayina data undipovali: files.


---


## Day 16 — Files: Read & Write

**Ivvala nerchukunedi:** data ni file lo save cheyadam, chadavadam, process chesi kotha file rayadam.

Variables lo data program aagipothe pothundi. File lo pedithe untundi.


### Chinna Pilladiki Cheppinattu

Pai ki oka problem: **nidra pothe anni marchipothundi**. Program aipothe dabbalu anni khali.

Kani meeru em chestharu? Marchipokunda **notebook lo raastharu**. File ante Pai notebook.

```python
with open("notebook.txt", "w", encoding="utf-8") as book:
    book.write("Repu homework undi")

with open("notebook.txt", encoding="utf-8") as book:
    print(book.read())
```

```output
Repu homework undi
```

Moodu letters gurthupettuko:

- `"r"` = **read**, chaduvu
- `"a"` = **add**, chivara raayi
- `"w"` = **kotha page**. Paathavi anni **eraser tho cheripestundi!**

`with` enduku? Notebook vadaka **muyyali** kada. `with` pedithe Pai thane moosesthundi.

> **Tip:** `"w"` = eraser. Vade mundu rendu sarlu alochinchu.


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


> **Note:** Ikkadi nunchi **konchem deep**. First time kashtam ga unte skip chesi direct ga **Day 16 Practice** ki vellandi. Tarvatha malli randi.


### 7. Chadavadaniki 3 Ways

```python
with open("demo.txt", "w", encoding="utf-8") as f:
    f.write("one\ntwo\nthree\n")

with open("demo.txt", encoding="utf-8") as f:
    print(repr(f.read()))

with open("demo.txt", encoding="utf-8") as f:
    print(f.readlines())

with open("demo.txt", encoding="utf-8") as f:
    for number, line in enumerate(f, start=1):
        print(number, line.strip())
```

```output
'one\ntwo\nthree\n'
['one\n', 'two\n', 'three\n']
1 one
2 two
3 three
```

| Way | Eppudu |
|---|---|
| `read()` | Chinna file, motham okesari text ga |
| `readlines()` | Lines list kavali |
| `for line in f` | **Default ga idi.** Pedda file ayina memory problem undadu |

`repr()` hidden `\n` ni kuda chupisthundi. File problems debug ki chala useful.


### 8. File → Process → Kotha File

Real work ekkuva ide shape lo untundi: chadivi, filter chesi, result rayadam.

```python
with open("all_marks.txt", "w", encoding="utf-8") as f:
    f.write("Ravi,78\nKiran,36\nSita,91\nAnil,22\n")

failed = 0
with open("all_marks.txt", encoding="utf-8") as src, open("failed.txt", "w", encoding="utf-8") as out:
    for line in src:
        name, marks = line.strip().split(",")
        if int(marks) < 40:
            out.write(f"{name}\n")
            failed += 1

print("Failed:", failed)
with open("failed.txt", encoding="utf-8") as f:
    print(f.read().split())
```

```output
Failed: 2
['Kiran', 'Anil']
```


### 9. File Ekkada Undi? pathlib

`FileNotFoundError` vasthe mundu Python ekkada vethukuthundo chudandi:

```python
from pathlib import Path

folder = Path("practice_files")
folder.mkdir(exist_ok=True)

file = folder / "hello.txt"
file.write_text("Hello from pathlib", encoding="utf-8")

print(file.exists())
print(file.name, file.suffix)
print(file.read_text(encoding="utf-8"))
```

```output
True
hello.txt .txt
Hello from pathlib
```

`print(Path.cwd())` run chesthe current folder kanipisthundi. Aa folder lo file lekapothe error vasthundi.


### 10. Khali Lines Problem

Chala files chivara khali line untundi. `split` akkada crash avuthundi:

```python
lines = ["Ravi,78\n", "\n", "Sita,91\n"]

for line in lines:
    line = line.strip()
    if not line:
        continue
    name, marks = line.split(",")
    print(name, marks)
```

```output
Ravi 78
Sita 91
```

`if not line: continue` ni alavaatu chesukondi.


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

**Extra practice:**

3. To-do list: tasks file nunchi load chesi numbers tho chupinchi, kotha task add cheyandi.
4. Rendu files ni kalipi moodo file.

```python
from pathlib import Path

file = Path("todo.txt")
tasks = []
if file.exists():
    tasks = file.read_text(encoding="utf-8").splitlines()

tasks.append("Day 16 practice")
tasks.append("SQL revision")

for i, task in enumerate(tasks, start=1):
    print(i, task)

file.write_text("\n".join(tasks), encoding="utf-8")
```

```output
1 Day 16 practice
2 SQL revision
```

Malli run chesthe 4 tasks vasthayi, enduku ante paathavi file lo unnayi.

```python
from pathlib import Path

Path("a.txt").write_text("first\n", encoding="utf-8")
Path("b.txt").write_text("second\n", encoding="utf-8")

combined = Path("a.txt").read_text(encoding="utf-8") + Path("b.txt").read_text(encoding="utf-8")
Path("c.txt").write_text(combined, encoding="utf-8")
print(Path("c.txt").read_text(encoding="utf-8").split())
```

```output
['first', 'second']
```

**Ivvala ayipoyindi ante:** `"w"` and `"a"` difference gurthundali. Idi marchipothe data pothundi.

> **Next Day (Day 17):** Vere vaallu raasina code ni vadukovadam: modules.


---


## Day 17 — Modules: random, datetime, math

**Ivvala nerchukunedi:** ready-made modules, mee own module, `pip`, virtual environment.


### Chinna Pilladiki Cheppinattu

Meeku cake kavali. Rendu ways: anni meere tayaru cheyadam, leda **bakery nunchi** techukovadam.

**Module ante bakery.** Vere vaallu already chesi pettaru. Meeru `import` ani cheppi vadukovadame.

```python
import math
print(math.sqrt(25))
```

```output
5.0
```

- `import math` = "math shop open cheyyi"
- `math.sqrt` = "math shop lo `sqrt` ane item"

Konni shops:

| Shop | Em dorukutundi |
|---|---|
| `random` | Dice, chits teeyadam |
| `datetime` | Calendar |
| `math` | Pedda lekkalu |

`random.choice(["Ravi", "Sita"])` = kallu moosukuni chit teeyadam.

`pip` ante? Mee ooru shop lo lenidi **online order** pettadam. Vachaka mee intlone untundi, `import` chesi vadochu.

> **Tip:** Mee file ki shop peru (`random.py`) pettaku. Pai mee file ni shop anukuntundi!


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


> **Note:** Ikkadi nunchi **konchem deep**. First time kashtam ga unte skip chesi direct ga **Day 17 Practice** ki vellandi. Tarvatha malli randi.


### 7. Module lo Em Undo Telusukovadam

Anni functions gurthupettukovalsina pani ledu. Vethakadam nerchukondi:

```python
import math

print(math.gcd(18, 12))
print("sqrt" in dir(math))
help(math.gcd)
```

`dir(module)` = andulo unna names, `help(function)` = ela vadalo. Official docs: [Python Standard Library](https://docs.python.org/3/library/).


### 8. Dates tho Lekkalu

```python
from datetime import date, timedelta

start = date(2027, 1, 1)

for day in (1, 15, 30):
    d = start + timedelta(days=day - 1)
    print(f"Day {day}: {d.strftime('%d %b, %A')}")
```

```output
Day 1: 01 Jan, Friday
Day 15: 15 Jan, Friday
Day 30: 30 Jan, Saturday
```

Text ni date ga:

```python
from datetime import datetime

d = datetime.strptime("15-04-2027", "%d-%m-%Y")
print(d.year, d.month, d.day)
```

```output
2027 4 15
```

| Code | Artham |
|---|---|
| `%d` | Day (01-31) |
| `%m` | Month number |
| `%b` | Month short name |
| `%Y` | 4 digit year |
| `%H:%M` | Time |


### 9. Counter — Day 12 Counting ki Shortcut

```python
from collections import Counter

words = "code daily code small code".split()
counts = Counter(words)
print(counts["code"])
print(counts.most_common(1))
```

```output
3
[('code', 3)]
```

Interview lo mundu chetho raayandi, tarvatha "Counter kuda undi" ani cheppandi.


### 10. random ni Same ga Repeat Cheyadam

Bug vethikettappudu prathi sari veru numbers vasthe kashtam. `seed` pedithe okate sequence vasthundi:

```python
import random

random.seed(7)
first = [random.randint(1, 6) for i in range(5)]
random.seed(7)
second = [random.randint(1, 6) for i in range(5)]
print(first == second)
```

```output
True
```

(`[... for i in range(5)]` ane style repu nerchukuntam.)


### 11. Virtual Environment — Prathi Project ki Veru Dabba

Project A ki library version 1, project B ki version 2 kavali ante? **venv** prathi project ki separate library folder isthundi.

```bash
python -m venv .venv
```

Activate cheyadam (Windows PowerShell):

```bash
.venv\Scripts\Activate.ps1
```

Mac / Linux:

```bash
source .venv/bin/activate
```

Terminal lo mundu `(.venv)` kanipisthe on ayinatte. Ippudu `python -m pip install ...` ee project ki matrame. `.venv` folder ni GitHub ki pettakandi, `.gitignore` lo rayandi.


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

**Extra practice:**

4. OTP laaga 6 digits number text ga (mundu 0 undochu).
5. Rendu dates madhya enni weeks and days.

```python
import random
from datetime import date

# 4
otp = "".join(random.choice("0123456789") for i in range(6))
print(len(otp), otp.isdigit())

# 5
gap = (date(2027, 4, 15) - date(2027, 1, 1)).days
print(gap // 7, "weeks", gap % 7, "days")
```

```output
6 True
14 weeks 6 days
```

**Ivvala ayipoyindi ante:** oka module import chesi, daantlo function vadagalagali.

> **Next Day (Day 18):** 4 lines loop ni 1 line lo: comprehensions.


---


## Day 18 — List Comprehensions & Sorting with key

**Ivvala nerchukunedi:** comprehensions, `lambda`, sorting rules, `any` / `all`.


### Chinna Pilladiki Cheppinattu

Amma: "Ee basket lo **paaki poyinavi teesesi**, manchi apples matrame ivvu."

Peddaga cheppalante: khali basket teesuko, okkokka apple chudu, manchidi ayithe basket lo vey. Chinnaga cheppalante: "**manchi apples ivvu**."

Rendu okate pani. Comprehension ante chinnaga cheppadam:

```python
sizes = [3, 8, 2, 9]

big = []
for s in sizes:
    if s > 5:
        big.append(s)
print(big)

print([s for s in sizes if s > 5])
```

```output
[8, 9]
[8, 9]
```

`[s for s in sizes if s > 5]` ila chaduvu: "**s ivvu**, sizes lo prathi s ki, **5 kanna pedda** ayithe."

`sorted(..., key=...)` ante line lo nilabettadam. Teacher adugutundi: "**Dene batti** nilabettali? Height aa, age aa?" Aa answer ye `key`.

```python
kids = ["Ravi", "Bo", "Chintu"]
print(sorted(kids, key=len))
```

```output
['Bo', 'Ravi', 'Chintu']
```

Ikkada peru **length** batti nilabettam.

> **Tip:** Mundu pedda loop rayi, adi vachaka chinnaga marchu.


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


> **Note:** Ikkadi nunchi **konchem deep**. First time kashtam ga unte skip chesi direct ga **Day 18 Practice** ki vellandi. Tarvatha malli randi.


### 8. Loop ni Comprehension ga Marche 3 Steps

```text
result = []                      1. Khali list line teeseyandi
for m in marks:                  2. append lopali daanni mundu pettandi
    if m >= 40:                  3. for, if ni ade order lo pettandi
        result.append(m + 5)

result = [m + 5 for m in marks if m >= 40]
```

```python
marks = [78, 35, 60]
print([m + 5 for m in marks if m >= 40])
```

```output
[83, 65]
```


### 9. Rendu Rules tho Sort

Marks ekkuva mundu, same marks unte name ABC order:

```python
students = [("Sita", 91), ("Ravi", 78), ("Anil", 91)]
ranked = sorted(students, key=lambda s: (-s[1], s[0]))
print(ranked)
```

```output
[('Anil', 91), ('Sita', 91), ('Ravi', 78)]
```

Key tuple isthe mundu first value, same ayithe second compare avuthundi. Number mundu `-` pedithe order reverse.


### 10. any() and all()

```python
marks = [78, 35, 60]
print("Okati ayina fail:", any(m < 40 for m in marks))
print("Anni pass:", all(m >= 40 for m in marks))
```

```output
Okati ayina fail: True
Anni pass: False
```

Day 13 lo `result()` function lo loop rasam kada? `all()` tho okka line.


### 11. map and filter

Vere vaalla code lo ivi kanipisthayi, chadavadam raavali:

```python
nums = [1, 2, 3, 4]
print(list(map(lambda n: n * 2, nums)))
print(list(filter(lambda n: n % 2 == 0, nums)))

print([n * 2 for n in nums])
print([n for n in nums if n % 2 == 0])
```

```output
[2, 4, 6, 8]
[2, 4]
[2, 4, 6, 8]
[2, 4]
```

Rendu same. Beginners ki comprehension chadavadam easy.


### 12. 2D Data tho

```python
table = [[78, 65], [91, 88], [36, 50]]

totals = [sum(row) for row in table]
flat = [value for row in table for value in row]
print(totals)
print(flat)
```

```output
[143, 179, 86]
[78, 65, 91, 88, 36, 50]
```

Rendu `for` lu unte **left nunchi right**: bayati loop mundu. Antha kanna ekkuva complex ayithe normal loop rayandi.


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

**Extra practice:**

4. Sentence lo prathi word length dictionary.
5. `{"Ravi": 78, "Kiran": 36}` nunchi pass ayina vaallani matrame kotha dictionary.
6. Dates `["05-02", "12-01", "20-02"]` (day-month) ni month, tarvatha day batti sort cheyandi.

```python
print({w: len(w) for w in "learn python daily".split()})

marks = {"Ravi": 78, "Kiran": 36, "Sita": 91}
print({n: m for n, m in marks.items() if m >= 40})

dates = ["05-02", "12-01", "20-02"]
print(sorted(dates, key=lambda d: (d[3:], d[:2])))
```

```output
{'learn': 5, 'python': 6, 'daily': 5}
{'Ravi': 78, 'Sita': 91}
['12-01', '05-02', '20-02']
```

**Ivvala ayipoyindi ante:** paatha loops lo 3 ni comprehension ga marchagalagali.

> **Next Day (Day 19):** Data and functions ni okka chota pettadam: classes.


---


## Day 19 — Classes & Objects (OOP Basics)

**Ivvala nerchukunedi:** class, object, `self`, methods, inheritance, interview OOP basics.


### Chinna Pilladiki Cheppinattu

**Class ante biscuit mould.** Mould tinalemu kada? Daanitho **biscuits** chestham. Biscuit = object.

Okka mould, enni biscuits kavalante anni. Prathi biscuit meeda veru cream veyochu.

```python
class Dog:
    def __init__(self, name):
        self.name = name

    def bark(self):
        print(self.name, "says Bow!")

a = Dog("Tommy")
b = Dog("Tiger")
a.bark()
b.bark()
```

```output
Tommy says Bow!
Tiger says Bow!
```

- `class Dog` = kukka mould
- `Dog("Tommy")` = mould nunchi oka kukka tayaru
- `__init__` = puttagane **peru pettadam**
- `self` = "**nenu**"

`self` chala mandiki confuse. Class lo teacher "nee peru cheppu" ante prathi pillodu "**naa** peru..." ani thana pere chepthadu. "Naa" ane word okkate, kani evaru cheppithe vaalla peru. `self.name` = "**naa** peru". Tommy ki Tommy, Tiger ki Tiger.

> **Tip:** Class = mould, object = biscuit, `self` = "nenu".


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


> **Note:** Ikkadi nunchi **konchem deep**. First time kashtam ga unte skip chesi direct ga **Day 19 Practice** ki vellandi. Tarvatha malli randi.


### 7. Asalu Class Enduku? Mundu, Tarvatha

Dictionary and functions tho:

```python
student = {"name": "Ravi", "marks": 78}

def is_passed(student):
    return student["marks"] >= 40

print(is_passed(student))
```

```output
True
```

Idi 2 functions unnappudu bane untundi. 15 functions, 5 types data unte eh function eh data ki sambandhincho gurthundadu. Class **data ni, daani functions ni okka chota** kattesthundi. Chinna scripts ki class avasaram ledu, adi kuda gurthupettukondi.


### 8. self ni Slow Motion lo

`s1.add_bonus(5)` ani rasthe Python daanni `Student.add_bonus(s1, 5)` ga run chesthundi:

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def add_bonus(self, extra):
        self.marks += extra

s1 = Student("Ravi", 70)
s2 = Student("Sita", 90)

s1.add_bonus(5)
Student.add_bonus(s2, 2)
print(s1.marks, s2.marks)
```

```output
75 92
```

`s1` marks marinappudu `s2` maaraledu. Prathi object ki **thana data** untundi.


### 9. Class Variable vs Object Variable

```python
class Student:
    college = "ABC College"
    count = 0

    def __init__(self, name):
        self.name = name
        Student.count += 1

a = Student("Ravi")
b = Student("Sita")
print(a.college, b.college)
print(Student.count)
```

```output
ABC College ABC College
2
```

- `college`, `count` = andariki common
- `self.name` = prathi object ki veru


### 10. Polymorphism Example

```python
class Circle:
    def __init__(self, r):
        self.r = r

    def area(self):
        return round(3.14159 * self.r ** 2, 2)

class Square:
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side ** 2

for shape in [Circle(2), Square(3)]:
    print(type(shape).__name__, shape.area())
```

```output
Circle 12.57
Square 9
```

Loop ki shape edo teliyadu. `area()` ani pilusthundi, prathi class thana way lo lekkisthundi.


### 11. Parent Method ni Marchadam (Overriding)

```python
class Account:
    def fee(self):
        return 100

class StudentAccount(Account):
    def fee(self):
        return super().fee() - 100

print(Account().fee(), StudentAccount().fee())
```

```output
100 0
```

`super()` = parent version ni pilavadam.


### 12. Complete Example: Class Object lu Vaadukovadam

```python
class Book:
    def __init__(self, title):
        self.title = title
        self.available = True

class Library:
    def __init__(self):
        self.books = {}

    def add(self, title):
        self.books[title] = Book(title)

    def borrow(self, title):
        book = self.books.get(title)
        if book is None:
            return "Ee book ledu"
        if not book.available:
            return "Already teesukunnaru"
        book.available = False
        return "Teesukondi"

lib = Library()
lib.add("Python Basics")
print(lib.borrow("Python Basics"))
print(lib.borrow("Python Basics"))
print(lib.borrow("Java"))
```

```output
Teesukondi
Already teesukunnaru
Ee book ledu
```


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

**Extra practice:** paina `Library` ki `return_book(title)` and `available_books()` methods add cheyandi.

```python
class Library:
    def __init__(self, titles):
        self.available = {t: True for t in titles}

    def borrow(self, title):
        if self.available.get(title):
            self.available[title] = False
            return True
        return False

    def return_book(self, title):
        if title in self.available:
            self.available[title] = True

    def available_books(self):
        return [t for t, free in self.available.items() if free]

lib = Library(["Python", "SQL"])
lib.borrow("Python")
print(lib.available_books())
lib.return_book("Python")
print(lib.available_books())
```

```output
['SQL']
['Python', 'SQL']
```

Ikkada `Book` class lekunda dictionary tho chesam. Rendu correct. Data simple unte simple way ye better.

**Ivvala ayipoyindi ante:** `self` ante enti ani friend ki cheppagalagali. First day lo motham artham kakapoyina parledu, Week 4 tarvatha malli chadavandi.

> **Next Day (Day 20):** Excel sheets and web APIs vade formats: CSV and JSON.


---


## Day 20 — CSV & JSON

**Ivvala nerchukunedi:** CSV read / write, JSON, nested JSON, real data clean cheyadam.


### Chinna Pilladiki Cheppinattu

**CSV** = teacher **attendance register**. Prathi line oka student, commas tho gadulu.

```text
name,marks
Ravi,78
Sita,91
```

**JSON** = **school bag lopala pouch, pouch lopala pencil**. Okadaani lopala okati pettochu.

```python
import json

bag = json.loads('{"owner": "Chintu", "pouch": ["pen", "eraser"]}')
print(bag["owner"])
print(bag["pouch"][1])
```

```output
Chintu
eraser
```

`bag["pouch"][1]` = "bag teruvu → pouch teruvu → rendo vasthuvu (0, **1**)". Okko sari okko zip!

Register lo rasina `78` Pai ki malli **bomma** (Day 2). Lekka pettali ante `int()` machine lo veyali.

> **Tip:** Table ayithe CSV, okadaani lopala okati ayithe JSON.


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


> **Note:** Ikkadi nunchi **konchem deep**. First time kashtam ga unte skip chesi direct ga **Day 20 Practice** ki vellandi. Tarvatha malli randi.


### 6. Comma Data lone Unte?

`line.split(",")` enduku chaladu? Chudandi:

```python
import csv

with open("books.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["title", "price"])
    writer.writerow(["C, Made Easy", 300])

with open("books.csv", encoding="utf-8") as f:
    line = f.readlines()[1].strip()
    print(line)
    print(line.split(","))

with open("books.csv", newline="", encoding="utf-8") as f:
    print(list(csv.reader(f))[1])
```

```output
"C, Made Easy",300
['"C', ' Made Easy"', '300']
['C, Made Easy', '300']
```

`csv` module quotes ni correct ga handle chesthundi. Anduke CSV ki eppudu `csv` module.


### 7. Real CSV lo Dirty Data

```python
import csv

with open("raw.csv", "w", newline="", encoding="utf-8") as f:
    f.write("name,marks\n Ravi ,78\nSita,\nKiran,abc\nAnil,55\n")

good = []
problems = []
with open("raw.csv", newline="", encoding="utf-8") as f:
    for number, row in enumerate(csv.DictReader(f), start=2):
        name = row["name"].strip()
        try:
            good.append({"name": name, "marks": int(row["marks"])})
        except ValueError:
            problems.append(f"line {number}: {name} marks = {row['marks']!r}")

print(good)
for p in problems:
    print(p)
```

```output
[{'name': 'Ravi', 'marks': 78}, {'name': 'Anil', 'marks': 55}]
line 3: Sita marks = ''
line 4: Kiran marks = 'abc'
```

Tappu rows ni **silent ga skip cheyakandi**, ekkada problem undo cheppandi. `start=2` enduku ante line 1 header.


### 8. Nested JSON Chadavadam

Web APIs ila ne data isthayi:

```python
import json

text = """
{
  "city": "Hyderabad",
  "days": [
    {"day": "Mon", "temp": {"min": 19, "max": 31}},
    {"day": "Tue", "temp": {"min": 18, "max": 29}}
  ]
}
"""

data = json.loads(text)
print(data["days"][0]["temp"]["max"])

for d in data["days"]:
    print(d["day"], d["temp"]["min"], "-", d["temp"]["max"])
```

```output
31
Mon 19 - 31
Tue 18 - 29
```

Pedda JSON vasthe **okko step** ki `print` cheyandi: `data.keys()`, `data["days"]`, `data["days"][0]`. Structure artham avuthundi.


### 9. JSON and Python Differences

| Python | JSON |
|---|---|
| `True` / `False` | `true` / `false` |
| `None` | `null` |
| tuple | list ga maaruthundi |
| `{1: "a"}` | key text avuthundi: `{"1": "a"}` |

```python
import json

data = {"name": "రవి", "passed": True, "phone": None}
print(json.dumps(data, ensure_ascii=False))
```

```output
{"name": "రవి", "passed": true, "phone": null}
```

Telugu text correct ga kanipinchali ante `ensure_ascii=False`.


### 10. CSV → JSON Convert

```python
import csv
import json

with open("students.csv", newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))

for row in rows:
    row["marks"] = int(row["marks"])

print(json.dumps(rows[:2], indent=2))
```

```output
[
  {
    "name": "Ravi",
    "branch": "ECE",
    "marks": 78
  },
  {
    "name": "Sita",
    "branch": "CSE",
    "marks": 91
  }
]
```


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

**Extra practice:**

3. `students.csv` ni marks batti sort chesi `ranked.csv` lo rank column tho save cheyandi.
4. Settings JSON: file lekapothe default settings tho create cheyali.

```python
import csv
import json
from pathlib import Path

# 3
with open("students.csv", newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))
rows.sort(key=lambda r: int(r["marks"]), reverse=True)

with open("ranked.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["rank", "name", "marks"])
    for rank, r in enumerate(rows, start=1):
        writer.writerow([rank, r["name"], r["marks"]])
print(Path("ranked.csv").read_text(encoding="utf-8").split())

# 4
file = Path("settings.json")
if not file.exists():
    file.write_text(json.dumps({"goal_minutes": 50}), encoding="utf-8")
print(json.loads(file.read_text(encoding="utf-8")))
```

```output
['rank,name,marks', '1,Sita,91', '2,Ravi,78', '3,Kiran,36']
{'goal_minutes': 50}
```

**Ivvala ayipoyindi ante:** CSV file chadivi average print cheyagalagali.

> **Next Day (Day 21):** Last revision. Tarvatha antha projects ye!


---


## Day 21 — Revision & Self-Test 3


### Chinna Pilladiki Cheppinattu

Moodu weeks! Mana Pai ippudu chala nerchukundi:

| Nerchukunnadi | Gurthuku |
|---|---|
| Error | Pai help adagadam |
| `try` / `except` | Helmet |
| File | Pai notebook, `"w"` eraser |
| Module | Bakery |
| Comprehension | "Manchi apples ivvu" |
| Class | Biscuit mould |
| `self` | "Nenu" |
| CSV / JSON | Register / bag lopala pouch |

Ee week test taruvatha **project** start. Ippativaraku mukkalu nerchukunnam, next week illu kadatham.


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

### 5. Output Guess Cheyandi

```python
# A
try:
    print("start")
    int("x")
    print("end")
except ValueError:
    print("error")

# B
print([n * n for n in range(5) if n % 2])

# C
class Box:
    def __init__(self, size):
        self.size = size

a = Box(5)
b = a
b.size = 9
print(a.size)

# D
import json
print(type(json.loads('{"n": 5}')["n"]))
```

```output
start
error
[1, 9]
9
<class 'int'>
```

| Tappu ayithe | Malli chudandi |
|---|---|
| A | Day 15: `try` lo error tarvatha migatha lines run avvavu |
| B | Day 18: filter. `n % 2` 1 ayithe True |
| C | Day 9 and 19: rendu perlu, okate object |
| D | Day 20: JSON numbers type gurthupettukuntundi, CSV kaadu |


### 6. Mini Project — Study Log

Week 3 topics anni okka program lo: CSV, dates, functions, errors.

```python
import csv
from pathlib import Path

FILE = Path("study_log.csv")

def add_entry(day, topic, minutes):
    is_new = not FILE.exists()
    with open(FILE, "a", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        if is_new:
            writer.writerow(["date", "topic", "minutes"])
        writer.writerow([day, topic, minutes])

def report():
    totals = {}
    with open(FILE, newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            topic = row["topic"]
            totals[topic] = totals.get(topic, 0) + int(row["minutes"])
    return totals

add_entry("2027-01-20", "python", 50)
add_entry("2027-01-20", "sql", 30)
add_entry("2027-01-21", "python", 45)

for topic, minutes in sorted(report().items()):
    print(f"{topic:<8} {minutes // 60}h {minutes % 60}m")
```

```output
python   1h 35m
sql      0h 30m
```

**Mee turn:** eh date na ekkuva chadivaro kanukkone `best_day()` function rayandi.


> **Next Day (Day 22):** Project 1: Expense Tracker start.


---


# PHASE 4 — Projects & GitHub


## Day 22 — Project 1: Expense Tracker (Plan + Core Functions)

3 days lo **Expense Tracker** build cheddam: roju kharchu add cheyadam, chudadam, category-wise total, file lo save.


### Chinna Pilladiki Cheppinattu

Mee daggara **piggy bank diary** undi anukondi. Kharchu petti prathi sari raastharu:

- Chocolate: 10
- Bus: 25
- Chocolate: 5

Nela chivarlo "**chocolates ki entha poyindi?**" ani adigithe diary chusi lekka pedatharu: 15.

Mana project ade diary, kani lekka **Pai pedutundi**.

Prathi kharchu = oka **chinna card** (dictionary). Anni cards = oka **box** (list).

```python
box = [
    {"item": "chocolate", "money": 10},
    {"item": "bus", "money": 25},
    {"item": "chocolate", "money": 5},
]

total = 0
for card in box:
    if card["item"] == "chocolate":
        total = total + card["money"]
print(total)
```

```output
15
```

Box nunchi okkokka card theesi, chocolate ayithe piggy bank lo (Day 5) kaluputhunnam. Ivvala ide idea ni 3 machines (functions) ga chestham: **card veyyi, cards chupinchu, lekka pettu**.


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


### 4. Code ni Line by Line Chuddam

`f"{e['date']}  {e['category']:<10} {e['amount']:>8.2f}"` lo:

| Mukka | Artham |
|---|---|
| `e['date']` | Ee expense date. f-string bayata `"` unte lopala `'` vadandi |
| `:<10` | 10 characters chotu, left ki |
| `:>8.2f` | 8 characters chotu, right ki, 2 decimals |

`category_totals` dry run:

| Expense | `totals` tarvatha |
|---|---|
| food 60 | `{'food': 60.0}` |
| bus 25 | `{'food': 60.0, 'bus': 25.0}` |
| food 45.5 | `{'food': 105.5, 'bus': 25.0}` |


### 5. Decisions — Interview lo Adugutharu

| Question | Mana answer |
|---|---|
| Dictionary enduku, list kaadu? | `e["amount"]` clear. `e[2]` ante enti ani gurthundadu |
| `expenses` ni parameter ga enduku pampincham? | Function ki test data ivvachu, okkate global list meeda depend avvadu |
| `float(amount)` enduku? | Rs 45.50 laanti amounts, text ga vachina convert avuthundi |


### 6. Tests Rayandi

```python
def category_totals(expenses):
    totals = {}
    for e in expenses:
        cat = e["category"]
        totals[cat] = totals.get(cat, 0) + e["amount"]
    return totals

assert category_totals([]) == {}
assert category_totals([{"category": "bus", "amount": 20}]) == {"bus": 20}
assert category_totals([
    {"category": "bus", "amount": 20},
    {"category": "bus", "amount": 5},
]) == {"bus": 25}
print("OK")
```

```output
OK
```

Khali list, okka item, repeat items: ee 3 cases prathi function ki alochinchandi.


### 7. 50 Minutes Ela Vadali

| Time | Pani |
|---|---|
| 10 min | Mee Day 21 plan ni paina plan tho compare |
| 25 min | 3 functions type chesi, okkokkati test |
| 10 min | `total_spent` and tests |
| 5 min | Repu "save" ela cheyalo oka line lo raasukondi |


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


### Chinna Pilladiki Cheppinattu

Gurthunda? Pai nidra pothe anni marchipothundi (Day 16). Ivvala Pai ki rendu panulu nerputham:

- **save** = nidra mundu cards anni **notebook lo raayi**
- **load** = nidra lechaka notebook **chaduvu**

First day notebook ye undadu kada? Appudu Pai edavakudadu. "Notebook ledu? Sare, **khali box tho start** cheddam" ani anali. Anduke `load()` lo `except FileNotFoundError: return []` undi.

**Correct ga panichesthunda ela telusukovali?** Rasi, malli chadivi, **same** unda ani chudu. Friend ki secret cheppi "naaku malli cheppu" ani adiginattu.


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


### 4. save() lo Prathi Line

| Line | Enduku |
|---|---|
| `newline=""` | Windows lo khali lines rakunda |
| `fieldnames=FIELDS` | Columns order fix |
| `writeheader()` | First line: `date,category,amount` |
| `writerows(expenses)` | List lo anni dictionaries okesari |

`load()` lo `return []` valla first time run chesina `main` code ki special case avasaram ledu. Khali list kuda list ye.


### 5. File Paadaithe?

Evaraina CSV open chesi amount lo text pedithe `float()` crash avuthundi. Safe version:

```python
def clean_rows(rows):
    good = []
    skipped = 0
    for row in rows:
        try:
            row["amount"] = float(row["amount"])
        except (ValueError, TypeError):
            skipped += 1
            continue
        good.append(row)
    if skipped:
        print(skipped, "bad rows skipped")
    return good

rows = [
    {"date": "2027-01-05", "category": "food", "amount": "60"},
    {"date": "2027-01-06", "category": "bus", "amount": "abc"},
]
print(clean_rows(rows))
```

```output
1 bad rows skipped
[{'date': '2027-01-05', 'category': 'food', 'amount': 60.0}]
```

> **Caution:** Skip chesina tarvatha malli `save()` chesthe aa bad rows file nunchi permanent ga pothayi. Anduke mundu user ki cheppadam important.


### 6. Round Trip Test

Save chesi, load chesthe **same data** raavali. Idi file code ki best test:

```python
import csv

def save(expenses, path):
    with open(path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=["date", "category", "amount"])
        writer.writeheader()
        writer.writerows(expenses)

def load(path):
    with open(path, newline="", encoding="utf-8") as f:
        rows = list(csv.DictReader(f))
    for row in rows:
        row["amount"] = float(row["amount"])
    return rows

data = [{"date": "2027-01-05", "category": "tea, snacks", "amount": 45.5}]
save(data, "round.csv")
assert load("round.csv") == data
print("Round trip OK")
```

```output
Round trip OK
```

Category lo comma pettam kavalane. `csv` module daanni kuda handle chesindi.


### Day 23 Task

Mee `tracker.py` lo unna 3 functions unchi, kindha unna test code (`my = []` nunchi) teeseyandi. Repu adi module ga vadatham.

**Alochinchandi:** Prathi expense add chesina ventane save cheyala, leda program chivarlo okka sari aa? Madhyalo laptop off ayithe em avuthundi? Repu answer chuddam.

> **Next Day (Day 24):** Menu petti project complete cheddam.


---


## Day 24 — Project 1: Menu & Finish


### Chinna Pilladiki Cheppinattu

Diary ready, notebook ready. Ippudu **menu card** kavali. Hotel lo server vachi: "Idli, dosa, bill?" ani adugutadu. Meeru cheppindi testhadu, malli vasthadu. "**Bill**" ane varaku.

```python
while True:
    order = input("idli / dosa / bill: ")
    if order == "bill":
        print("Bye!")
        break
    print("Idigo mee", order)
```

```output
idli / dosa / bill: idli
Idigo mee idli
idli / dosa / bill: bill
Bye!
```

Mana project lo ade: `1` Add, `2` Show, `3` Summary, `4` Exit. Kindha program pedda ga kanipisthundi, kani **anni meeku telisina chinna machines ye**. Okko function vidiga chadavandi, motham okesari kaadu.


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

### 5. Program Flow

```text
main()
  load()  ->  expenses list
  loop:
    menu chupinchu
    1 -> add()      -> read_amount() -> save()
    2 -> show()
    3 -> summary()
    4 -> break
```

`add()` ki file gurinchi teliyadu, `save()` ni pilusthundi. Repu CSV badulu database vadina `save` and `load` matrame maarchali. **Functions ga split cheyadam valla vacche labham ide.**


### 6. Feature Example: Last Expense Delete

Feature add cheyadaniki 3 steps: function → menu text → `elif`.

```python
def delete_last(expenses):
    if not expenses:
        print("Delete cheyadaniki em ledu")
        return
    last = expenses[-1]
    answer = input(f"Delete {last['category']} {last['amount']}? (y/n): ")
    if answer.strip().lower() == "y":
        expenses.pop()
        print("Deleted")

data = [{"category": "food", "amount": 60.0}, {"category": "bus", "amount": 25.0}]
delete_last(data)
print(len(data))
```

```output
Delete bus 25.0? (y/n): y
Deleted
1
```

Delete mundu **confirm** adagandi. Main program lo pettetappudu `expenses.pop()` tarvatha `save(expenses)` marchipokandi.


### 7. Feature Example: Month Filter

```python
def by_month(expenses, month):
    return [e for e in expenses if e["date"].startswith(month)]

data = [
    {"date": "2027-01-05", "amount": 60.0},
    {"date": "2027-02-01", "amount": 25.0},
]
print(len(by_month(data, "2027-01")))
```

```output
1
```

Date ni `YYYY-MM-DD` lo pettam kabatti `startswith` panichesindi. Text sort chesina correct date order vasthundi.


> **Next Day (Day 25):** Project 2: Quiz App.


---


## Day 25 — Project 2: Quiz App (Questions in JSON)

Mee subject questions tho quiz app. Friends tho kuda aadinchochu.


### Chinna Pilladiki Cheppinattu

Friends tho **quiz aata** aadara? Quiz master daggara cards untayi. Prathi card meeda: question, options, venaka correct answer.

Mana aata lo:

- Cards = `questions.json` file
- Quiz master = Pai

Ivvala **cards tayaru** chesi, Pai ki chadavadam nerputham. Card ila:

```python
card = {
    "question": "Aavu enni kaallu?",
    "options": ["2", "4", "6"],
    "answer": 2,
}
print(card["question"])
print(card["options"][1])
```

```output
Aavu enni kaallu?
4
```

Question lu veru file lo enduku? Kotha cards add cheyali ante quiz master ni marchakkarledu, **cards matrame** marchithe chalu.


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


### 4. Data Correct aa? Mundu Check Cheyandi

10 questions chetho raasthe okka tappu ayina untundi. Quiz madhyalo crash avvakunda, start lone check:

```python
def check_questions(questions):
    errors = []
    for i, q in enumerate(questions, start=1):
        for field in ("question", "options", "answer"):
            if field not in q:
                errors.append(f"Q{i}: '{field}' ledu")
        if "options" in q and "answer" in q:
            if not 1 <= q["answer"] <= len(q["options"]):
                errors.append(f"Q{i}: answer number tappu")
    return errors

sample = [
    {"question": "2 + 2?", "options": ["3", "4"], "answer": 2},
    {"question": "5 % 2?", "options": ["1", "2"], "answer": 3},
    {"question": "Type of 'a'?", "options": ["str", "int"]},
]
for e in check_questions(sample):
    print(e)
```

```output
Q2: answer number tappu
Q3: 'answer' ledu
```


### 5. Manchi Question Ela Rayali?

- Oka question lo **okate** vishayam adagandi
- Tappu options kuda **nijam anipinchela** undali. `10 // 3` ki `3.33` manchi wrong option, `apple` kaadu
- Mee internal exam lo tappu chesina topics nunchi mundu rayandi


### 6. Python nunchi Questions Add Cheyadam

JSON lo comma mistakes tappinchukovali ante:

```python
import json

def add_question(path, question, options, answer):
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    data.append({"question": question, "options": options, "answer": answer})
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    return len(data)

with open("practice_q.json", "w", encoding="utf-8") as f:
    f.write("[]")

print(add_question("practice_q.json", "2 ** 3?", ["6", "8"], 2))
print(add_question("practice_q.json", "len('abc')?", ["2", "3"], 2))
```

```output
1
2
```


### Day 25 Task

Mee semester subject nunchi **10 questions** raasi JSON lo pettandi. Idi chesetappude subject revision kuda aipothundi.

> **Next Day (Day 26):** Question adagadam, answer check cheyadam.


---


## Day 26 — Project 2: Ask, Check & Score


### Chinna Pilladiki Cheppinattu

Quiz master pani okka card tho chuddam:

1. Question chaduvu
2. Options chupinchu
3. Answer adugu
4. Pichi answer cheppithe ("99"), "**option number cheppu**" ani malli adugu
5. Correct aa kaada cheppu

Anthe. `ask()` function lo ee 5 lines ye unnayi, code lo.

Chinna magic: manam options **1, 2, 3** ani lekka pedatham, Pai **0, 1, 2** ani (egg tray gurthunda?). Anduke okati thaggisthunnam: `answer - 1`.

```python
options = ["2", "4", "6"]
answer = 2
print(options[answer - 1])
```

```output
4
```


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


### 4. Input Check Line Vippi Chuddam

`choice.isdigit() and 1 <= int(choice) <= len(q["options"])`

| User type | `isdigit()` | Range check | Result |
|---|---|---|---|
| `abc` | False | Run avvadu | Malli adugu |
| khali | False | Run avvadu | Malli adugu |
| `7` | True | False | Malli adugu |
| `2` | True | True | Accept |

`and` lo **left side False ayithe right side run avvadu** (short circuit). Anduke `int("abc")` crash raadu. Order marchithe crash vasthundi.


### 5. Logic ni Input Nunchi Separate Cheyadam

`input()` unna function ni `assert` tho test cheyadam kashtam. Check part ni veru cheyandi:

```python
def is_valid(choice, option_count):
    return choice.isdigit() and 1 <= int(choice) <= option_count

def is_correct(q, choice):
    return int(choice) == q["answer"]

q = {"options": ["3", "3.33", "1"], "answer": 1}

assert is_valid("2", 3)
assert not is_valid("0", 3)
assert not is_valid("4", 3)
assert not is_valid("", 3)
assert not is_valid("-1", 3)
assert is_correct(q, "1")
assert not is_correct(q, "2")
print("All good")
```

```output
All good
```


### 6. Options Kuda Shuffle Cheyali Ante?

Options shuffle chesthe `answer` number tappu avuthundi. Mundu **correct text** gurthupettukuni, shuffle tarvatha malli vethakali:

```python
import random

q = {"question": "10 // 3?", "options": ["3", "3.33", "1"], "answer": 1}

correct_text = q["options"][q["answer"] - 1]
options = q["options"].copy()
random.shuffle(options)
new_answer = options.index(correct_text) + 1

print(options[new_answer - 1])
```

```output
3
```

`.copy()` enduku? Original questions paadavvakunda (Day 9).


### Day 26 Task

`ask()` ni mee 10 questions lo 3 tho test cheyandi. Wrong option, letters, khali Enter anni try cheyandi.

> **Next Day (Day 27):** Shuffle, score, complete app.


---


## Day 27 — Project 2: Finish the Quiz App


### Chinna Pilladiki Cheppinattu

Ippudu full aata! Quiz master:

1. Cards ni **kaluputhadu** (shuffle), order gurthupettukokunda
2. Okkokka card adugutadu
3. Correct ayithe board meeda oka **star**
4. Tappu ayithe aa card ni **pakkana pedatadu**
5. Chivarlo: "Nee stars 7. **Ee 3 cards malli chaduvu**"

```python
stars = 0
again = []
results = {"Q1": True, "Q2": False, "Q3": True}

for card, correct in results.items():
    if correct:
        stars += 1
    else:
        again.append(card)

print("Stars:", stars)
print("Malli chaduvu:", again)
```

```output
Stars: 2
Malli chaduvu: ['Q2']
```

`main()` function lo unnadi ide. Piggy bank (stars) + basket (`again`).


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

### 4. main() lo Em Jaruguthundi?

1. Questions load, shuffle
2. Prathi question ki `ask()`; True ayithe score + 1, False ayithe `wrong` list ki
3. Chivarlo score, tarvatha revise cheyalsina list

"Revise these" chinna feature laaga undi, kani **user ki asalu use ide**. Score kanna em chadavalo cheppadam useful.


### 5. Feature Example: High Score Save

```python
import json
from pathlib import Path

def update_best(score, path="best.json"):
    file = Path(path)
    best = 0
    if file.exists():
        best = json.loads(file.read_text(encoding="utf-8"))["best"]
    if score > best:
        file.write_text(json.dumps({"best": score}), encoding="utf-8")
        return True
    return False

print(update_best(6))
print(update_best(4))
print(update_best(9))
```

```output
True
False
True
```


### 6. Feature Example: Time Chupinchadam

```python
import time

start = time.time()
total = sum(range(1000000))
seconds = time.time() - start
print("Fast" if seconds < 5 else "Slow")
```

```output
Fast
```

Quiz lo `start = time.time()` ni loop mundu, `seconds` ni loop tarvatha pettandi.


### 7. File Lekapothe Friendly Message

```python
import json

def load_questions(path):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        print(f"{path} dorakaledu. Ade folder lo undo chudandi.")
    except json.JSONDecodeError as e:
        print(f"JSON tappu: line {e.lineno}")
    return []

print(load_questions("ledu.json"))

with open("broken.json", "w", encoding="utf-8") as f:
    f.write('[\n  {"question": "a"}\n  {"question": "b"}\n]')
print(load_questions("broken.json"))
```

```output
ledu.json dorakaledu. Ade folder lo undo chudandi.
[]
JSON tappu: line 3
[]
```


> **Next Day (Day 28):** Ippudu meeru choose chesina project.


---


## Day 28 — Project 3: Mee Own Idea (Plan + First Version)

Ee project ki nenu code ivvanu. **Idi course lo most important part.** Tutorial lekunda build cheyadame asalu skill.


### Chinna Pilladiki Cheppinattu

Ippativaraku LEGO box meeda **bomma chusi** kattam. Ivvala **bomma ledu**. Mee illu, mee design.

Bayam vesthunda? Andariki vesthundi. Trick: **chala chinna illu** kattu. Oka gadi, oka thalupu. Tarvatha pedda cheyochu.

Mundu ee sentence nimpu:

> **Naa program ki** ______ isthe, adi ______ chepthundi.

Examples:

- Naa program ki **marks** isthe, adi **grade** chepthundi
- Naa program ki **attend ayina classes** isthe, adi **inka enni vellalo** chepthundi

Rendu khalilu nimpagaligithe project ready. Nimpalekapothe idea inka chinnadi cheyyi.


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

### 5. Attendance Calculator Aithe: Logic Matrame

Project code ivvanu ani cheppanu, kani **ela alochinchalo** chupistha. Question: 40 classes lo 26 attend ayyaru. 75% ki inka enni continuous ga attend avvali?

Prathi kotha class ki attended and total rendu 1 peruguthayi:

| Extra classes | Attended / Total | Percent |
|---|---|---|
| 0 | 26 / 40 | 65.0 |
| 4 | 30 / 44 | 68.2 |
| 10 | 36 / 50 | 72.0 |
| 16 | 42 / 56 | 75.0 |

Ante loop: "percent 75 kanna thakkuva unnanta varaku oka class add cheyyi." `while` loop! Ila **paper meeda example chesthe code daanantata ade kanipisthundi.** Ippudu function meere rayandi, answer 16 raavali.


### 6. Pseudocode Rayandi

Code mundu mamulu language lo:

```text
attended, total adugu
rendu numbers valid aa check cheyyi (attended <= total)
percent chupinchu
percent >= 75 ayithe: "Safe" ani cheppu
lekapothe: enni classes kavalo loop tho lekkinchu, chupinchu
file lo save cheyyi
```

Prathi line oka function leda 2–3 lines code avuthundi.


### 7. Scope Cut Cheyadam

| Version | Em undali |
|---|---|
| **V1 (ivvala)** | Input → lekka → output. File ledu, menu ledu |
| **V2 (repu)** | Save / load, wrong input handle |
| **V3 (tarvatha)** | Chala subjects, reports |

Ivvala V1 panicheyali. V3 gurinchi ippudu alochinchakandi.


> **Next Day (Day 29):** Project complete chesi, code clean cheddam.


---


## Day 29 — Project 3: Finish, Test & Clean


### Chinna Pilladiki Cheppinattu

Drawing vesaru. Ippudu teacher ki iche mundu em chestharu?

1. **Geethalu cherapadam** → debug prints teeseyadam
2. **Peru rayadam** → variables ki clear perlu
3. **Friend ki chupinchadam** → vaallu artham chesukunnara chudadam

Friend ki isthe pichi panulu chesthadu: number adigithe "banana" ani type chesthadu. Adi manchide! **Mee program eduste, ekkada helmet (`try`) kavalo telusthundi.**

Peru enduku important? Dabba meeda `x` ani rasthe, nela tarvatha lopala sugar aa salt aa evariki telusu? `sugar` ani rayandi.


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

### 5. Refactor Example — Mundu, Tarvatha

Panichese code, kani chadavadam kashtam:

```python
a = 26
b = 40
c = a / b * 100
if c >= 75:
    print("ok")
else:
    x = 0
    while (a + x) / (b + x) * 100 < 75:
        x += 1
    print(x)
```

```output
16
```

Ade pani, clear ga:

```python
REQUIRED = 75

def percentage(attended, total):
    if total == 0:
        return 0
    return attended / total * 100

def classes_needed(attended, total, required=REQUIRED):
    extra = 0
    while percentage(attended + extra, total + extra) < required:
        extra += 1
    return extra

assert classes_needed(26, 40) == 16
assert classes_needed(30, 40) == 0
print("Need", classes_needed(26, 40), "more classes")
```

```output
Need 16 more classes
```

(Day 28 lo attendance idea choose cheste, mundu meere try chesi tarvathe idi chudandi.)

| Em marindi | Labham |
|---|---|
| `a`, `b`, `c` → clear names | Nela tarvatha chusina artham avuthundi |
| `75` → `REQUIRED` | Marchali ante okka chota |
| `total == 0` check | Semester first day crash avvadu |
| `assert` | Marchina prathi sari test avuthundi |


### 6. Infinite Loop Jagratha

Paina function ki `required=100` isthe? Okka class miss ayina 100% eppatiki raadu, loop aagadu. Alanti **impossible input** ni mundu check cheyandi:

```python
def classes_needed(attended, total, required):
    if required >= 100 and attended < total:
        return None
    extra = 0
    while total + extra == 0 or (attended + extra) / (total + extra) * 100 < required:
        extra += 1
    return extra

print(classes_needed(26, 40, 100))
print(classes_needed(26, 40, 75))
```

```output
None
16
```


### 7. Project Explain Cheyadam: 1 Minute Script

Interview lo ee order lo cheppandi:

1. **Problem:** "Hostel lo dabbu ekkada pothundo teliyatledu"
2. **Solution:** "Command line expense tracker chesa, category-wise total chupisthundi"
3. **How:** "Data list of dictionaries lo, CSV file lo save avuthundi"
4. **Hard part:** "CSV nunchi amount text ga vachi total tappu vachindi, load lo float ga convert chesa"
5. **Next:** "Monthly report add cheyali anukuntunna"

Mee nijamaina bug cheppandi. Kalpinchi cheppithe follow-up question lo telisipothundi.


> **Next Day (Day 30):** GitHub ki upload chesi, next enti ani decide cheddam.


---


## Day 30 — GitHub ki Upload & Next Steps


### Chinna Pilladiki Cheppinattu

Drawing ni meere daachukunte evaru chustharu? **Fridge meeda athikisthe** andaru chustharu.

**GitHub ante coders ki fridge.** Mee projects akkada athikistharu.

- **README** = drawing kindha rase chinna note: "Idi naa illu, idi thalupu"
- **git add** = athikinchadaniki drawing chethiloki teesukovadam
- **git commit** = photo teesi, date rayadam
- **git push** = fridge meeda athikinchadam

30 days mundu Pai ki okka maata cheppadam kuda raadu. Ippudu meeru Pai tho **diary, quiz aata, mee own project** cheyinchaaru.

Cycle nerchukunnattu: ippudu balance vachindi. Kani roju thokkakapothe malli marchipotharu. **Roju konchem code rayandi.**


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

### 5. Python Interview Questions (Basics)

Answer chudakunda mundu meeru cheppandi.

**1. List and tuple difference?**
List marchochu, tuple marchalemu. Marakudani data ki tuple.

**2. `==` and `is` difference?**
`==` values same aa ani, `is` rendu **okate object** aa ani chusthundi.

```python
a = [1, 2]
b = [1, 2]
print(a == b, a is b)
```

```output
True False
```

**3. Mutable and immutable ante?**
Mutable (marchochu): list, dict, set. Immutable: int, float, str, tuple, bool.

**4. Dictionary key ga list vadochaa?**
Vadalemu. Key marakunda undali. Tuple vadochu (lopala kuda marakunda unnavi unte).

**5. `append` and `extend`?**
`append` okka item, `extend` prathi item ni separate ga.

**6. `return` lekapothe function em isthundi?**
`None`.

**7. Enni arguments ayina teesukune function ela?**
`*args` enni normal values ayina tuple ga. `**kwargs` enni `name=value` ayina dictionary ga.

```python
def show(*args, **kwargs):
    print(args, kwargs)

show(1, 2, city="Guntur")
```

```output
(1, 2) {'city': 'Guntur'}
```

**8. Shallow copy ante?**
Bayati list kotha, lopali lists paathave.

```python
import copy

a = [[1, 2], [3, 4]]
b = a.copy()
c = copy.deepcopy(a)
a[0][0] = 99
print(b[0][0], c[0][0])
```

```output
99 1
```

**9. `try / except / else / finally`?**
Try: risk code. Except: error vasthe. Else: rakapothe. Finally: eppudu.

**10. List comprehension enduku?**
Chinna transform / filter ni okka clear line lo. Complex ayithe normal loop.

**11. Python lo memory evaru clean chestharu?**
Python ye. Evaru vadani objects ni automatic ga teesesthundi (garbage collection).

**12. `if __name__ == "__main__"` enduku?**
File direct ga run chesinappude aa code run avvali, import chesinappudu kaadu.


### 6. Coding Round lo Ela Alochinchali?

1. Question malli mee words lo cheppandi. Input enti, output enti?
2. Chinna example paper meeda cheyandi
3. **Mundu simple solution**, slow ayina parledu
4. Khali list, okka item, duplicates: ee cases check
5. Tarvathe fast cheyadam. Dictionary leda set help chesthunda alochinchandi


### 7. Practice Plan: Next 30 Days

| Week | Roju 2 problems |
|---|---|
| 1 | Lists: max, second max, reverse, rotate, two sum |
| 2 | Strings: palindrome, anagram, counting, first unique |
| 3 | Dictionaries and sets: grouping, duplicates, common items |
| 4 | Sorting, binary search, simple recursion |

Practice ki [HackerRank Python](https://www.hackerrank.com/domains/python) leda [LeetCode](https://leetcode.com/problemset/) Easy problems vadochu.


### 8. One-Page Python Cheat Sheet

```python
# Input / output
# n = int(input("n: "))
print(f"{3.14159:.2f}")

# Conditions
x = 7
label = "big" if x > 5 else "small"

# Loops
for i, value in enumerate(["a", "b"], start=1):
    pass

# List
nums = [3, 1, 2]
nums.append(4)
nums.sort()
evens = [n for n in nums if n % 2 == 0]

# String
words = "a,b,c".split(",")
joined = "-".join(words)

# Dictionary
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1

# Set
unique = set([1, 1, 2])

# Function
def add(a, b=0):
    return a + b

# Errors
try:
    int("x")
except ValueError:
    pass

print(label, nums, evens, joined, counts, len(unique), add(2, 3))
```

```output
3.14
big [1, 2, 3, 4] [2, 4] a-b-c {'a': 1, 'b': 1, 'c': 1} 2 5
```


> **Course Complete!**
> 30 days mundu khali file chusi aagipoyaru. Ippudu 3 projects unnayi. Ee basics ni vadutune undandi, roju 50 minutes alavaatu ni aapakandi.

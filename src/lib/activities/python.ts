import type { CourseActivities } from "./types";

const LOOP: [string, string][] = [["\\b(for|while)\\b", "Ee question loop lekunda cheyali."]];
const ONE_PRINT: [string, string][] = [["print\\s*\\([\\s\\S]*print\\s*\\(", "Okke `print()` vadali."]];

// Practice question numbers (n) match the numbered lists in public/courses/python/30_days_python_tenglish.md.
// Answers are read from that file unless `a` is given here.
export const python: CourseActivities = {
  tasks: {
    "1": [
      { n: 1, note: "`name`, `branch`, `year` variables vadandi. Values meevi pettukovachu.", starter: 'name = "Sita"\nbranch = "CSE"\nyear = 1\n\n# ikkada print cheyandi\n', tests: [{ set: { name: '"Ravi"', branch: '"ECE"', year: "2" }, out: ["Ravi", "ECE", "2"] }] },
      { n: 2, starter: "a = 5\nb = 10\n\n# ikkada swap cheyandi\n\nprint(a, b)\n", tests: [{ calls: [["a", "10", "Swap tarvatha `a` lo 10 undali."], ["b", "5", "Swap tarvatha `b` lo 5 undali."]] }, { set: { a: "1", b: "2" }, out: ["2 1"], calls: [["a", "2"], ["b", "1"]] }] },
      { n: 3, starter: "", ban: ONE_PRINT, tests: [{ out: ["Python\nDay 1"] }] },
      { n: 4, starter: "", ban: ONE_PRINT, tests: [{ lines: 3 }] },
      { n: 5, predict: "20 10" },
      { n: 6, starter: "", need: [["sep\\s*=", "`sep` vadandi."]], tests: [{ out: ["python-is-easy"] }] },
    ],
    "2": [
      { n: 1, starter: "", tests: [{ in: ["2006"], out: ["21"] }, { in: ["2000"], out: ["27"] }] },
      { n: 2, starter: "", tests: [{ in: ["7.5", "8.5"], out: ["8"] }, { in: ["10", "15"], out: ["12.5"] }] },
      { n: 3, note: "Rendu lines output type cheyandi.", predict: "555\n15" },
      { n: 4, starter: "", a: 'c = float(input("Celsius: "))\nprint(c * 9 / 5 + 32)', tests: [{ in: ["37"], out: ["98.6"] }, { in: ["0"], out: ["32"] }] },
      { n: 5, note: "Mundu Run chesi error chadavandi. Output `8` raavali.", starter: 'print(int("8.2"))\n', a: 'print(int(float("8.2")))', need: [["8\\.2", '`"8.2"` ni alage unchi, marchadam matrame fix cheyandi.']], tests: [{ out: ["8"], no: ["8.2"] }] },
      { n: 6, starter: "", note: "Mundu roju kharchu, tarvatha days adagandi.", a: 'per_day = float(input("Per day: "))\ndays = int(input("Days: "))\nprint("Total:", per_day * days)', tests: [{ in: ["90", "30"], out: ["2700"] }, { in: ["100", "2"], out: ["200"] }] },
    ],
    "3": [
      { n: 1, starter: "", note: "Ee order lo adagandi: principal, time, rate.", tests: [{ in: ["10000", "2", "7.5"], out: ["1500"] }, { in: ["500", "1", "10"], out: ["50"] }] },
      { n: 2, starter: "", tests: [{ in: ["200"], out: ["3", "20"] }, { in: ["125"], out: ["2", "5"] }] },
      { n: 3, starter: "n = 374\n\n# digits sum print cheyandi\n", ban: LOOP, tests: [{ set: { n: "374" }, out: ["14"] }, { set: { n: "905" }, out: ["14"] }, { set: { n: "111" }, out: ["3"] }] },
      { n: 4, starter: "amount = 2467\n\n# 500, 100, 50, 10, chillara ee order lo\n", tests: [{ set: { amount: "2467" }, out: ["4", "4", "1", "1", "7"] }, { set: { amount: "1230" }, out: ["2", "2", "0", "3", "0"] }] },
      { n: 5, note: "Radius ni `r` variable lo pettandi.", starter: "r = 7\n\n# area print cheyandi\n", tests: [{ set: { r: "7" }, out: ["153.94"] }, { set: { r: "1" }, out: ["3.14"], no: ["3.14159"] }] },
      { n: 6, predict: "8" },
    ],
    "4": [
      { n: 1, starter: "", note: "`Even` or `Odd` ani print cheyandi.", tests: [{ in: ["7"], out: ["Odd"] }, { in: ["10"], out: ["Even"], no: ["Odd"] }] },
      { n: 2, starter: "a, b, c = 12, 45, 30\n\n# peddadi print cheyandi\n", ban: [["\\bmax\\s*\\(", "`max()` vadakunda cheyandi."]], tests: [{ out: ["45"] }, { set: { a: "9", b: "2", c: "3" }, out: ["9"] }, { set: { a: "1", b: "2", c: "8" }, out: ["8"] }] },
      { n: 3, starter: "", note: "`Leap year` or `Not a leap year` ani print cheyandi.", tests: [{ in: ["2024"], out: ["leap"], no: ["not"] }, { in: ["1900"], out: ["not"] }, { in: ["2000"], out: ["leap"], no: ["not"] }, { in: ["2023"], out: ["not"] }] },
      { n: 4, note: "Free ayithe 0 print cheyandi.", starter: "age = 16\n\n# ticket price print cheyandi\n", tests: [{ set: { age: "16" }, out: ["50"] }, { set: { age: "3" }, out: ["0|free"] }, { set: { age: "5" }, out: ["50"] }, { set: { age: "59" }, out: ["100"] }, { set: { age: "60" }, out: ["70"] }] },
      { n: 5, note: "Triangle avvakapothe `Triangle kaadu` ani print cheyandi.", starter: "a, b, c = 5, 5, 8\n\n", tests: [{ out: ["Isosceles"] }, { set: { a: "3", b: "3", c: "3" }, out: ["Equilateral"] }, { set: { a: "3", b: "4", c: "5" }, out: ["Scalene"] }, { set: { a: "1", b: "2", c: "3" }, out: ["kaadu|not"] }] },
      { n: 6, note: "`Vowel` or `Consonant` ani print cheyandi. Capital letter ki kuda pani cheyali.", starter: 'letter = "E"\n\n', a: 'letter = "E"\nprint("Vowel" if letter.lower() in "aeiou" else "Consonant")', tests: [{ out: ["Vowel"] }, { set: { letter: '"b"' }, out: ["Consonant"] }, { set: { letter: '"u"' }, out: ["Vowel"] }] },
    ],
    "5": [
      { n: 1, starter: "", tests: [{ in: ["5"], out: ["120"] }, { in: ["1"], out: ["1"] }, { in: ["6"], out: ["720"] }] },
      { n: 2, starter: "", tests: [{ out: ["650"] }] },
      { n: 3, note: "`Prime` or `Not prime` ani print cheyandi. `n = 1` prime kaadu.", starter: "n = 29\n\n", tests: [{ out: ["Prime"], no: ["not"] }, { set: { n: "12" }, out: ["not"] }, { set: { n: "1" }, out: ["not"] }, { set: { n: "2" }, out: ["Prime"], no: ["not"] }] },
      { n: 4, starter: "", tests: [{ out: ["1\n1 2\n1 2 3\n1 2 3 4"] }] },
      { n: 5, starter: "", tests: [{ out: ["15", "30"], no: ["3", "5", "10"] }] },
      { n: 6, starter: "n = 12\n\n", tests: [{ out: ["1", "2", "3", "4", "6", "12"], no: ["5"] }, { set: { n: "7" }, out: ["1", "7"], no: ["2"] }] },
    ],
    "6": [
      { n: 1, starter: "n = 1234\n\n", tests: [{ out: ["4321"] }, { set: { n: "905" }, out: ["509"] }] },
      { n: 2, note: "Correct password vachaka `Welcome` print cheyandi.", starter: "", tests: [{ in: ["abc", "xyz", "python123"], out: ["Welcome"] }, { in: ["python123"], out: ["Welcome"] }] },
      { n: 3, starter: "a, b = 0, 1\n\n", tests: [{ out: ["0", "1", "1", "2", "3", "5", "8", "13", "21", "34"], no: ["55"] }] },
      { n: 4, starter: "n = 90210\n\n", tests: [{ out: ["5"] }, { set: { n: "7" }, out: ["1"] }] },
      { n: 5, note: "`Armstrong` or `Kaadu` ani print cheyandi. 3-digit numbers chalu.", starter: "n = 153\n\n", tests: [{ out: ["Armstrong"], no: ["kaadu", "not"] }, { set: { n: "123" }, out: ["kaadu|not"] }] },
      { n: 6, starter: "", a: 'total = 0\nwhile True:\n    text = input("Number: ")\n    if text == "done":\n        break\n    total += int(text)\nprint("Sum:", total)', tests: [{ in: ["10", "25", "done"], out: ["35"] }, { in: ["done"], out: ["0"] }] },
    ],
    "7": [
      { under: "Program 1", starter: "", tests: [{ in: ["150"], out: ["450"] }, { in: ["100"], out: ["200"] }, { in: ["250"], out: ["950"] }] },
      { under: "Program 2", starter: "", tests: [{ out: ["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz", "11", "Fizz", "13", "14", "FizzBuzz"] }] },
      { under: "Program 3", note: "`Palindrome` or `Not a palindrome` ani print cheyandi.", starter: "", tests: [{ in: ["121"], out: ["Palindrome"], no: ["not"] }, { in: ["123"], out: ["not"] }] },
      { under: "Program 4", q: "Mundu enni numbers o adagandi, tarvatha anni numbers teesukuni average print cheyandi.", starter: "", tests: [{ in: ["3", "10", "20", "33"], out: ["21"] }, { in: ["2", "5", "6"], out: ["5.5"] }] },
    ],
    "8": [
      { n: 1, starter: "marks = [72, 35, 90, 38, 41]\n\n", tests: [{ out: ["2"] }, { set: { marks: "[10, 20, 30]" }, out: ["3"] }, { set: { marks: "[90]" }, out: ["0"] }] },
      { n: 2, starter: "names = []\n\n", tests: [{ in: ["Ravi", "Sita", "Kiran"], out: ["'Ravi', 'Sita', 'Kiran'"] }] },
      { n: 3, starter: "nums = [12, 45, 7, 38]\n\n", ban: [["sort", "Sort cheyakunda try cheyandi."]], tests: [{ out: ["38"] }, { set: { nums: "[9, 1]" }, out: ["1"] }, { set: { nums: "[5, 50, 20, 3]" }, out: ["20"] }] },
      { n: 4, note: "Mundu even list, tarvatha odd list print cheyandi.", starter: "nums = [4, 7, 10, 3, 8]\n\n", tests: [{ out: ["[4, 10, 8]", "[7, 3]"] }, { set: { nums: "[1, 2]" }, out: ["[2]", "[1]"] }] },
      { n: 5, note: "`True` or `False` print cheyandi.", starter: "nums = [1, 4, 6, 5]\n\n", tests: [{ out: ["False"] }, { set: { nums: "[1, 2, 3]" }, out: ["True"] }] },
      { n: 6, starter: "table = [[5, 12], [9, 3], [20, 1]]\n\n", tests: [{ out: ["20"] }, { set: { table: "[[1, 2], [99, 3]]" }, out: ["99"] }] },
    ],
    "9": [
      { n: 1, starter: "marks = [56, 91, 78, 83, 60]\n\n", tests: [{ out: ["91", "83", "78"], no: ["60"] }, { set: { marks: "[10, 50, 20, 40]" }, out: ["50", "40", "20"], no: ["10"] }] },
      { n: 2, starter: "nums = [1, 2, 3, 4, 5]\n\n", ban: [["::", "Slicing lekunda cheyandi."]], tests: [{ out: ["[5, 4, 3, 2, 1]"] }, { set: { nums: "[7, 8]" }, out: ["[8, 7]"] }] },
      { n: 3, starter: "nums = [1, 2, 3, 4]\n\n", tests: [{ out: ["[4, 1, 2, 3]"] }, { set: { nums: "[5, 6, 7]" }, out: ["[7, 5, 6]"] }] },
      { n: 4, starter: "a = [1, 4, 9]\nb = [2, 3, 10]\n\n", a: "a = [1, 4, 9]\nb = [2, 3, 10]\nprint(sorted(a + b))", tests: [{ out: ["[1, 2, 3, 4, 9, 10]"] }, { set: { a: "[5]", b: "[1, 8]" }, out: ["[1, 5, 8]"] }] },
      { n: 5, starter: "nums = [0, 5, 0, 3, 8]\n\n", tests: [{ out: ["[5, 3, 8, 0, 0]"] }, { set: { nums: "[0, 1]" }, out: ["[1, 0]"] }] },
      { n: 6, note: "Rendu sagalu print cheyandi.", starter: "nums = [1, 2, 3, 4, 5, 6]\n\n", tests: [{ out: ["[1, 2, 3]", "[4, 5, 6]"] }, { set: { nums: "[7, 8]" }, out: ["[7]", "[8]"] }] },
    ],
    "10": [
      { n: 1, starter: 'text = "Engineering student"\n\n', tests: [{ out: ["7"] }, { set: { text: '"sky"' }, out: ["0"] }, { set: { text: '"AEIOU"' }, out: ["5"] }] },
      { n: 2, starter: 'sentence = "practice makes coding easier"\n\n', tests: [{ out: ["practice"], no: ["easier"] }, { set: { sentence: '"i love python"' }, out: ["python"], no: ["love"] }] },
      { n: 3, note: "`True` or `False` print cheyandi.", starter: 'a, b = "listen", "silent"\n\n', tests: [{ out: ["True"] }, { set: { a: '"cat"', b: '"dog"' }, out: ["False"] }] },
      { n: 4, starter: 'sentence = "code daily"\n\n', a: 'sentence = "code daily"\nresult = []\nfor w in sentence.split():\n    result.append(w[::-1])\nprint(" ".join(result))', tests: [{ out: ["edoc yliad"] }, { set: { sentence: '"abc xyz"' }, out: ["cba zyx"] }] },
      { n: 5, starter: 'text = "aaabbc"\n\n', tests: [{ out: ["a3b2c1"] }, { set: { text: '"xxy"' }, out: ["x2y1"] }] },
      { n: 6, starter: 'email = "ravi@example.com"\n\n', a: 'email = "ravi@example.com"\nprint(email.split("@")[0])', tests: [{ out: ["ravi"], no: ["@"] }, { set: { email: '"sita21@example.com"' }, out: ["sita21"], no: ["@"] }] },
    ],
    "11": [
      { n: 1, starter: "a = [1, 2, 3, 4]\nb = [3, 4, 5]\n\n", a: "a = [1, 2, 3, 4]\nb = [3, 4, 5]\nprint(sorted(set(a) & set(b)))", tests: [{ has: ["3", "4"], no: ["1", "5"] }, { set: { a: "[7, 8]", b: "[8, 9]" }, out: ["8"], no: ["7", "9"] }] },
      { n: 2, note: "`True` or `False` print cheyandi.", starter: 'word = "code"\n\n', a: 'word = "code"\nprint(len(set(word)) == len(word))', tests: [{ out: ["True"] }, { set: { word: '"hello"' }, out: ["False"] }] },
      { n: 3, starter: "nums = [5, 3, 8, 3, 5]\n\n", a: "nums = [5, 3, 8, 3, 5]\nseen = set()\nfor n in nums:\n    if n in seen:\n        print(n)\n        break\n    seen.add(n)", tests: [{ out: ["3"], no: ["5"] }, { set: { nums: "[1, 2, 1, 2]" }, out: ["1"], no: ["2"] }] },
      { n: 4, starter: 'sentence = "code daily code small daily"\n\n', a: 'sentence = "code daily code small daily"\nprint(len(set(sentence.split())))', tests: [{ out: ["3"] }, { set: { sentence: '"a a a"' }, out: ["1"] }] },
      { n: 5, starter: "a = [1, 2, 3]\nb = [3, 4]\n\n", a: "a = [1, 2, 3]\nb = [3, 4]\nprint(sorted(set(a) ^ set(b)))", tests: [{ has: ["1", "2", "4"], no: ["3"] }] },
      { n: 6, starter: 'students = [("Ravi", 78), ("Kiran", 36), ("Sita", 91)]\n\n', tests: [{ out: ["Ravi", "Sita"], no: ["Kiran"] }] },
    ],
    "12": [
      { n: 1, starter: 'sentence = "code daily and code small"\n\n', a: 'sentence = "code daily and code small"\ncounts = {}\nfor w in sentence.split():\n    counts[w] = counts.get(w, 0) + 1\nprint(counts)', tests: [{ out: ["code", "2", "daily", "1"] }, { set: { sentence: '"a b a a"' }, out: ["a", "3", "b", "1"] }] },
      { n: 2, starter: 'marks = {"Ravi": 78, "Sita": 91, "Kiran": 36}\n\n', tests: [{ out: ["Sita"], no: ["Ravi", "Kiran"] }, { set: { marks: '{"Anu": 50, "Bala": 40}' }, out: ["Anu"], no: ["Bala"] }] },
      { n: 3, starter: 'd = {"a": 1, "b": 2}\n\n', tests: [{ out: ["{1: 'a', 2: 'b'}"] }] },
      { n: 4, starter: "nums = [3, 1, 3, 2, 3, 1]\n\n", a: "nums = [3, 1, 3, 2, 3, 1]\ncounts = {}\nfor n in nums:\n    counts[n] = counts.get(n, 0) + 1\nprint(max(counts, key=counts.get))", tests: [{ out: ["3"], no: ["1", "2"] }, { set: { nums: "[7, 7, 9]" }, out: ["7"], no: ["9"] }] },
      { n: 5, starter: 'jan = {"food": 500, "bus": 200}\nfeb = {"food": 450, "books": 300}\n\n', tests: [{ has: ["950", "200", "300"], no: ["450", "500"] }] },
      { n: 6, starter: 'words = ["pen", "book", "paper", "bag"]\n\n', a: 'words = ["pen", "book", "paper", "bag"]\ngroups = {}\nfor w in words:\n    groups.setdefault(w[0], []).append(w)\nprint(groups)', tests: [{ has: ["'pen', 'paper'", "'book', 'bag'"] }] },
    ],
    "13": [
      { n: 1, starter: "def grade(marks):\n    pass  # ikkada mee code\n\nprint(grade(80))\n", a: 'def grade(marks):\n    if marks >= 75:\n        return "Distinction"\n    if marks >= 40:\n        return "Pass"\n    return "Fail"\n\nprint(grade(80))', tests: [{ calls: [["grade(80)", '"Distinction"'], ["grade(75)", '"Distinction"'], ["grade(50)", '"Pass"'], ["grade(40)", '"Pass"'], ["grade(20)", '"Fail"']] }] },
      { n: 2, starter: 'def count_vowels(text):\n    pass  # ikkada mee code\n\nprint(count_vowels("Engineerudu"))\n', a: 'def count_vowels(text):\n    count = 0\n    for ch in text.lower():\n        if ch in "aeiou":\n            count += 1\n    return count\n\nprint(count_vowels("Engineerudu"))', tests: [{ calls: [['count_vowels("Engineerudu")', "6"], ['count_vowels("sky")', "0"], ['count_vowels("AI")', "2"]] }] },
      { n: 3, starter: "def average(nums):\n    pass  # ikkada mee code\n\nprint(average([10, 20, 30]))\n", a: "def average(nums):\n    if not nums:\n        return 0\n    return sum(nums) / len(nums)\n\nprint(average([10, 20, 30]))", tests: [{ calls: [["average([10, 20, 30])", "20"], ["average([5, 6])", "5.5"], ["average([])", "0"]] }] },
      { n: 4, starter: 'def is_palindrome(text):\n    pass  # ikkada mee code\n\nprint(is_palindrome("Never odd or even"))\n', a: 'def is_palindrome(text):\n    clean = text.lower().replace(" ", "")\n    return clean == clean[::-1]\n\nprint(is_palindrome("Never odd or even"))', tests: [{ calls: [['is_palindrome("Never odd or even")', "True"], ['is_palindrome("Madam")', "True"], ['is_palindrome("python")', "False"]] }] },
      { n: 5, starter: "def count_if_above(nums, limit):\n    pass  # ikkada mee code\n\nprint(count_if_above([10, 50, 70], 40))\n", a: "def count_if_above(nums, limit):\n    count = 0\n    for n in nums:\n        if n > limit:\n            count += 1\n    return count\n\nprint(count_if_above([10, 50, 70], 40))", tests: [{ calls: [["count_if_above([10, 50, 70], 40)", "2"], ["count_if_above([40], 40)", "0"]] }] },
      { n: 6, note: "Function peru `sum_to(n)`.", starter: "def sum_to(n):\n    pass  # ikkada mee code\n\nprint(sum_to(10))\n", ban: [["\\b(for|while)\\b", "Loop badulu recursion vadandi."]], a: "def sum_to(n):\n    if n == 0:\n        return 0\n    return n + sum_to(n - 1)\n\nprint(sum_to(10))", tests: [{ calls: [["sum_to(10)", "55"], ["sum_to(1)", "1"]] }] },
    ],
    "14": [
      { under: "Program 1", q: "`report(marks)` function: 40+ vachina vaalla names oka list, migatha vaallu inko list. Rendu lists return cheyali.", starter: 'def report(marks):\n    pass  # ikkada mee code\n\nmarks = {"Ravi": 78, "Sita": 91, "Kiran": 36}\nprint(report(marks))\n', tests: [{ calls: [['tuple(report({"Ravi": 78, "Sita": 91, "Kiran": 36}) or ())', '(["Ravi", "Sita"], ["Kiran"])', "`report()` ee rendu lists return cheyali: `['Ravi', 'Sita']` and `['Kiran']`."], ['tuple(report({"A": 40}) or ())', '(["A"], [])', "40 vachina vaallu kuda pass."]] }] },
      { under: "Program 2", q: "`two_sum(nums, target)` function rayandi.", starter: "def two_sum(nums, target):\n    pass  # ikkada mee code\n\nprint(two_sum([2, 7, 11, 15], 18))\n", tests: [{ calls: [["sorted(two_sum([2, 7, 11, 15], 18) or [])", "[1, 2]", "`two_sum([2, 7, 11, 15], 18)` ki indexes 1 and 2 raavali."], ["sorted(two_sum([3, 3], 6) or [])", "[0, 1]", "`two_sum([3, 3], 6)` ki indexes 0 and 1 raavali."]] }] },
      { under: "Program 3", q: "`first_unique(text)`: okka sari matrame vachina first letter return cheyali.", starter: 'def first_unique(text):\n    pass  # ikkada mee code\n\nprint(first_unique("aabbcde"))\n', tests: [{ calls: [['first_unique("aabbcde")', '"c"'], ['first_unique("swiss")', '"w"'], ['first_unique("aabb")', "None"]] }] },
    ],
    "15": [
      { n: 1, note: "Mundu `a`, tarvatha `b` adagandi. Error vasthe friendly message print cheyandi.", starter: "", tests: [{ in: ["10", "4"], out: ["2.5"] }, { in: ["10", "0"], lines: 1 }, { in: ["ten", "2"], lines: 1 }] },
      { n: 2, q: "Ee code lo bug kanukkondi: 1 nunchi 5 sum 15 raavali, kani 10 vasthundi.", starter: "total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)\n", a: "total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)", need: [["\\bfor\\b", "Loop ni alage unchi, bug matrame fix cheyandi."]], tests: [{ out: ["15"], no: ["10"] }] },
      { n: 3, starter: 'items = ["pen", "book", "bag"]\n\n', a: 'items = ["pen", "book", "bag"]\ntry:\n    i = int(input("Index: "))\n    print(items[i])\nexcept ValueError:\n    print("Number kavali")\nexcept IndexError:\n    print("0 nunchi", len(items) - 1, "varaku matrame")', tests: [{ in: ["1"], out: ["book"] }, { in: ["7"], lines: 1 }, { in: ["abc"], lines: 1 }] },
      { n: 4, starter: 'items = ["10", "abc", "20", ""]\n\n', a: 'items = ["10", "abc", "20", ""]\ntotal = 0\nfor text in items:\n    try:\n        total += int(text)\n    except ValueError:\n        print("Skip:", repr(text))\nprint(total)', tests: [{ out: ["30"] }, { set: { items: '["x", "5"]' }, out: ["5"] }] },
    ],
    "16": [
      { n: 1, starter: "", tests: [{ in: ["Files topic complete"], files: { "diary.txt": "paatha line\n" }, calls: [['"Files topic complete" in open("diary.txt", encoding="utf-8").read()', "True", "Type chesina line `diary.txt` lo kanipinchaledu."], ['"paatha line" in open("diary.txt", encoding="utf-8").read()', "True", 'Paatha lines poyayi! `"w"` badulu `"a"` vadandi.']] }] },
      { n: 2, note: "`notes.txt` file already undi. Lines count, tarvatha words count print cheyandi.", starter: "", tests: [{ files: { "notes.txt": "one two\nthree four five\n" }, out: ["2", "5"] }, { files: { "notes.txt": "hi\n" }, out: ["1", "1"] }] },
      { n: 3, note: "File peru `todo.txt`. Kotha task `Day 16 practice` add cheyandi.", starter: "", a: 'from pathlib import Path\n\nfile = Path("todo.txt")\ntasks = []\nif file.exists():\n    tasks = file.read_text(encoding="utf-8").splitlines()\n\ntasks.append("Day 16 practice")\nfor i, task in enumerate(tasks, start=1):\n    print(i, task)\n\nfile.write_text("\\n".join(tasks), encoding="utf-8")', tests: [{ files: { "todo.txt": "SQL revision\nLab record" }, out: ["1", "SQL revision", "2", "Lab record"], calls: [['open("todo.txt", encoding="utf-8").read().split("\\n")[:3]', '["SQL revision", "Lab record", "Day 16 practice"]', "`todo.txt` lo paatha 2 tasks, tarvatha `Day 16 practice` undali."]] }, { calls: [['"Day 16 practice" in open("todo.txt", encoding="utf-8").read()', "True", "File mundu lekapoyina pani cheyali."]] }] },
      { n: 4, note: "`a.txt`, `b.txt` ni kalipi `c.txt` cheyandi.", starter: 'from pathlib import Path\n\nPath("a.txt").write_text("first\\n", encoding="utf-8")\nPath("b.txt").write_text("second\\n", encoding="utf-8")\n\n', a: 'from pathlib import Path\n\nPath("a.txt").write_text("first\\n", encoding="utf-8")\nPath("b.txt").write_text("second\\n", encoding="utf-8")\n\ncombined = Path("a.txt").read_text(encoding="utf-8") + Path("b.txt").read_text(encoding="utf-8")\nPath("c.txt").write_text(combined, encoding="utf-8")\nprint(combined)', tests: [{ calls: [['open("c.txt", encoding="utf-8").read().split()', '["first", "second"]', "`c.txt` lo `first`, tarvatha `second` undali."]] }] },
    ],
    "17": [
      { n: 1, note: "Dice ni `a`, `b` variables lo, motham `total` lo pettandi.", starter: "import random\n\n", a: 'import random\n\na = random.randint(1, 6)\nb = random.randint(1, 6)\ntotal = a + b\nprint(a, b, "Total:", total)', need: [["random\\.", "`random` module vadandi."]], tests: [{ lines: 1, calls: [["a in range(1, 7) and b in range(1, 7)", "True", "Rendu dice values 1 nunchi 6 madhya undali."], ["total == a + b", "True", "`total` ante `a + b` kavali."]] }] },
      { n: 2, note: "Date ni `exam` lo, days ni `days` lo pettandi.", starter: 'from datetime import date\n\nexam = date.fromisoformat("2027-04-15")\n\n', a: 'from datetime import date\n\nexam = date.fromisoformat("2027-04-15")\ndays = (exam - date.today()).days\nprint(days, "days")', tests: [{ lines: 1, calls: [['days == (exam - __import__("datetime").date.today()).days', "True", "`days` lo `exam - date.today()` days raavali."]] }] },
      { n: 3, note: "Password ni `password` variable lo pettandi.", starter: 'import random\n\nletters = "abcdefghijkmnpqrstuvwxyz23456789"\n\n', a: 'import random\n\nletters = "abcdefghijkmnpqrstuvwxyz23456789"\npassword = ""\nfor i in range(8):\n    password += random.choice(letters)\nprint(password)', need: [["random\\.", "`random` module vadandi."]], tests: [{ calls: [["len(password)", "8"]] }] },
      { n: 4, note: "`otp` variable lo text ga pettandi.", starter: "import random\n\n", a: 'import random\n\notp = "".join(random.choice("0123456789") for i in range(6))\nprint(otp)', need: [["random\\.", "`random` module vadandi."]], tests: [{ calls: [["type(otp) is str", "True", "`otp` text (`str`) ga undali."], ["len(otp)", "6"], ["otp.isdigit()", "True", "`otp` lo digits matrame undali."]] }] },
      { n: 5, note: "2027 January 1 nunchi 2027 April 15 varaku.", starter: "from datetime import date\n\n", a: 'from datetime import date\n\ngap = (date(2027, 4, 15) - date(2027, 1, 1)).days\nprint(gap // 7, "weeks", gap % 7, "days")', tests: [{ out: ["14", "6"] }] },
    ],
    "18": [
      { n: 1, note: "Comprehension vadandi.", starter: "", a: "print([n for n in range(1, 21) if n % 3 == 0])", need: [["\\[[^\\]]*\\bfor\\b", "List comprehension vadandi: `[ ... for ... in ... ]`"]], tests: [{ out: ["[3, 6, 9, 12, 15, 18]"] }] },
      { n: 2, starter: 'names = ["ravi", "sita"]\n\n', a: 'names = ["ravi", "sita"]\nprint([n.upper() for n in names])', tests: [{ out: ["'RAVI', 'SITA'"] }] },
      { n: 3, starter: 'words = ["python", "c", "java"]\n\n', a: 'words = ["python", "c", "java"]\nprint(sorted(words, key=len))', tests: [{ out: ["'c', 'java', 'python'"] }, { set: { words: '["zzz", "aa", "b"]' }, out: ["'b', 'aa', 'zzz'"] }] },
      { n: 4, starter: 'sentence = "learn python daily"\n\n', a: 'sentence = "learn python daily"\nprint({w: len(w) for w in sentence.split()})', tests: [{ out: ["'learn': 5", "'python': 6", "'daily': 5"] }] },
      { n: 5, starter: 'marks = {"Ravi": 78, "Kiran": 36, "Sita": 91}\n\n', a: 'marks = {"Ravi": 78, "Kiran": 36, "Sita": 91}\nprint({n: m for n, m in marks.items() if m >= 40})', tests: [{ out: ["'Ravi': 78", "'Sita': 91"], no: ["Kiran"] }] },
      { n: 6, starter: 'dates = ["05-02", "12-01", "20-02"]\n\n', a: 'dates = ["05-02", "12-01", "20-02"]\nprint(sorted(dates, key=lambda d: (d[3:], d[:2])))', tests: [{ out: ["12-01", "05-02", "20-02"] }, { set: { dates: '["01-03", "31-01"]' }, out: ["31-01", "01-03"] }] },
    ],
    "19": [
      { q: "`BankAccount` class: owner, balance. `deposit(amount)`, `withdraw(amount)`. Balance kanna ekkuva withdraw chesthe `Not enough balance` print cheyali.", starter: 'class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    # deposit, withdraw ikkada\n\n\nacc = BankAccount("Ravi", 500)\n', a: 'class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            print("Not enough balance")\n            return\n        self.balance -= amount\n\n\nacc = BankAccount("Ravi", 500)\nacc.deposit(200)\nacc.withdraw(300)\nprint(acc.balance)', tests: [{ after: 't = BankAccount("Test", 500)\nt.deposit(200)\nt.withdraw(300)', calls: [["t.balance", "400", "500 lo 200 vesi, 300 teesthe 400 undali."]] }, { after: 'print("---")\nt = BankAccount("Test", 100)\nt.withdraw(1000)', out: ["---", "Not enough balance"], calls: [["t.balance", "100", "Balance chalakapothe amount teeyakudadu."]] }] },
      { q: "`Library` ki `return_book(title)` and `available_books()` methods add cheyandi. `available_books()` titles list return cheyali.", starter: 'class Library:\n    def __init__(self, titles):\n        self.available = {t: True for t in titles}\n\n    def borrow(self, title):\n        if self.available.get(title):\n            self.available[title] = False\n            return True\n        return False\n\n    # return_book, available_books ikkada\n\n\nlib = Library(["Python", "SQL"])\n', a: 'class Library:\n    def __init__(self, titles):\n        self.available = {t: True for t in titles}\n\n    def borrow(self, title):\n        if self.available.get(title):\n            self.available[title] = False\n            return True\n        return False\n\n    def return_book(self, title):\n        if title in self.available:\n            self.available[title] = True\n\n    def available_books(self):\n        return [t for t, free in self.available.items() if free]\n\n\nlib = Library(["Python", "SQL"])\nlib.borrow("Python")\nprint(lib.available_books())', tests: [{ after: 't = Library(["Python", "SQL"])\nt.borrow("Python")', calls: [["t.available_books()", '["SQL"]']] }, { after: 't = Library(["Python", "SQL"])\nt.borrow("Python")\nt.return_book("Python")', calls: [["t.available_books()", '["Python", "SQL"]']] }] },
    ],
    "20": [
      { n: 1, note: "`students.csv` lo columns: `name`, `branch`, `marks`.", starter: "import csv\n\n", a: 'import csv\n\nwith open("students.csv", encoding="utf-8") as f:\n    students = list(csv.DictReader(f))\n\ntop = max(students, key=lambda s: int(s["marks"]))\nprint(top["name"], top["marks"])', tests: [{ out: ["Sita"], no: ["Kiran"] }, { files: { "students.csv": "name,branch,marks\nAnu,CSE,100\nBala,ECE,99\n" }, out: ["Anu"], no: ["Bala"] }] },
      { n: 2, starter: "import csv\n\n", a: 'import csv\n\nwith open("students.csv", encoding="utf-8") as f:\n    students = list(csv.DictReader(f))\n\ncounts = {}\nfor s in students:\n    counts[s["branch"]] = counts.get(s["branch"], 0) + 1\nprint(counts)', tests: [{ out: ["ECE", "2"] }, { files: { "students.csv": "name,branch,marks\nAnu,CSE,100\nBala,CSE,99\nChinni,CSE,70\n" }, out: ["CSE", "3"] }] },
      { n: 3, note: "Columns: `rank,name,marks`.", starter: "import csv\n\n", a: 'import csv\n\nwith open("students.csv", newline="", encoding="utf-8") as f:\n    rows = list(csv.DictReader(f))\nrows.sort(key=lambda r: int(r["marks"]), reverse=True)\n\nwith open("ranked.csv", "w", newline="", encoding="utf-8") as f:\n    writer = csv.writer(f)\n    writer.writerow(["rank", "name", "marks"])\n    for rank, r in enumerate(rows, start=1):\n        writer.writerow([rank, r["name"], r["marks"]])\n\nprint(open("ranked.csv", encoding="utf-8").read())', tests: [{ calls: [['open("ranked.csv", encoding="utf-8").read().split()', '["rank,name,marks", "1,Sita,91", "2,Ravi,78", "3,Kiran,36"]', "`ranked.csv` lo first line `rank,name,marks`, tarvatha `1,Sita,91` undali."]] }] },
      { n: 4, note: 'File `settings.json`, default `{"goal_minutes": 50}`. File already unte daanni marchakudadu.', starter: "import json\nfrom pathlib import Path\n\n", a: 'import json\nfrom pathlib import Path\n\nfile = Path("settings.json")\nif not file.exists():\n    file.write_text(json.dumps({"goal_minutes": 50}), encoding="utf-8")\nprint(json.loads(file.read_text(encoding="utf-8")))', tests: [{ calls: [['__import__("json").load(open("settings.json"))', '{"goal_minutes": 50}', "`settings.json` lo default settings undali."]] }, { files: { "settings.json": '{"goal_minutes": 90}' }, calls: [['__import__("json").load(open("settings.json"))', '{"goal_minutes": 90}', "File already unte paatha settings alage undali."]] }] },
    ],
    "21": [
      { under: "Program 1", starter: 'with open("app.log", "w", encoding="utf-8") as f:\n    f.write("INFO started\\nERROR disk full\\nINFO saved\\nERROR timeout\\n")\n\n# prathi level enni sarlu vachindo dictionary lo count chesi print cheyandi\n', tests: [{ has: ["'INFO': 2", "'ERROR': 2"] }] },
      { under: "Program 2", note: "Good vaatini `good` list lo `(name, marks)` ga, migathavi `bad` list lo pettandi.", starter: 'raw = ["Ravi,78", "Sita,abc", "Kiran,36", "bad line"]\ngood = []\nbad = []\n\n', tests: [{ calls: [["good", '[("Ravi", 78), ("Kiran", 36)]', "`good` lo `('Ravi', 78)` and `('Kiran', 36)` undali. Marks `int` ga."], ["bad", '["Sita,abc", "bad line"]', "`bad` lo `'Sita,abc'` and `'bad line'` undali."]] }] },
    ],
  },
  quiz: {
    "1": [
      { q: "Ee code output enti?", code: 'x = 5\nx = 8\nprint(x)', options: ["8", "5", "5 8", "13"], why: "Dabba lo kotha value pedithe paathadi pothundi. Ippudu `x` lo 8 undi." },
      { q: "Output enti?", code: 'name = "Sita"\nprint("name")', options: ["name", "Sita", '"name"', "NameError"], why: "Quotes lopala unnadi text. Variable value kavali ante quotes lekunda `print(name)`." },
      { q: "Eh variable peru **tappu**?", options: ["2nd_year", "year2", "second_year", "_year"], why: "Variable peru number tho start avvakudadu." },
    ],
    "2": [
      { q: "User `20` type chesadu. Output enti?", code: 'age = input()\nprint(age + "1")', options: ["201", "21", "20 1", "TypeError"], why: '`input()` eppudu text isthundi. `"20" + "1"` ante `"201"`.' },
      { q: "`type(3.0)` enti?", options: ["float", "int", "str", "bool"], why: "Point undi kabatti `float`. Value 3 ye ayina type maaradu." },
      { q: "Output enti?", code: 'print(int("7") + 3)', options: ["10", "73", "7 3", "TypeError"], why: '`int("7")` text ni number 7 chesindi. 7 + 3 = 10.' },
    ],
    "3": [
      { q: "`17 % 5` enta?", options: ["2", "3", "3.4", "12"], why: "5 mudu sarlu = 15. Migilindi 2." },
      { q: "Output enti?", code: "print(7 // 2, 7 / 2)", options: ["3 3.5", "3.5 3", "3 3", "4 3.5"], why: "`//` point tarvatha teesesthundi, `/` full answer isthundi." },
      { q: "Output enti?", code: 'n = 4\nprint(f"{n} x 2 = {n * 2}")', options: ["4 x 2 = 8", "{n} x 2 = {n * 2}", "4 x 2 = n * 2", "8"], why: "f-string lo `{}` lopala unnadi calculate avuthundi." },
    ],
    "4": [
      { q: "Output enti?", code: 'marks = 80\nif marks >= 40:\n    print("Pass")\nelif marks >= 75:\n    print("Distinction")', options: ["Pass", "Distinction", "Pass Distinction", "Em raadu"], why: "First True ayina daggara aagipothundi. Anduke pedda condition mundu rayali." },
      { q: "`5 == 5.0` enti?", options: ["True", "False", "5", "Error"], why: "Values compare avuthayi. 5 and 5.0 value okkate." },
      { q: "Ee condition eppudu True?", code: "age > 18 and marks > 60", options: ["Rendu True ayithe matrame", "Okkati True ayina chalu", "Rendu False ayithe", "Eppudu True"], why: "`and` ki rendu True kavali. Okkati chalu ante `or`." },
    ],
    "5": [
      { q: "`range(2, 6)` lo numbers enti?", options: ["2, 3, 4, 5", "2, 3, 4, 5, 6", "3, 4, 5, 6", "3, 4, 5"], why: "Start include, stop include kaadu. 6 daggara gate undi." },
      { q: "Output enti?", code: "total = 0\nfor i in range(1, 4):\n    total += i\nprint(total)", options: ["6", "10", "3", "0"], why: "1 + 2 + 3 = 6. 4 raadu." },
      { q: "`total = 0` ni loop **lopala** pedithe em avuthundi?", options: ["Prathi round lo malli 0 avuthundi", "Error vasthundi", "Em maaradu", "Loop aagipothundi"], why: "Prathi round ki kotha khali bank techinattu. Paatha coins pothayi." },
    ],
    "6": [
      { q: "Output enti?", code: "n = 3\nwhile n > 0:\n    n -= 1\nprint(n)", options: ["0", "1", "3", "-1"], why: "3, 2, 1, 0. 0 ayyaka condition False, loop aagindi." },
      { q: "`continue` em chesthundi?", options: ["Ee round vadilesi next round ki velthundi", "Loop motham aaputhundi", "Program aaputhundi", "Loop malli modati nunchi start chesthundi"], why: "Loop motham aapedi `break`." },
      { q: "Ee loop lo problem enti?", code: "n = 1\nwhile n < 5:\n    print(n)", options: ["Eppatiki aagadu", "Okka sari matrame run avuthundi", "SyntaxError", "Asalu run avvadu"], why: "`n` maaratledu, kabatti `n < 5` eppudu True. `n += 1` kavali." },
    ],
    "7": [
      { q: "Output enti?", code: 'print("2" * 3, 2 * 3)', options: ["222 6", "6 6", "222 222", "TypeError"], why: "Text ni multiply chesthe repeat avuthundi, number ayithe lekka." },
      { q: "`range(10, 0, -3)` numbers enti?", options: ["10, 7, 4, 1", "10, 7, 4, 1, 0", "10, 7, 4", "Em ravu"], why: "3 chopuna thagguthundi. 0 daggara gate, kani 1 varaku vasthundi." },
      { q: "Number odd aa ani eh condition cheppthundi?", options: ["n % 2 == 1", "n / 2 == 1", "n // 2 == 1", "n % 2 = 1"], why: "2 tho divide chesthe 1 migilithe odd. Compare ki `==` kavali." },
    ],
    "8": [
      { q: "`[10, 20, 30][1]` enti?", options: ["20", "10", "30", "IndexError"], why: "Lekka 0 nunchi: index 0 lo 10, index 1 lo 20." },
      { q: "Output enti?", code: "nums = [1, 2]\nnums.append(5)\nprint(len(nums))", options: ["3", "2", "5", "8"], why: "Oka item add ayyindi. Motham 3 items." },
      { q: "3 items unna list lo `nums[3]` adigithe?", options: ["IndexError", "Last item", "None", "0"], why: "Indexes 0, 1, 2 matrame. Last item ki `nums[-1]`." },
    ],
    "9": [
      { q: "Output enti?", code: "a = [1, 2]\nb = a\nb.append(3)\nprint(a)", options: ["[1, 2, 3]", "[1, 2]", "[3]", "Error"], why: "`b = a` kotha list cheyadu. Okate list ki rendu perlu. Copy ki `a.copy()`." },
      { q: "`[5, 6, 7, 8][1:3]` enti?", options: ["[6, 7]", "[5, 6, 7]", "[6, 7, 8]", "[5, 6]"], why: "Index 1 nunchi start, index 3 raadu." },
      { q: "Output enti?", code: "nums = [3, 1, 2]\nprint(nums.sort())", options: ["None", "[1, 2, 3]", "[3, 1, 2]", "Error"], why: "`.sort()` aa list ne marchi `None` isthundi. Kotha list ki `sorted(nums)`." },
    ],
    "10": [
      { q: '`"python"[::-1]` enti?', options: ["nohtyp", "python", "n", "Error"], why: "Step -1 ante chivari nunchi mundu ki." },
      { q: "Output enti?", code: 's = "hi"\ns.upper()\nprint(s)', options: ["hi", "HI", "Hi", "None"], why: "String maaradu. Kotha string ni `s = s.upper()` ani store cheyali." },
      { q: '`"a,b,c".split(",")` em isthundi?', options: ["['a', 'b', 'c']", "'abc'", "['a,b,c']", "('a', 'b', 'c')"], why: "Comma daggara cut chesi list isthundi. Malli kalapadaniki `join`." },
    ],
    "11": [
      { q: "`len({1, 2, 2, 3})` enta?", options: ["3", "4", "2", "Error"], why: "Set lo repeat undadu: {1, 2, 3}." },
      { q: "Tuple gurinchi edi correct?", options: ["Create chesaka items marchalemu", "Repeat items undakudadu", "Order undadu", "Numbers matrame untayi"], why: "Tuple seal vesina gift box laantidi." },
      { q: "`{1, 2, 3} & {2, 3, 4}` enti?", options: ["{2, 3}", "{1, 2, 3, 4}", "{1, 4}", "{1}"], why: "`&` rendintlo common unnavi isthundi." },
    ],
    "12": [
      { q: "Output enti?", code: 'd = {"a": 1}\nprint(d.get("b", 0))', options: ["0", "None", "KeyError", "1"], why: "`b` ledu, kabatti `.get()` manam ichina 0 isthundi." },
      { q: "Output enti?", code: 'd = {"a": 1}\nd["a"] = 5\nprint(len(d))', options: ["1", "2", "5", "KeyError"], why: "Key already undi, value matrame maarindi. Kotha key raaledu." },
      { q: 'Key lekunda `d["x"]` adigithe?', options: ["KeyError", "None", "0", "IndexError"], why: "Safe ga adagadaniki `.get()` or `in` vadandi." },
    ],
    "13": [
      { q: "Output enti?", code: "def add(a, b):\n    a + b\n\nprint(add(2, 3))", options: ["None", "5", "2 3", "Error"], why: "`return` ledu. Return lekapothe function `None` isthundi." },
      { q: "Output enti?", code: 'def hi(name="Anna"):\n    return "Hi " + name\n\nprint(hi())', options: ["Hi Anna", "Hi", "Hi name", "TypeError"], why: "Value ivvakapothe default vadutundi." },
      { q: "`return` line tarvatha unna lines em avuthayi?", options: ["Run avvavu", "Next run avuthayi", "Rendu sarlu run avuthayi", "Error isthayi"], why: "`return` daggara function ayipothundi." },
    ],
    "14": [
      { q: "Prathi item enni sarlu vachindo lekka pettadaniki best toy edi?", options: ["Dictionary", "Tuple", "Set", "String"], why: "Item key, count value." },
      { q: "Output enti?", code: 'print("-".join(["a", "b"]))', options: ["a-b", "-ab", "['a-b']", "ab-"], why: "`join` items madhyalo `-` pedthundi." },
      { q: "Output enti?", code: "x = [3, 1, 2]\ny = sorted(x)\nprint(x[0], y[0])", options: ["3 1", "1 1", "1 3", "3 3"], why: "`sorted` kotha list isthundi. `x` alage untundi." },
    ],
    "15": [
      { q: "Traceback lo mundu eh line chadavali?", options: ["Last line", "First line", "Middle line", "Chadavakkarledu"], why: "Last line lo error peru and reason untundi." },
      { q: "Output enti?", code: 'try:\n    print("A")\n    int("x")\n    print("B")\nexcept ValueError:\n    print("C")', options: ["A C", "A B C", "C", "A B"], why: "Error vachina ventane `except` ki velthundi. B skip." },
      { q: '`[1, 2]["0"]` eh error isthundi?', options: ["TypeError", "IndexError", "ValueError", "KeyError"], why: "List index number undali, text kaadu." },
    ],
    "16": [
      { q: '`open("notes.txt", "w")` unna file ni em chesthundi?', options: ["Paatha content cheripesthundi", "Chivara add chesthundi", "Chaduvuthundi", "Error isthundi"], why: '`"w"` eraser laantidi. Add cheyali ante `"a"`.' },
      { q: "`with open(...)` enduku vadatham?", options: ["File automatic ga close avuthundi", "File fast ga open avuthundi", "File hide avuthundi", "Internet nunchi file vasthundi"], why: "Pani ayyaka (error vachina) file close avuthundi." },
      { q: "Prathi line chivara vache `\\n` ni teeyadaniki?", options: ["line.strip()", "line.split()", "line.append()", "line.close()"], why: "`strip()` rendu vaipula spaces and `\\n` teesesthundi." },
    ],
    "17": [
      { q: "`from math import sqrt` tarvatha correct line edi?", options: ["sqrt(16)", "math.sqrt(16)", "import.sqrt(16)", "sqrt.math(16)"], why: "`sqrt` ni direct ga techukunnam. `math` ane peru raaledu." },
      { q: "`random.randint(1, 6)` lo 6 vasthunda?", options: ["Vasthundi", "Raadu", "Error isthundi", "Okka sari matrame vasthundi"], why: "`range` laaga kaadu. `randint` lo rendu chivari numbers kuda untayi." },
      { q: "Mee file ki `random.py` ani peru pedithe em avuthundi?", options: ["`import random` mee file ne techukuntundi", "Em kaadu", "Program fast avuthundi", "Python delete avuthundi"], why: "Python mundu mee folder lo vethukuthundi. Module perlu mee files ki pettakandi." },
    ],
    "18": [
      { q: "Output enti?", code: "print([n * 2 for n in range(3)])", options: ["[0, 2, 4]", "[2, 4, 6]", "[0, 1, 2]", "[0, 2, 4, 6]"], why: "`range(3)` ante 0, 1, 2. Okkokkati × 2." },
      { q: "Output enti?", code: "print([n for n in [5, 12, 8] if n > 7])", options: ["[12, 8]", "[5]", "[8, 12]", "[True, True]"], why: "Condition True unnavi matrame, order same." },
      { q: '`sorted(["bb", "a", "ccc"], key=len)` enti?', options: ["['a', 'bb', 'ccc']", "['ccc', 'bb', 'a']", "[1, 2, 3]", "['bb', 'a', 'ccc']"], why: "`key=len` ante length batti sort." },
    ],
    "19": [
      { q: "Class and object ki correct example?", options: ["Class = mould, object = biscuit", "Class = biscuit, object = mould", "Rendu okkate", "Class = number, object = text"], why: "Okka mould tho enno biscuits cheyochu." },
      { q: "`__init__` eppudu run avuthundi?", options: ["Kotha object create chesinappudu", "Program close ayinappudu", "Manam `init` ani pilichinappudu matrame", "Class rayagane"], why: "`Book(...)` anagane `__init__` run avuthundi." },
      { q: "Output enti?", code: "class Box:\n    def __init__(self, n):\n        self.n = n\n\na = Box(1)\nb = Box(2)\nb.n = 9\nprint(a.n)", options: ["1", "9", "2", "Error"], why: "`a` and `b` veru objects. `b` ni maristhe `a` maaradu." },
    ],
    "20": [
      { q: 'CSV nunchi vachina `row["marks"]` eh type?', options: ["str", "int", "float", "list"], why: "CSV lo anni text. Lekkala mundu `int()` kavali." },
      { q: "`json.loads` em chesthundi?", options: ["JSON text ni Python data chesthundi", "Python data ni text chesthundi", "File delete chesthundi", "Internet nunchi teesthundi"], why: "Text nunchi data: `loads`. Data nunchi text: `dumps`." },
      { q: "Python `True` JSON lo ela untundi?", options: ["true", "True", '"True"', "1"], why: "JSON lo chinna letters: `true`, `false`, `null`." },
    ],
    "21": [
      { q: 'Output enti?', code: 'nums = ["4", "x", "6"]\ntotal = 0\nfor n in nums:\n    try:\n        total += int(n)\n    except ValueError:\n        pass\nprint(total)', options: ["10", "4", "46", "ValueError"], why: "`x` skip ayyindi. 4 + 6 = 10." },
      { q: "Data ni program close ayyaka kuda unchali ante?", options: ["File lo save cheyali", "Variable lo pettali", "List lo pettali", "`print` cheyali"], why: "Variables program tho paate pothayi." },
      { q: "`self.size` lo `self` evaru?", options: ["Method ni pilichina object", "Class peru", "Python program", "First variable"], why: "`a.show()` ante `self` ante `a`." },
    ],
    "22": [
      { q: "Oka expense ki amount, category, note unnayi. Okka expense ni denilo pettali?", options: ["Dictionary", "Number", "Set", "Boolean"], why: "Perlu unna values ki dictionary. Anni expenses kalipi list." },
      { q: "`add_expense` function `print` kakunda data return / update cheyadam enduku manchidi?", options: ["Test cheyadam easy", "Fast ga run avuthundi", "Python rule adi", "Memory thakkuva"], why: "Return ayina value ni check cheyochu. Print ayinadi chudagalam matrame." },
      { q: "Output enti?", code: 'items = [{"amt": 20}, {"amt": 30}]\nprint(sum(i["amt"] for i in items))', options: ["50", "2030", "[20, 30]", "TypeError"], why: "Prathi dictionary nunchi `amt` teesukuni kalipindi." },
    ],
    "23": [
      { q: "Load chesinappudu file lekapothe em cheyadam manchidi?", options: ["Khali list ivvadam", "Program crash avvanivvadam", "User ni thittadam", "Computer restart"], why: "First time run chesinappudu file undadu. Adi normal." },
      { q: '`if __name__ == "__main__":` kindha code eppudu run avuthundi?', options: ["File ni direct ga run chesinappudu", "`import` chesinappudu", "Eppudu run avvadu", "Error vachinappudu"], why: "`import` chesthe functions matrame vasthayi, test code run avvadu." },
      { q: '"Round trip test" ante enti?', options: ["Save chesi, load chesi, same data vachinda chudadam", "Rendu sarlu print cheyadam", "File ni copy cheyadam", "Loop rendu sarlu tippadam"], why: "Pettinadi pettinattu tirigi vasthe save and load rendu correct." },
    ],
    "24": [
      { q: "Menu program lo `while True` enduku?", options: ["User quit ane varaku menu malli chupinchadaniki", "Program fast avvadaniki", "Errors raakunda", "File save avvadaniki"], why: "Quit choose chesinappudu `break`." },
      { q: "User amount daggara `abc` type chesadu. Program em cheyali?", options: ["Message chupinchi malli adagali", "Crash avvali", "0 ga save cheyali", "File delete cheyali"], why: "`try` / `except ValueError` tho malli adagandi." },
      { q: "Output enti?", code: 'print("2027-01-20"[:7])', options: ["2027-01", "2027-01-", "01-20", "2027"], why: "First 7 characters. Month filter ki ide trick." },
    ],
    "25": [
      { q: "Questions ni code lo kakunda `questions.json` lo enduku pedatham?", options: ["Code muttakunda questions add cheyochu", "JSON fast ga run avuthundi", "Python ki list raadu", "File chinnaga untundi"], why: "Data veru, code veru. Friend kuda questions rayochu." },
      { q: "Ee JSON lo tappu enti?", code: '{"q": "2 + 2?", "answer": 2,}', options: ["Chivari comma", "Double quotes", "Number ki quotes levu", "Tappu ledu"], why: "JSON lo last item tarvatha comma undakudadu." },
      { q: "Data load ayyaka mundu em cheyali?", options: ["Prathi question lo kavalasina keys unnaya check", "Direct ga quiz start", "File delete", "Sort"], why: "Tappu data ni mundu pattukunte madhyalo crash avvadu." },
    ],
    "26": [
      { q: "User option 1 choose chesthe list index enta?", options: ["0", "1", "2", "-1"], why: "Manushulu 1 nunchi, lists 0 nunchi. Anduke `answer - 1`." },
      { q: "`random.shuffle(items)` em return chesthundi?", options: ["None", "Kotha list", "First item", "Number"], why: "Aa list ne kalipesthundi. `items = random.shuffle(items)` ani rayakandi." },
      { q: "`input()` ni logic nunchi veru cheyadam enduku?", options: ["Type cheyakunda logic test cheyochu", "Input slow kabatti", "Python rule", "Lines penchadaniki"], why: "`is_correct(q, 2)` ni direct ga call chesi check cheyochu." },
    ],
    "27": [
      { q: "Output enti?", code: 'score, total = 7, 10\nprint(f"{score / total * 100:.0f}%")', options: ["70%", "0.7%", "70.0%", "7%"], why: "0.7 × 100 = 70, `.0f` ante decimals levu." },
      { q: "Project ni inkokallaki ichi test cheyinchadam enduku?", options: ["Manam oohinchani inputs isthaaru", "Vaallu code rastharu", "Fast avuthundi", "Avasaram ledu"], why: "Mana program ni mana laaga evaru vadaru." },
      { q: "High score file lekapothe `best` start value enti?", options: ["0", "100", "Error", "Text"], why: "Inka evaru aadaledu, kabatti 0." },
    ],
    "28": [
      { q: "Sontha project ki first step edi?", options: ["Paper meeda chinna plan", "Direct ga code", "Logo design", "GitHub upload"], why: "User em cheyali, data ela untundi. Ivi mundu." },
      { q: "Time chalatledu. Em cheyali?", options: ["Features thagginchi, okati pani chesela cheyali", "Anni sagam sagam cheyali", "Project vadileyali", "Rathri antha nidra maneyali"], why: "Pani chese chinna project, sagam ayina pedda project kanna better." },
      { q: "Output enti?", code: "attended, total = 30, 40\nprint(attended / total * 100 >= 75)", options: ["True", "False", "75.0", "Error"], why: "30/40 = 75%. `>=` kabatti 75 kuda True." },
    ],
    "29": [
      { q: "Rendu chotla same 5 lines unte em cheyali?", options: ["Function cheyali", "Comment pettali", "Alage vadileyali", "Moodo sari copy cheyali"], why: "Okka chota maristhe anni chotla maaruthundi." },
      { q: "Eh variable peru better?", options: ["total_marks", "x1", "tm", "data2"], why: "Peru chudagane artham avvali." },
      { q: "Khali Enter kodithe `int(input())` em avuthundi?", options: ["ValueError", "0 vasthundi", "None vasthundi", "Malli adugutundi"], why: '`int("")` cheyaleru. User laaga test chesthe ivi dorukuthayi.' },
    ],
    "30": [
      { q: "README lo em undali?", options: ["Project em chesthundi, ela run cheyali", "Mee password", "Motham code copy", "Marks list"], why: "Chusina vaallu 1 nimisham lo artham chesukovali." },
      { q: "List and tuple main difference?", options: ["List marchochu, tuple marchalemu", "List lo numbers matrame", "Tuple pedda list", "Difference ledu"], why: "Interview lo common question." },
      { q: "GitHub lo em pettakudadu?", options: ["Passwords and API keys", "README", "Python files", "Project screenshots"], why: "Public repo lo andaru chustharu." },
    ],
  },
};

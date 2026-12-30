import { slugify } from "@/lib/markdown";

export interface BlogProject {
  name: string;
  repo: string;
  url: string;
  lane: string;
  stack: string[];
  summary: string;
  standout: string;
  heading: string;
  sectionId: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  category: string;
  tags: string[];
  author: {
    name: string;
    role: string;
  };
  projects?: BlogProject[];
  content: string;
}

function makeProject(project: Omit<BlogProject, "sectionId">): BlogProject {
  return {
    ...project,
    sectionId: slugify(project.heading),
  };
}

const picoProjects: BlogProject[] = [
  makeProject({
    name: "USBvalve",
    repo: "cecio/USBvalve",
    url: "https://github.com/cecio/USBvalve",
    lane: "Cybersecurity / Hardware Security",
    stack: ["RP2040 / RP2350", "OLED", "USB Host", "HID"],
    summary:
      "Turns a Raspberry Pi Pico (RP2040/RP2350) with a small OLED screen into a live USB activity monitor and BadUSB detector, with support for a Pi Pico Watch version.",
    standout:
      "Shows real hardware security and USB protocol understanding instead of just blinking an LED.",
    heading: "1. USBvalve: Spot fake USB drives and BadUSB attacks",
  }),
  makeProject({
    name: "RS-Key",
    repo: "TheMaxMur/RS-Key",
    url: "https://github.com/TheMaxMur/RS-Key",
    lane: "Cybersecurity / Embedded Rust",
    stack: ["Rust no_std", "FIDO2 / WebAuthn", "PGP", "PIV / CCID"],
    summary:
      "An embedded Rust (no_std) firmware that runs FIDO2/U2F, WebAuthn passkeys, PGP, and PIV/CCID smart-card features on Pico, RP2040, or RP2350 boards.",
    standout:
      "Brings together modern login security standards and memory-safe embedded Rust, which gives you great material for security or systems interviews.",
    heading: "2. RS-Key: Build a security key in embedded Rust",
  }),
  makeProject({
    name: "pico-fido",
    repo: "polhenarejos/pico-fido",
    url: "https://github.com/polhenarejos/pico-fido",
    lane: "Cybersecurity / Hardware Auth",
    stack: ["RP2040", "FIDO2", "WebAuthn", "Passkeys"],
    summary:
      "Open-source FIDO2 and WebAuthn firmware for the Raspberry Pi Pico so you can make your own hardware security key.",
    standout:
      "You can demo it live in an interview by logging into a real account or passkey screen using a board that costs under $5.",
    heading: "3. pico-fido: Make your own $5 passkey hardware key",
  }),
  makeProject({
    name: "GP2040-CE",
    repo: "OpenStickCommunity/GP2040-CE",
    url: "https://github.com/OpenStickCommunity/GP2040-CE",
    lane: "Robotics & Hardware Control / Embedded C++",
    stack: ["Embedded C++", "RP2040", "USB HID", "Web Config"],
    summary:
      "Fast, low-latency gamepad and controller firmware for RP2040 and Raspberry Pi Pico boards with a web page built in for setup.",
    standout:
      "A solid starting point if you want to build a custom controller for a robot, rover, or drone, and it teaches fast button polling, debouncing, and USB HID.",
    heading: "4. GP2040-CE: Fast C++ controller firmware for robots and rovers",
  }),
  makeProject({
    name: "Pico-Security-System",
    repo: "Makoebu/Pico-Security-System",
    url: "https://github.com/Makoebu/Pico-Security-System",
    lane: "IoT & Smart Monitoring",
    stack: ["MFRC522 RFID", "Laser + LDR", "Flame Sensor", "I2C LCD", "Pico W"],
    summary:
      "A breadboard alarm and access system on the Raspberry Pi Pico using an MFRC522 RFID reader, laser + photoresistor (LDR) tripwire, flame sensor, I2C LCD, RGB LED, and buzzer.",
    standout:
      "Quick to wire up for a demo video, and easy to upgrade into an IoT project by adding Wi-Fi alerts on a Pico W.",
    heading: "5. Pico-Security-System: A breadboard alarm you can upgrade to IoT",
  }),
];

export const blogPosts: BlogPost[] = [
  {
    slug: "python-50-minute-daily-plan",
    title: "The 50-Minute Python Plan: Learn the Basics in 30 Days",
    excerpt:
      "A day-by-day Python plan for beginners: one lesson, one task and one test for each of 30 days, linked to our free Tenglish course. Includes where to start, what to do when stuck, and how to recover missed days.",
    publishedAt: "2026-12-30",
    readTime: "12 min read",
    category: "Python & Study Plans",
    tags: ["Python", "Study Plan", "Beginners", "30 Days", "Projects", "Placements"],
    author: {
      name: "Engineerudu Editorial",
      role: "Study Plans & Career Guidance",
    },
    content: `You saved ten Python playlists. You watch a new video every day. But when you open an empty file, you cannot write one line on your own. **You do not need more videos. You need to know exactly what to do today, and how to check that you learned it.**

That is what this page gives you: 30 days, 50 minutes a day, with one lesson, one task and one test for each day. Every lesson is free in our [30 Days of Python course in Tenglish](/courses/7).

> **Important:** This gives you strong Python basics and three small projects. It does not make you an expert in a month, and it does not get you a job by itself. What you keep building after Day 30 matters more.

## Start here

1. **Find your starting day** in the table below. Not everyone needs Day 1.
2. **Set up Python once** using [Day 1](/courses/7#day-1). It covers Windows, Mac and using only a phone browser.
3. **Fix one time slot** for 50 minutes, such as right after dinner. Same time every day.

| Your situation | Start from |
| :--- | :--- |
| Never written code | [Day 1](/courses/7#day-1) |
| Studied C in first year, but forgot most of it | [Day 1](/courses/7#day-1), and do two days in one sitting if it feels easy |
| Comfortable with \`if\` and loops in any language | Take the [Day 7 test](/courses/7#day-7). If you can write 3 of the 4 programs, start at [Day 8](/courses/7#day-8) |
| Know lists, dictionaries and functions in Python | Take the [Day 14 test](/courses/7#day-14). If you pass, start at [Day 15](/courses/7#day-15) |

## What to do in your 50 minutes

| Time | What to do | How |
| :--- | :--- | :--- |
| **10 min** | Recall | Open an empty file. Rewrite yesterday's main program without looking |
| **15 min** | Learn | Read today's lesson and type every example. Your output must match the one shown |
| **20 min** | Practise | Do the practice questions. Try each one for at least 5 minutes before you see the answer |
| **5 min** | Review | Write down one mistake you made today and what fixed it |

Here is what that looks like on a real day, [Day 12: Dictionaries](/courses/7#day-12):

- **0–10:** Rewrite yesterday's "first repeated number" program from memory. You forget \`set()\`, check it, and write it again.
- **10–25:** Type the student dictionary, the \`.get()\` example and the letter counter. Change \`"banana"\` to your own name and guess the output before running it.
- **25–45:** Write the word counter yourself. You get a \`KeyError\`. You read the last line, realise the key does not exist yet, and use \`.get(word, 0)\`.
- **45–50:** Note: "New key needs a default value. Use \`.get()\`."

That one \`KeyError\` taught you more than another video would have.

## Week 1: Make the computer follow you (Days 1–7)

**Goal:** write a small program that takes input, makes a decision and repeats something.

| Day | Lesson | Build today | Done when you can |
| :--- | :--- | :--- | :--- |
| 1 | [Setup, print and variables](/courses/7#day-1) | Your introduction in one line | Swap two variables |
| 2 | [Input and data types](/courses/7#day-2) | Age calculator | Explain why \`input()\` needs \`int()\` |
| 3 | [Operators and f-strings](/courses/7#day-3) | Simple interest calculator | Say what \`17 % 5\` gives and why |
| 4 | [Conditions](/courses/7#day-4) | Marks to grade | Explain why the order of conditions matters |
| 5 | [for loops](/courses/7#day-5) | Sum, factorial, prime check | Draw the dry-run table for a sum |
| 6 | [while loops](/courses/7#day-6) | Number guessing game | Choose between \`for\` and \`while\` |
| 7 | [Test 1](/courses/7#day-7) | 4 programs without notes | Finish at least 3 of the 4 |

### Week 1, day by day

- [Day 1](/courses/7#day-1): **Setup, print, variables.** Learn: install Python, run one file, store your name in a variable. Practise: swap two variables, then print three lines with one \`print()\`. Watch out: a \`NameError\` usually means missing quotes or a spelling mistake.
- [Day 2](/courses/7#day-2): **Input and types.** Learn: \`int\`, \`float\`, \`str\` and why \`input()\` always gives text. Practise: age calculator, average of two decimals, marks percentage. Watch out: \`"10" + "20"\` gives \`1020\`, not 30.
- [Day 3](/courses/7#day-3): **Operators and f-strings.** Learn: \`//\`, \`%\` and \`:.2f\`. Practise: simple interest, seconds to minutes, how many ₹500 and ₹100 notes make an amount. Watch out: \`=\` stores a value, \`==\` compares two values.
- [Day 4](/courses/7#day-4): **Conditions.** Learn: \`if\`, \`elif\`, \`else\`, \`and\`, \`or\`. Practise: largest of three numbers, leap year, ticket price by age. Watch out: \`if answer == "yes" or "y"\` is always true. The lesson shows why.
- [Day 5](/courses/7#day-5): **for loops.** Learn: \`range()\` and the sum pattern. Practise: factorial, prime check, one star pattern. Watch out: \`range(1, 5)\` stops at 4. Draw at least one dry-run table today.
- [Day 6](/courses/7#day-6): **while loops.** Learn: \`while\`, \`break\`, \`continue\`. Practise: reverse a number, count its digits, build the guessing game. Watch out: if nothing changes inside the loop, it never stops. Press Ctrl + C.
- [Day 7](/courses/7#day-7): **Test 1.** 10 minutes of quick questions, 30 minutes for four programs, 10 minutes to fix your weakest topic. Bonus: the calculator that uses everything from this week.

**Where students get stuck: Day 5.** Loops look easy on screen and confusing in your own file. Do the dry run on paper. For every round, write the value of \`i\` and \`total\`. Almost all loop confusion ends there.

## Week 2: Handle real data (Days 8–14)

**Goal:** store many values, search them, and put your code into functions.

| Day | Lesson | Build today | Done when you can |
| :--- | :--- | :--- | :--- |
| 8 | [Lists](/courses/7#day-8) | Largest and second largest | Find the largest without \`max()\` |
| 9 | [Slicing and list methods](/courses/7#day-9) | Remove duplicates | Explain why \`b = a\` is not a copy |
| 10 | [Strings](/courses/7#day-10) | Palindrome, vowels, anagram | Use \`split()\` and \`join()\` |
| 11 | [Tuples and sets](/courses/7#day-11) | Common items in two lists | Choose between list, tuple and set |
| 12 | [Dictionaries](/courses/7#day-12) | Word counter | Write the counting pattern from memory |
| 13 | [Functions](/courses/7#day-13) | Grade and average functions | Show the difference between \`print\` and \`return\` |
| 14 | [Test 2](/courses/7#day-14) | Class report, Two Sum | Finish at least 2 of the 3 programs |

### Week 2, day by day

- [Day 8](/courses/7#day-8): **Lists.** Learn: index, \`append\`, looping over a list. Practise: largest without \`max()\`, second largest, split even and odd numbers. Watch out: a list of 4 items ends at index 3.
- [Day 9](/courses/7#day-9): **Slicing and sorting.** Learn: \`[1:4]\`, \`[::-1]\`, \`sorted()\` and how bubble sort works inside. Practise: top 3 marks, rotate a list, move zeros to the end. Watch out: never remove items from a list while looping over it.
- [Day 10](/courses/7#day-10): **Strings.** Learn: \`strip\`, \`lower\`, \`split\`, \`join\`. Practise: count vowels, longest word, anagram check, password checker. Watch out: string methods return a new string, so save the result.
- [Day 11](/courses/7#day-11): **Tuples and sets.** Learn: when data should not change, and how sets remove duplicates. Practise: common items, first repeated number, attendance across two days. Watch out: \`{}\` is an empty dictionary, not an empty set.
- [Day 12](/courses/7#day-12): **Dictionaries.** Learn: keys, \`.get()\`, \`.items()\`. Practise: word counter, top scorer, group students by branch. Watch out: a missing key gives \`KeyError\`. This is the most useful day of the week, so take a second day if you need it.
- [Day 13](/courses/7#day-13): **Functions.** Learn: \`def\`, parameters, \`return\`. Practise: grade, vowel count and average functions, then split one old program into functions. Watch out: \`print\` shows a value, \`return\` gives it back.
- [Day 14](/courses/7#day-14): **Test 2.** Guess the output of five short programs, then write the class report, Two Sum and first unique letter. Bonus: the shopping bill mini project.

**Where students get stuck: Day 13.** If a function shows \`None\`, you printed inside it and did not return anything:

\`\`\`python
def add(a, b):
    print(a + b)      # shows the answer, but gives nothing back

result = add(10, 20)
print(result)         # None
\`\`\`

Change \`print\` to \`return\` inside the function and it works. Calculate inside, print outside.

## Week 3: Write programs that do not break (Days 15–21)

**Goal:** read errors calmly, save data in files, and handle wrong input.

| Day | Lesson | Build today | Done when you can |
| :--- | :--- | :--- | :--- |
| 15 | [Errors and debugging](/courses/7#day-15) | Division that never crashes | Explain an error from its last line |
| 16 | [Files](/courses/7#day-16) | Diary program | Say what \`"w"\` does to an old file |
| 17 | [Modules](/courses/7#day-17) | Dice, exam countdown | Import a module and use it |
| 18 | [Comprehensions and sorting](/courses/7#day-18) | Rank students by marks | Rewrite 3 old loops in one line |
| 19 | [Classes and objects](/courses/7#day-19) | Bank account class | Explain \`self\` in one sentence |
| 20 | [CSV and JSON](/courses/7#day-20) | Branch-wise average | Read a CSV and calculate from it |
| 21 | [Test 3](/courses/7#day-21) | Log analyzer, safe report | Handle bad data without a crash |

### Week 3, day by day

- [Day 15](/courses/7#day-15): **Errors and debugging.** Learn: read a traceback from the bottom, \`try\` and \`except\`, and quick tests with \`assert\`. Practise: safe division, find a planted bug, skip bad values in a list. Watch out: an empty \`except:\` hides your own mistakes.
- [Day 16](/courses/7#day-16): **Files.** Learn: \`open()\` with \`"r"\`, \`"w"\`, \`"a"\`. Practise: diary, count lines and words, write failed students to a new file. Watch out: \`"w"\` clears an old file the moment you open it.
- [Day 17](/courses/7#day-17): **Modules.** Learn: \`random\`, \`datetime\`, \`Counter\`, \`pip\` and virtual environments. Practise: dice, days until your exam, a password maker. Watch out: do not name your own file \`random.py\`.
- [Day 18](/courses/7#day-18): **Comprehensions and sorting.** Learn: \`[n * n for n in nums]\` and \`sorted(key=...)\`. Practise: filter marks, rank students with a tie-break. Watch out: if one line is hard to read, use a normal loop.
- [Day 19](/courses/7#day-19): **Classes.** Learn: \`__init__\`, \`self\`, methods, inheritance. Practise: \`BankAccount\`, then the small library system. Watch out: "takes 0 positional arguments but 1 was given" usually means you forgot \`self\`.
- [Day 20](/courses/7#day-20): **CSV and JSON.** Learn: \`csv.DictReader\`, \`json.load\`. Practise: branch-wise average, clean a file with missing marks, convert CSV to JSON. Watch out: every CSV value is text until you convert it.
- [Day 21](/courses/7#day-21): **Test 3.** Log analyzer and safe marks report, then the study log mini project. Before you close the laptop, write the plan for tomorrow's expense tracker on paper.

**Where students get stuck: Day 19.** Classes may not be fully clear on the first day. That is normal. Learn the basic example, move on, and come back after your projects.

## Week 4: Build things that are yours (Days 22–30)

**Goal:** three working projects that you can explain line by line.

| Days | Project | What it proves |
| :--- | :--- | :--- |
| [22](/courses/7#day-22), [23](/courses/7#day-23), [24](/courses/7#day-24) | **Expense tracker:** add, view and total expenses | You can use functions and save data in CSV |
| [25](/courses/7#day-25), [26](/courses/7#day-26), [27](/courses/7#day-27) | **Quiz app:** questions from your own semester subject | You can use JSON and check user input |
| [28](/courses/7#day-28), [29](/courses/7#day-29) | **Your own idea:** no code is given for this one | You can build without a tutorial |
| [30](/courses/7#day-30) | Upload to GitHub with a README for each | Others can see and run your work |

### Week 4, day by day

- [Day 22](/courses/7#day-22): **Expense tracker, part 1.** Build add, show and category totals using only a list. Test each function with an empty list, one item and repeated items.
- [Day 23](/courses/7#day-23): **Expense tracker, part 2.** Save to CSV and load it back. Test: save, load, and check that the data is exactly the same.
- [Day 24](/courses/7#day-24): **Expense tracker, part 3.** Add the menu and input checks. Type \`abc\` and \`-5\` as an amount. Then add one feature of your own, such as delete or a monthly view.
- [Day 25](/courses/7#day-25): **Quiz app, part 1.** Write 10 questions from your own semester subject in JSON. This is also exam revision. Run the checker to catch wrong answer numbers.
- [Day 26](/courses/7#day-26): **Quiz app, part 2.** Ask a question, reject invalid choices, return correct or wrong. Keep the checking logic in its own small function so you can test it.
- [Day 27](/courses/7#day-27): **Quiz app, part 3.** Shuffle, show the score and list what to revise. Add one feature: best score, timer or topics. Give it to a friend and only watch.
- [Day 28](/courses/7#day-28): **Your own project, plan and first version.** Write the idea in one sentence and work out one example on paper. Build only the main calculation today: no menu, no files.
- [Day 29](/courses/7#day-29): **Your own project, finish.** Handle wrong input, use clear names, remove debug prints. Then explain the project aloud in one minute: problem, solution, how it works, hardest bug.
- [Day 30](/courses/7#day-30): **Publish and review.** Write a README for each project and push all three to GitHub. Then answer the 12 interview questions in the lesson without looking.

The course gives you full code for the first two. **Add at least one feature of your own to each.** Without that, it is our project, not yours.

Not sure what to build on Day 28? Try an attendance calculator that tells you how many more classes you need for 75%. Every college student understands that problem.

## When you are stuck, follow this order

1. **Read the last line of the error.** It names the problem. (2 minutes)
2. **Print your variables** just before the line that fails. One of them is not what you think. (5 minutes)
3. **Search the exact error line.** (5 minutes)
4. **Then ask** a friend or an AI tool. Do not ask "fix this". Ask **"why did this happen?"**, then close the chat and fix it yourself.

If AI writes the program, you finish the day but learn nothing. Our guide to [free AI coding tools](/blog/free-ai-coding-tools-smart-stack) lists good options for when you do need help.

## When life breaks the plan

- **Lesson too long for one day:** Days 9, 12, 13 and 19 are bigger. Split them over two days. The extra practice is optional.
- **Missed one day:** continue from the same lesson tomorrow. Do not do two days to catch up.
- **Missed a week:** redo the last test (Day 7, 14 or 21), then continue.
- **Internal exams:** do only the 10-minute recall every day. It keeps the habit alive.
- **Failed a test:** repeat only the days you could not do. Finishing in 40 days with clear basics is better than 30 days with gaps.

## Common questions

**I only have a phone. Can I start?** Yes. Use [Google Colab](https://colab.research.google.com/) in the browser for Weeks 1 to 3. For the Week 4 projects, use a lab or library computer if you can.

**Do I need to be good at maths?** No. School-level arithmetic is enough for this plan.

**Should I learn C or Java first?** If your college is teaching one now, keep it for exams. You can still do this plan alongside it.

**Will I get a certificate?** No. You will have three projects on GitHub that you can explain, which is what an interviewer can actually ask you about.

## After Day 30

Pick **one** direction and stay with it:

- **Placements:** solve 2 problems a day in Python and start [30 Days of SQL in Tenglish](/courses/4). Then follow [The 90-Day Placement Survival Plan](/blog/90-day-placement-survival-plan).
- **Data:** learn SQL first, then pandas.
- **Web development:** learn Flask or Django and build one complete project.
- **ECE and IoT:** try MicroPython with these [Raspberry Pi Pico projects](/blog/5-raspberry-pi-pico-github-projects-for-your-resume).

New to GitHub? Do [15 Days of Git & GitHub](/courses/6) next.

> **Next:** Do not save this for later. Open [Day 1 of the Python course](/courses/7#day-1), set a 50-minute timer and write your first program today.`,
  },
  {
    slug: "free-ai-coding-tools-smart-stack",
    title: "Stop Paying for Every AI Coding Task: The Best Free AI Coding Tools & Smart Workflow",
    excerpt:
      "Claude is a great tool, but you do not need to burn money every month using it for everyday code. Here is the honest list of free AI coding tools — Antigravity, Grok, Cline, Copilot Free, and more — plus how to choose smartly.",
    publishedAt: "2026-12-25",
    readTime: "7 min read",
    category: "AI & Developer Tools",
    tags: ["AI Coding", "Free Tools", "Antigravity", "Grok", "Claude", "Student Stack"],
    author: {
      name: "Engineerudu Editorial",
      role: "AI & Engineering Workflows",
    },
    content: `Let's be honest right from the start: **Claude is a super tool.** Nobody is denying that. *"Claude super tool anedhi nijame — kaani prathi paniki nelaku velu katti daanne vaadalsina avasaram ledhu."*

Every week, students and early builders buy paid AI subscriptions simply because everyone on social media is hyping them up. Then they spend most of that paid quota fixing typos, generating basic CRUD routes, tweaking CSS margins, and explaining simple tracebacks — work that free tools already handle cleanly.

The smarter move is simple: handle everyday coding with solid **free AI coding tools**, and **save Claude only for the genuinely tough problems**. Below is the honest, verified directory of free options — what each one actually does well, where the limits sit, and how to pick just two instead of hoarding ten.

## Quick look at the best free AI coding tools

| Tool | Category | Free Tier Structure | Best Used For |
| :--- | :--- | :--- | :--- |
| **[Google Antigravity](https://antigravity.google)** | Agent-first IDE & CLI | Free individual plan (\`$0/mo\`) with weekly model quota + unlimited Tab completions and Command requests | Everyday multi-file coding, debugging, and agentic builds |
| **[Grok](https://grok.com)** | Web, App & Dev Coding | Free tier with daily usage limits on web & mobile | Fast brainstorming, quick explanations, and code generation |
| **[GitHub Copilot Free](https://github.com/features/copilot)** | IDE Autocomplete & Chat | Free monthly allowance of inline completions and chat (plus [GitHub Student Developer Pack](https://education.github.com/pack) for verified students) | Smooth ghost-text autocomplete inside VS Code and JetBrains |
| **[Cline](https://cline.bot) + [OpenRouter](https://openrouter.ai)** | Open-Source Agent + Router | Free VS Code extension paired with OpenRouter's rotating free model pool | Autonomous multi-file edits with zero monthly subscription |
| **[Google AI Studio](https://aistudio.google.com) & [Gemini CLI](https://github.com/google-gemini/gemini-cli)** | Web Playground & Terminal | Free developer playground for long-context code review + open-source CLI | Reading large codebases, logs, and terminal workflows |
| **[Cursor](https://www.cursor.com) / [Windsurf](https://www.windsurf.com)** | AI-First Editors | Free starter tiers with limited monthly completions and agent requests | Trying a standalone AI-native editor without paying upfront |
| **[OpenCode](https://opencode.ai) / [Aider](https://aider.chat) + [Ollama](https://ollama.com)** | Terminal & Local Models | Free open-source CLIs + local open-weight models on your own laptop | Offline coding and Git-friendly terminal workflows |

> **Important:** AI free tiers, weekly or daily rate limits, rotating free models, and student offers change frequently. Always verify current limits on each tool's official site before depending on it for a project deadline — and never buy a paid plan just because of hype.

## Everyday tools vs. saving Claude for tough problems

You do not need your heaviest paid tool for every single line of code. Match the tool to the difficulty of the task:

| Work Type | Where to Run It | Typical Coding Tasks |
| :--- | :--- | :--- |
| **Everyday Coding (Most Daily Work)** | **Free Tools** (Antigravity, Grok, Cline, Copilot Free) | Fixing typos and small bugs, writing boilerplate CRUD routes, basic SQL queries, HTML/CSS tweaks, unit tests, README docs, and explaining error tracebacks |
| **Tough Problems (High-Context Work)** | **Save Claude** | Designing multi-service architecture from scratch, untangling stubborn multi-file bugs, deep refactoring where context consistency matters, and high-stakes code reviews |

## How to pick your zero-rupee stack (pick 2, not 10)

Installing every trending editor wastes more time than it saves. Pick **one primary coding environment** and **one fast helper**:

- **[Google Antigravity](https://antigravity.google):** Strong everyday default for students and solo builders who want an agent-first IDE with Tab completions, terminal control, and weekly free quota on a personal account. Great for building projects end-to-end before touching any paid plan.
- **[Grok](https://grok.com):** Useful secondary tab on web and mobile for quick logic checks, explaining unfamiliar errors in plain English, and fast code drafts when you want an instant answer outside your IDE.
- **[Cline](https://cline.bot) + [OpenRouter](https://openrouter.ai):** Best open-source VS Code setup if you want full control. Cline itself is free and open-source; connecting it to OpenRouter's free model pool lets you run multi-file edits and terminal commands without a recurring bill.
- **[GitHub Copilot Free](https://github.com/features/copilot) & [GitHub Student Developer Pack](https://education.github.com/pack):** If you already live inside VS Code or JetBrains, Copilot Free handles quick inline autocomplete smoothly. If you have a valid college ID or email, check the Student Developer Pack to unlock verified student benefits.
- **[OpenCode](https://opencode.ai) / [Aider](https://aider.chat) + [Ollama](https://ollama.com):** Ideal if you prefer working inside the terminal with Git diffs or want local models running offline on your laptop (just make sure your hardware has enough RAM/VRAM for smooth responses).

## Why clarity beats any paid AI subscription

Here is the real truth behind AI coding: **clarity unte ye AI agent thonaina best output theeskovachu.**

Most students blame the model when they get messy code, but their prompt was just one vague line like *"build my project"*. Give any decent free model a sharp, structured brief and the output quality jumps immediately:

\`\`\`text
Goal: [One clear sentence describing the exact feature or bug fix]
Stack & Files: [Framework, language, and exact files to touch]
Constraints: [What NOT to change, edge cases, style rules, or performance limits]
Verification: [How to test that it worked — command, input, or expected UI state]
\`\`\`

> **Tip:** A clear four-line brief on a free model consistently beats a vague one-line prompt on the most expensive plan. Write down what "done" looks like before you hit Enter.

## Mistakes that drain both your budget and your skills

- **Buying subscriptions out of FOMO:** Marketing demos show the best one-minute clip, not your day-to-day debugging. Test free tiers on real tasks first before spending money.
- **Switching tools every week:** Chasing the newest AI launch leaves you with zero finished GitHub projects. Pick two tools, stick with them, and actually ship.
- **Pasting code you cannot explain:** In technical interviews and project demos, you are judged on what you understand — not which AI wrote the file. Read the diff and trace the logic every single time.

## All free AI coding links (bookmark this)

| Category | Tool | Official Link |
| :--- | :--- | :--- |
| **Agent-First IDE & CLI** | Google Antigravity | [antigravity.google](https://antigravity.google) |
| **Web & Mobile AI Coding** | Grok | [grok.com](https://grok.com) |
| **IDE Autocomplete & Chat** | GitHub Copilot Free | [github.com/features/copilot](https://github.com/features/copilot) |
| **Student Perks** | GitHub Student Developer Pack | [education.github.com/pack](https://education.github.com/pack) |
| **Open-Source Agent** | Cline | [cline.bot](https://cline.bot) |
| **Unified Model Router** | OpenRouter | [openrouter.ai](https://openrouter.ai) |
| **Web Playground** | Google AI Studio | [aistudio.google.com](https://aistudio.google.com) |
| **Terminal CLI** | Gemini CLI | [github.com/google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli) |
| **AI-First Editors** | Cursor | [cursor.com](https://www.cursor.com) |
| **AI-First Editors** | Windsurf | [windsurf.com](https://www.windsurf.com) |
| **Open-Source CLI** | OpenCode | [opencode.ai](https://opencode.ai) |
| **Git-Integrated CLI** | Aider | [aider.chat](https://aider.chat) |
| **Local Open Models** | Ollama | [ollama.com](https://ollama.com) |

> **Next:** Once your free coding setup is ready, explore more [Free Student Tools](/resources/free/students) using your college ID, start [30 Days of Python](/courses/7) or [30 Days of SQL in Tenglish](/courses/4), learn clean repo workflows in [15 Days of Git & GitHub](/courses/6), or follow [The 90-Day Placement Survival Plan](/blog/90-day-placement-survival-plan).`,
  },
  {
    slug: "90-day-placement-survival-plan",
    title: "The 90-Day Placement Survival Plan: From Zero to Interview-Ready by March",
    excerpt:
      "Wasted 4 years and placements are 3 months away? Stop panicking and follow this realistic 90-day plan — complete with free coding, SQL, Git, project, resume, and job-prep resources.",
    publishedAt: "2026-12-08",
    readTime: "8 min read",
    category: "Career & Placements",
    tags: ["Placements", "90-Day Plan", "SQL", "Projects", "Resume", "Freshers"],
    author: {
      name: "Engineerudu Editorial",
      role: "Career & Roadmaps",
    },
    content: `If you feel like you wasted most of your college years and placements are barely three months away, you are not alone. Every week, students message us with the exact same panic: *"Anna, March lo placements unnai, inka 90 days ae undi, ekkada nunchi start cheyyali?"*

First, let's be honest with each other. If you spend the next two weeks regretting the last four years, you will lose the 90 days you actually have left. You cannot fix four years of missed topics in three months, and you do not need to. You only need enough **real skill, working project proof, and interview practice** to handle fresher hiring rounds cleanly.

Cut the noise, drop the 10-tab tutorial playlists, and split your next 90 days into three focused blocks. Every free learning resource you need is linked right inside each phase — and summarized in one bookmarkable table near the end.

## The 90-day overview

| Phase | Timeline | Core Focus | Daily Goal | Proof at End of Month |
| :--- | :--- | :--- | :--- | :--- |
| **Month 1** | Days 1–30 | **1 Coding Language + SQL** | Core syntax, logic drills, and daily SQL queries | Solve basic array/string problems + write clean \`JOIN\` & \`GROUP BY\` queries without googling |
| **Month 2** | Days 31–60 | **2 Real-Time Projects** | Build, test, document, and push code to GitHub | 2 live/working projects with clean READMEs and demo clips on your resume |
| **Month 3** | Days 61–90 | **Interview Prep + Applications** | Online test practice, mock explanations, and daily applications | Clean 1-page resume + steady pipeline of company & startup applications |

## Month 1: One coding language + SQL (Days 1–30)

The biggest mistake panicked final-year students make is trying to learn Python, Java, React, Cloud, and AI at the same time. After 30 days, they know none of them. Pick **one** general-purpose language (**Python** if you want speed and versatility, or **Java** if your college drives focus heavily on OOP and enterprise roles) and pair it with **SQL**.

Almost every fresher technical round — whether software, data, QA, or backend — tests basic problem-solving and database queries.

### Weeks 1–2 (Days 1–14): Language fundamentals + basic SQL
- **Coding language:** Variables, loops, functions, lists/arrays, dictionaries/hash maps, and string manipulation. Solve 2–3 small problems every day instead of watching 4-hour crash courses. For Python, follow our free [30 Days of Python in Tenglish](/courses/7) with the [50-minute daily plan](/blog/python-50-minute-daily-plan).
- **SQL basics:** Start with \`SELECT\`, \`WHERE\`, \`ORDER BY\`, \`LIMIT\`, and aggregate functions (\`COUNT\`, \`SUM\`, \`AVG\`). Follow our free [30 Days of SQL in Tenglish](/courses/4) guide and run every query directly in the browser playground.

### Weeks 3–4 (Days 15–30): Problem solving + real SQL queries
- **Coding language:** Practice common fresher patterns — frequency counting, two pointers, basic recursion, sorting/searching, and clean OOP basics (classes, objects, inheritance).
- **SQL depth:** Master \`GROUP BY\`, \`HAVING\`, \`INNER/LEFT JOIN\`, subqueries, \`CASE WHEN\`, and introductory window functions (\`ROW_NUMBER\`, \`RANK\`). Use [Advanced SQL — 20 Days](/courses/5) when you are ready to level up past basic \`SELECT\` queries.

### Free Month 1 resources
- **Python:** [30 Days of Python in Tenglish](/courses/7), [CS50P — Harvard Python Course](https://cs50.harvard.edu/python/), [LearnPython.org](https://www.learnpython.org/), and the [Official Python Tutorial](https://docs.python.org/3/tutorial/)
- **Java:** [University of Helsinki Java MOOC](https://java-programming.mooc.fi/) and the [Dev.java Official Learn Track](https://dev.java/learn/)
- **Coding practice:** [NeetCode Practice Roadmap](https://neetcode.io/practice), [LeetCode Problemset](https://leetcode.com/problemset/), and [HackerRank Python](https://www.hackerrank.com/domains/python)
- **SQL:** [30 Days of SQL in Tenglish](/courses/4), [Advanced SQL — 20 Days](/courses/5), [SQLBolt](https://sqlbolt.com/), [LeetCode SQL 50](https://leetcode.com/studyplan/top-sql-50/), and [DB Fiddle](https://www.db-fiddle.com/)

> **Warning:** Watching video playlists feels productive, but it is not practice. Follow the 30/70 rule: spend 30% of your study time reading or watching, and 70% writing code and queries with your own hands.

## Month 2: Build 2 solid real-time projects (Days 31–60)

Once you can write basic logic and query a database, stop collecting tutorials and start building. Interviewers do not expect enterprise architecture from a fresher, but they **do** expect you to own what is written on your resume.

Two well-built, understood projects beat five copied clones every single time.

### Days 31–45: Project 1 — Database-backed CRUD or API application
Build a practical app that creates, reads, updates, and deletes real records in a relational database. Good examples:
- **Placement Application Tracker:** Track companies, roles, status, follow-up dates, and interview notes with filtering and summary stats.
- **Expense or Inventory Manager:** User authentication, category totals via SQL \`GROUP BY\`, and clean validation.

### Days 46–60: Project 2 — Analytics, automation, or hardware + web build
Make your second project show a different angle of your thinking:
- **CSE / IT / Data track:** An analytics dashboard or a clean Python automation/utility tool (e.g., resume keyword checker, log analyzer, or mini REST service with unit tests).
- **ECE / Hardware track:** A microcontroller + web/database IoT build (such as a sensor node sending real readings to an API and SQL table) so you bridge hardware and software cleanly.

Push both projects to GitHub with clear commit history, setup steps, and screenshots. If you are new to version control, finish [15 Days of Git & GitHub](/courses/6) in the first few evenings of Month 2 so you do not upload raw zip files.

### Free Month 2 resources
- **Git & GitHub:** [15 Days of Git & GitHub](/courses/6), [Learn Git Branching](https://learngitbranching.js.org/), and [GitHub Skills](https://skills.github.com/)
- **Backend, web & hardware docs:** [FastAPI Tutorial](https://fastapi.tiangolo.com/tutorial/) for Python APIs, [Spring Guides](https://spring.io/guides) for Java APIs, [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Learn) for HTML/CSS/JS, and [5 Raspberry Pi Pico GitHub Projects](/blog/5-raspberry-pi-pico-github-projects-for-your-resume) for ECE/hardware builds
- **Free hosting & student perks:** [Supabase](https://supabase.com/) or [Neon](https://neon.tech/) for free-tier Postgres, [Render](https://render.com/) / [Vercel](https://vercel.com/) for free-tier app hosting, and the [GitHub Student Developer Pack](https://education.github.com/pack) *(verify current student eligibility and free-tier limits before deploying)*

\`\`\`text
Project Name — Tech Stack (e.g., Python, SQL, REST API)
- Built [what the project does] to solve [real problem], storing and querying records with normalized SQL tables.
- Implemented [specific feature or validation], tested edge cases, and documented setup + demo on GitHub.
\`\`\`

> **Tip:** Before calling any project "done", record a 30-second screen demo and write down answers to three questions: *Why did you pick this stack? What was the hardest bug you fixed? What would you improve next?*

## Month 3: Interview prep + daily applications (Days 61–90)

In the final month, shift from pure building to **getting shortlisted and clearing rounds**.

### Days 61–65: Fix your resume first
Most freshers fail before the interview even starts because of cluttered, copy-paste resumes:
- Switch to a **clean, single-column, 1-page format** (skip Canva graphics, photos, and fake skill progress bars).
- Put **Skills** matched to the role near the top — list only what you can defend in live questioning.
- Include working **GitHub links** and measurable details under each of your two projects.

### Days 66–90: Split your daily effort 50/50
- **First half (Prep):** Daily aptitude and online-test drills (many campus and off-campus drives filter here first), core CS fundamentals (DBMS normalization, OS basics, networking basics, OOP), and speaking your project explanations out loud.
- **Second half (Applications):** Apply consistently on company career portals, college placement cells, and low-crowd startup boards instead of only clicking "Easy Apply" on crowded job feeds.

### Free Month 3 resources
- **Resume:** [Jake's Resume Template on Overleaf](https://www.overleaf.com/latex/templates/jakes-resume/syzfjbzwjncs) and the [EngineeringResumes Wiki](https://old.reddit.com/r/EngineeringResumes/wiki/)
- **Aptitude & Core CS:** [IndiaBIX](https://www.indiabix.com/) for aptitude/reasoning drills, [GeeksforGeeks](https://www.geeksforgeeks.org/) for DBMS/OS/CN/OOP revision, [Use The Index, Luke](https://use-the-index-luke.com/) for SQL indexing, and [CS50x](https://cs50.harvard.edu/x/) for CS fundamentals
- **Job & internship portals:** [Wellfound](https://wellfound.com/) for startups, [Internshala](https://internshala.com/) for internships, [Unstop](https://unstop.com/) for hiring challenges and off-campus drives, and [Naukri](https://www.naukri.com/)

When reaching out politely for referrals or startup internships, keep it short and specific:

\`\`\`text
Hi [Name], I'm a final-year [Branch] student skilled in [Language + SQL] and I recently built [Project Name] (GitHub link). I noticed [Company] is hiring for [Role] — if my profile fits, could you point me in the right direction or consider referring me? Thanks!
\`\`\`

> **Important:** Let's be completely clear — no 90-day plan can *guarantee* a job offer or an HR reply. Hiring depends on market openings, eligibility criteria, and online test cutoffs. What 90 days of focused work *does* give you is real code on GitHub, confidence in SQL and coding basics, and the ability to walk into March interviews without blanking out.

## A realistic daily schedule (3–4 hours/day)

You do not need 12-hour marathons that burn you out in four days. Three to four distraction-free hours every day for 90 days equals roughly **300+ hours** of real work:

| Time Block | Duration | Focus |
| :--- | :--- | :--- |
| **Morning or Early Evening** | 90 mins | Core skill block (Coding problems in Month 1, Project coding in Month 2, Mock/Aptitude in Month 3) |
| **Mid-Study Block** | 60 mins | SQL practice, Git/GitHub workflow, or CS core revision (DBMS/OOP/OS) |
| **Final Block** | 45–60 mins | Documentation, README cleanup, resume tweaks, and targeted job applications |

## Mistakes that ruin your last 90 days

- **Chasing free certificate PDFs:** Companies test your skills in online rounds and interviews; nobody hires based on a folder of completion certificates.
- **Switching tech stacks every two weeks:** Jumping from Python to Web3 to AI leaves you with zero finished projects by March.
- **Waiting until you feel "100% ready" to apply:** Start applying by Day 65 even while you keep improving. Early rejections show you exactly what rounds test.
- **Buying or copying a final-year project:** If an interviewer asks you to change one query or explain one function and you freeze, the interview ends right there.

## All free learning resources (bookmark this)

| Category | Resource | Best Used For |
| :--- | :--- | :--- |
| **Python** | [30 Days of Python in Tenglish](/courses/7) | Learning Python from zero with daily practice and 3 projects |
| **Python** | [CS50P — Harvard Python Course](https://cs50.harvard.edu/python/) | Structured Python basics and hands-on problem sets |
| **Python** | [LearnPython.org](https://www.learnpython.org/) | Interactive browser lessons for quick syntax practice |
| **Python** | [Official Python Tutorial](https://docs.python.org/3/tutorial/) | Clean reference for standard library and core concepts |
| **Java** | [University of Helsinki Java MOOC](https://java-programming.mooc.fi/) | Deep, exercise-driven Java + OOP foundation |
| **Java** | [Dev.java Official Learn Track](https://dev.java/learn/) | Official Java language fundamentals |
| **Coding Practice** | [NeetCode Practice Roadmap](https://neetcode.io/practice) | Pattern-by-pattern DSA and coding prep |
| **Coding Practice** | [LeetCode Problemset](https://leetcode.com/problemset/) | Daily easy/medium array, string, and hash map problems |
| **Coding Practice** | [HackerRank Python](https://www.hackerrank.com/domains/python) | Quick beginner drills and online-test familiarity |
| **SQL** | [30 Days of SQL in Tenglish](/courses/4) | Learning SQL from scratch with a live browser playground |
| **SQL** | [Advanced SQL — 20 Days](/courses/5) | \`JOIN\` patterns, CTEs, window functions, and interview queries |
| **SQL** | [SQLBolt](https://sqlbolt.com/) | Fast interactive SQL lessons |
| **SQL** | [LeetCode SQL 50](https://leetcode.com/studyplan/top-sql-50/) | Real SQL interview question drills |
| **SQL** | [DB Fiddle](https://www.db-fiddle.com/) | Testing schemas and queries in the browser |
| **Git & GitHub** | [15 Days of Git & GitHub](/courses/6) | Commits, branches, pull requests, and clean repos in Tenglish |
| **Git & GitHub** | [Learn Git Branching](https://learngitbranching.js.org/) | Visual interactive Git branching practice |
| **Git & GitHub** | [GitHub Skills](https://skills.github.com/) | Short hands-on GitHub workflows |
| **Projects & Docs** | [FastAPI Tutorial](https://fastapi.tiangolo.com/tutorial/) | Building clean Python REST APIs fast |
| **Projects & Docs** | [Spring Guides](https://spring.io/guides) | Building Java REST services step by step |
| **Projects & Docs** | [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Learn) | HTML, CSS, and JavaScript fundamentals |
| **Projects & Docs** | [5 Raspberry Pi Pico GitHub Projects](/blog/5-raspberry-pi-pico-github-projects-for-your-resume) | Hardware, IoT, and security project ideas for ECE/embedded |
| **Hosting & Student Perks** | [Supabase](https://supabase.com/) / [Neon](https://neon.tech/) | Free-tier cloud Postgres databases for live projects |
| **Hosting & Student Perks** | [Render](https://render.com/) / [Vercel](https://vercel.com/) | Free-tier web and API hosting for resume demos |
| **Hosting & Student Perks** | [GitHub Student Developer Pack](https://education.github.com/pack) | Free student developer tools and cloud offers — verify current terms |
| **Resume** | [Jake's Resume Template on Overleaf](https://www.overleaf.com/latex/templates/jakes-resume/syzfjbzwjncs) | Clean, single-column 1-page ATS-friendly resume template |
| **Resume** | [EngineeringResumes Wiki](https://old.reddit.com/r/EngineeringResumes/wiki/) | Bullet formatting and fresher resume rules |
| **Aptitude & Core CS** | [IndiaBIX](https://www.indiabix.com/) | Aptitude, logical reasoning, and verbal round practice |
| **Aptitude & Core CS** | [GeeksforGeeks](https://www.geeksforgeeks.org/) | Quick DBMS, OS, Computer Networks, and OOP revision |
| **Aptitude & Core CS** | [Use The Index, Luke](https://use-the-index-luke.com/) | Understanding SQL indexes for backend/data interviews |
| **Aptitude & Core CS** | [CS50x](https://cs50.harvard.edu/x/) | Solid computer science fundamentals |
| **Jobs & Internships** | [Wellfound](https://wellfound.com/) | Startup internships and fresher engineering roles |
| **Jobs & Internships** | [Internshala](https://internshala.com/) | Entry-level internships across India |
| **Jobs & Internships** | [Unstop](https://unstop.com/) | Hiring challenges, hackathons, and off-campus drives |
| **Jobs & Internships** | [Naukri](https://www.naukri.com/) | Fresher job listings across Indian companies |

## 90-day survival checklist

1. Pick **one** language (Python or Java) and commit to it for all 90 days.
2. Finish core SQL queries and practice joins and aggregations without notes.
3. Build **two** real projects you understand end-to-end and push them cleanly to GitHub.
4. Format a clean, single-column 1-page resume with working links.
5. Practice explaining both projects out loud in under two minutes each.
6. Apply daily across company portals and startup boards while keeping up online-test practice.

> **Next:** Start Day 1 right now — open [30 Days of SQL in Tenglish](/courses/4) for your database track and [15 Days of Git & GitHub](/courses/6) so every line you build over the next 90 days stays clean on GitHub.`,
  },
  {
    slug: "5-raspberry-pi-pico-github-projects-for-your-resume",
    title: "5 Raspberry Pi Pico & RP2040 GitHub Projects That Stand Out on a Resume",
    excerpt:
      "Skip the usual blinking-LED college projects. Here are 5 open-source Raspberry Pi Pico repos covering security keys, BadUSB detection, embedded Rust, robotics controllers, and IoT alarms.",
    publishedAt: "2026-12-01",
    readTime: "5 min read",
    category: "Hardware & Embedded",
    tags: ["Raspberry Pi Pico", "RP2040", "Cybersecurity", "Embedded Rust", "Robotics", "IoT"],
    author: {
      name: "Engineerudu Editorial",
      role: "Open Source & Systems",
    },
    projects: picoProjects,
    content: `Most student hardware resumes look the same. Almost everyone has an ultrasonic distance sensor, a basic temperature monitor, or an LED controlled over Bluetooth. Those are fine for learning, but interviewers see them every day.

A simple **Raspberry Pi Pico** (which uses the **RP2040** chip, or the newer **RP2350**) costs less than \$5, yet you can run serious firmware on it. You can build your own hardware login key, catch malicious USB devices, or write fast C++ controller code for a rover.

Here are **5 open-source GitHub projects** for the Raspberry Pi Pico that actually make someone stop and ask questions during an interview.

## Quick look at all 5 projects

| Project | Area | What you need | Why interviewers like it |
| :--- | :--- | :--- | :--- |
| **USBvalve** | Cybersecurity / Hardware Security | Pico (RP2040/RP2350), small OLED screen | Catches BadUSB / fake keyboard attacks live |
| **RS-Key** | Cybersecurity / Embedded Rust | Pico (RP2040/RP2350), \`no_std\` Rust | Memory-safe Rust + real security standards |
| **pico-fido** | Cybersecurity / Hardware Auth | Raspberry Pi Pico, FIDO2 / WebAuthn | Live passkey login demo on a \$5 board |
| **GP2040-CE** | Robotics & Control / Embedded C++ | Pico / RP2040, Embedded C++ | Fast button reading, debouncing, rover/UAV control |
| **Pico-Security-System** | IoT & Smart Monitoring | MFRC522 RFID, laser + LDR, flame sensor, LCD | Fast breadboard demo + easy Pico W Wi-Fi upgrade |

## 1. USBvalve: Spot fake USB drives and BadUSB attacks

**GitHub:** [cecio/USBvalve](https://github.com/cecio/USBvalve) · **Area:** Cybersecurity / Hardware Security

A classic hardware attack is the "BadUSB" trick: someone plugs in what looks like a normal pen drive, but it tells your computer it is a keyboard and types harmful commands in less than a second. **USBvalve** puts a Raspberry Pi Pico (RP2040 or RP2350) with a small OLED screen between a USB device and your computer. It watches USB traffic live and warns you if a device acts like a hidden keyboard or BadUSB injector. It even supports a tiny **Pi Pico Watch** build.

### What it does and what you learn
- Reads USB device details before trusting what is plugged in.
- Watches USB Host HID activity to spot unusual keystroke bursts.
- Shows live status on a small OLED display.

### Why it stands out on a resume
This shows practical hardware security and real understanding of how USB works, instead of just blinking lights or reading basic sensors.

> **Tip:** For a demo, record a short video showing a normal mouse or flash drive vs. a simulated BadUSB script, and show the OLED screen catching the suspicious keystrokes.

## 2. RS-Key: Build a security key in embedded Rust

**GitHub:** [TheMaxMur/RS-Key](https://github.com/TheMaxMur/RS-Key) (found on [github.com/topics/raspberry-pi-pico](https://github.com/topics/raspberry-pi-pico)) · **Area:** Cybersecurity / Embedded Rust

**RS-Key** is firmware written in embedded Rust (\`no_std\`, meaning it runs straight on the chip with no operating system). It turns a Pico, RP2040, or RP2350 board into a full security token supporting **FIDO2/U2F**, **WebAuthn passkeys**, **PGP**, and **PIV/CCID smart-card** features.

### What it does and what you learn
- Writing \`no_std\` Rust for small microcontrollers where memory is tight.
- How modern login keys, passkeys, and smart-card standards work under the hood.
- Handling cryptographic keys and USB communication safely without crashes or memory bugs.

### Why it stands out on a resume
Combining real login security standards with memory-safe embedded Rust gives you a huge talking point for both security and systems engineering interviews.

> **Note:** Even if you only start by building the firmware and reading one module at a time, being able to explain why Rust helps avoid memory bugs in USB code goes a long way in interviews.

## 3. pico-fido: Make your own $5 passkey hardware key

**GitHub:** [polhenarejos/pico-fido](https://github.com/polhenarejos/pico-fido) (found on [github.com/topics/raspberry-pi-pico](https://github.com/topics/raspberry-pi-pico)) · **Area:** Cybersecurity / Hardware Auth

If you want a security key project you can get running fast, **pico-fido** is open-source **FIDO2/WebAuthn** firmware for the Raspberry Pi Pico. Flash it onto a Pico, plug it into your laptop, and websites treat it like a real hardware security key.

### What it does and what you learn
- How passkeys and hardware 2FA work when a website asks your key to prove who you are.
- How the browser talks to a USB security device and asks you to tap the button to confirm.

### Why it stands out on a resume
It is one of the easiest projects to **demo live in an interview**. You can pull a \$5 board out of your bag, plug it in, press the button, and sign into a real account or passkey test page right in front of the interviewer.

> **Tip:** Test it on a demo WebAuthn site (or build a tiny login page yourself) so you can show both the browser prompt and the Pico signing the request.

## 4. GP2040-CE: Fast C++ controller firmware for robots and rovers

**GitHub:** [OpenStickCommunity/GP2040-CE](https://github.com/OpenStickCommunity/GP2040-CE) · **Area:** Robotics & Control / Embedded C++

**GP2040-CE** is open-source controller and gamepad firmware for the RP2040 and Raspberry Pi Pico, written in Embedded C++. It is built for very low delay and even serves a **web-based settings page** straight from the board so you can remap buttons and pins from your browser.

### What it does and what you learn
- Fast, reliable button reading (polling) and clean switch debouncing so presses never double-fire.
- How USB HID controllers send input packets quickly without lag.
- How a small board can host a clean web config tool for users.

### Why it stands out on a resume
If you want to build a custom handheld controller for a **robot, rover, or drone (UAV)**, this is a great codebase to build on. It shows you care about low latency and real-time Embedded C++.

> **Tip:** Fork it and wire up joysticks or toggle switches to control a small rover or robot arm, then measure how fast inputs reach your receiver.

## 5. Pico-Security-System: A breadboard alarm you can upgrade to IoT

**GitHub:** [Makoebu/Pico-Security-System](https://github.com/Makoebu/Pico-Security-System) · **Area:** IoT & Smart Monitoring

**Pico-Security-System** combines several everyday sensors into one clean access and safety monitor on the Raspberry Pi Pico. It uses an **MFRC522 RFID card reader**, a **laser + photoresistor (LDR) tripwire**, a **flame sensor**, an **I2C LCD screen**, an **RGB LED**, and a **buzzer**.

### What it does and what you learn
- Connecting multiple sensors and displays at once using SPI (for RFID), I2C (for the LCD), and analog/digital pins.
- Managing simple states like Armed, Disarmed, Card Accepted, and Alarm Triggered.

### Why it stands out on a resume
You can wire it up quickly on a breadboard for a crisp demo video or college expo. Better yet, it is easy to turn into a full IoT project by moving it to a **Raspberry Pi Pico W** and sending Wi-Fi alerts or logs to your phone or a database.

> **Note:** Try adding Pico W Wi-Fi alerts (like a Telegram message, webhook, or database log) whenever the laser tripwire or flame sensor goes off. That single upgrade turns a breadboard circuit into a real IoT node.

## Which one should you pick?

Do not try to build all five at once. Pick the one that matches the jobs you want:

- **Want Cybersecurity or AppSec roles?** Start with **USBvalve** or **pico-fido**.
- **Want Embedded Rust or Systems roles?** Study and build **RS-Key**.
- **Want Robotics or Embedded C++ roles?** Build a custom controller using **GP2040-CE**.
- **Want IoT or a fast breadboard demo?** Start with **Pico-Security-System** and add Wi-Fi alerts on a Pico W.

## How to put it on your resume

Just flashing someone else's code is a good start, but do not stop there. Make it your own in three simple steps:

1. **Change or add one feature:** Add a custom alert screen on USBvalve, wire pico-fido with your own login page, adapt GP2040-CE for a rover, or add Pico W Wi-Fi alerts to Pico-Security-System.
2. **Test and note real numbers:** Measure response time, memory used, or how fast it reacts, and write those numbers down.
3. **Add a clean README and short demo video:** Put a clear wiring diagram, pin list, and a 20-second clip at the top of your GitHub repo.

Here is a simple example of how you can write it on your resume:

\`\`\`text
Hardware Security Project — Raspberry Pi Pico (RP2040)
- Built a USB activity monitor using open-source USBvalve firmware and an OLED display to spot simulated BadUSB keystroke attacks.
- Tested USB device detection live and documented the wiring, setup steps, and demo video on GitHub.
\`\`\`

Pick one project, grab a Pico, and build something you can actually plug in and show off in your next interview.`,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function formatBlogDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

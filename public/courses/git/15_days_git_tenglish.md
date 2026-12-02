# 15 Days of Git & GitHub

> **Namaskaram Students!**
> Ee 15 days lo manam **Git & GitHub** ni **zero nunchi industry-ready level** varaku simple Tenglish lo nerchukuntam.
> Prathi roju: **simple concept → real-life example → terminal commands (practice cheyandi!) → common mistakes → homework (answers tho)**.
> Roju ki 30–45 minutes ichi, mee computer lo oka test folder create chesi prathi command ni type chesi run cheyandi. **Chadivithe idea vasthundi, type chesthe confidence vasthundi!**


## Table of Contents

| Phase | Days | Topics |
|---|---|---|
| **Phase 1** | Days 1–4 | Git Foundations & Local Workflow (VCS, Init, Commit, Log, Diff, .gitignore) |
| **Phase 2** | Days 5–8 | Branching, Merging & Undoing Mistakes (Branches, Conflicts, Restore, Reset, Stash, Reflog) |
| **Phase 3** | Days 9–12 | GitHub, Collaboration & Open Source (SSH, Push/Pull, Pull Requests, Forks & PRs) |
| **Phase 4** | Days 13–15 | Real-World Workflows & Interview Prep (Rebase, Cherry-pick, Tags, Bisect, Capstone & Interviews) |

**Ee course ela vadali:**
- Laptop lo oka empty folder (`git-practice`) create chesi, prathi roju commands andulo run cheyandi
- Commands ni blind ga copy cheyakunda, mee own files & messages tho experiment cheyandi
- Edaina command artham kakapothe, `git status` run chesi em jaruguthundo chudandi — `git status` mee best friend!


# PHASE 1 — Git Foundations & Local Workflow


## Day 1 — Version Control & Git ante Emi?

15 Days of Git & GitHub lo welcome! Ivvala code kanna **enduku Git kavali?** ane foundation nerchukundam. Ee oka concept clear ga unte, migatha 14 days chala easy ga untayi.


### 1. Asalu Problem Emi? (`final_v2_FINAL.zip` gola!)

Mee college project gurinchi alochinchandi. Meeru oka website leda app code rasthunnaru:

```text
my-project/
├── project_v1.zip
├── project_v2.zip
├── project_final.zip
├── project_final_NEW.zip
├── project_final_v2_ pakka_final.zip
```

Ee folders lo mee friends kuda code add chesthe?
- **Ninna pani chesina code** ivvala break aithe, exact ga em line maarindo teliyadu.
- **Iddaru okate file** meeda work chesthe, okari changes inkokaru overwrite chestharu.
- **Laptop crash aithe** anni zip files pothayi.

Ee problem ni solve chesedi **Version Control System (VCS)**.


### 2. Version Control & Git ante Emi?

**Version Control** = mee project files lo jarige prathi change ni **time-wise save chese system**.

Simple ga cheppalante: **Video game lo Save Points** laaga!
- Boss fight ki mundu game save chestharu. Fight lo odipothe, malli aa save point nunchi start cheyochu.
- Code lo kuda anthe! Kotha feature try chese mundu oka **save point (commit)** pedatharu. Feature work kakapothe, 1 second lo mundu save point ki vellipovachu.

**Git** = prapancham lo most popular free & open-source **Distributed Version Control System** (2005 lo Linus Torvalds create chesaru — Linux creator!).

**"Distributed" ante emi?** Prathi developer laptop lo complete project history untundi. Internet lekapoyina Git offline lo full ga pani chesthundi!


### 3. Git vs GitHub — Chala Mandiki Unna Doubt!

Idi interviews lo kuda adugutharu. Rendu okati kaadu!

| Feature | Git | GitHub |
|---|---|---|
| **Emidi idi?** | Software / Tool (mee laptop lo untundi) | Website / Cloud service (internet lo untundi) |
| **Pani** | Code history & versions track cheyadam | Mee Git repos ni online store chesi team tho share cheyadam |
| **Internet kavala?** | Avasaram ledu (100% offline works) | Kavali (upload/download cheyadaniki) |
| **Analogy** | Mee phone camera (photos teesthundi) | Google Photos / Instagram (store & share chesthundi) |
| **Alternatives** | Mercurial, SVN | GitLab, Bitbucket |

> **Note:** GitHub kakunda GitLab, Bitbucket kuda unnay. Anni **Git** ne vadathayi. Git nerchukunte anni easy.


### 4. Git Install & First-Time Setup

Mee laptop lo Git undo ledo check cheyandi:

```bash
git --version
```

Version number (`git version 2.4x.x`) kanipisthe install ayyindi. Lekapothe:
- **Windows:** [git-scm.com](https://git-scm.com) nunchi download chesi install cheyandi (Git Bash kuda vasthundi).
- **Mac:** `brew install git` leda `xcode-select --install`.
- **Ubuntu/Linux:** `sudo apt update && sudo apt install git`.

Install ayyaka, **oka sari matrame** mee peru & email Git ki cheppali (prathi commit meeda ee peru paduthundi):

```bash
git config --global user.name "Mee Peru"
git config --global user.email "meeemail@example.com"
git config --global init.defaultBranch main
```

Setup sarigga ayyindo ledo check cheyandi:

```bash
git config --list
```

> **Tip:** GitHub account create chesetappudu eh email vadatharo, ikkada `user.email` lo kuda **ade email** ivvandi. Appudu mee commits mee GitHub profile ki link avuthayi (green squares kanipisthayi!).


### 5. Common Beginner Doubts

- **"GitHub lo code pettali ante daily internet undala?"** — Ledu. Code offline lo Git tho save chesukovachu. Internet vachinappudu GitHub ki push cheyochu.
- **"Git only coding kosama?"** — Coding ki ekkuva vadatharu, kani notes, markdown books, config files — eh text file ayina track cheyochu.


### Day 1 Homework

1. Mee laptop lo `git --version` run chesi output chudandi.
2. `git config --global user.name` & `user.email` set chesi `git config --list` tho verify cheyandi.
3. Mee own words lo Git vs GitHub difference ni oka friend ki explain cheyadaniki 2 sentences rayandi.

**Homework 3 — Sample Answer:**
- **Git** ante mana laptop lo code changes ni save chese tool (offline lo pani chesthundi).
- **GitHub** ante aa Git projects ni online store chesi, friends leda companies tho share chese website.


### Summary

| Concept | Simple Meaning |
|---|---|
| Version Control | Project history & save points track chese system |
| Git | Mee laptop lo run ayye distributed VCS tool |
| GitHub | Git projects ni host & share chese cloud platform |
| `git config` | Mee peru, email & default branch set chese command |

> **Next Day (Day 2):** Mana first Git repository create chesi, `git status`, `git add`, `git commit` tho first save point pedadam!


---


## Day 2 — Mana First Repo: git init, status, add, commit

Ninna Git setup chesam. Ivvala mana first **Git Repository** create chesi, Git asalu internal ga ela pani chesthundo chuddam. Ee roju **3 Areas** concept artham aithe, Git lo 70% clear ayinatte!


### 1. Git Repository (`.git` folder) ante Emi?

Oka normal folder lo code untundi. Daanini Git track cheyali ante, aa folder lo `git init` run cheyali.

```bash
mkdir my-first-repo
cd my-first-repo
git init
```

`git init` run cheyagane, aa folder lopala oka hidden **`.git`** folder create avuthundi.
- Mee project entire history, commits, branches anni **ee `.git` folder lone** untayi.
- `.git` delete chesthe, mee normal files untayi kani Git history motham pothundi. So `.git` ni manual ga touch cheyakandi!


### 2. Git 3 Areas — Most Important Concept!

Git lo files 3 stages lo travel chesthayi. Idi oka **Amazon parcel packing** laaga uhinchukondi:

```text
+--------------------+     git add      +--------------------+    git commit    +--------------------+
| Working Directory  | ---------------> |   Staging Area     | ---------------> |   Git Repository   |
| (Mee folder files) |                  |  (Packing table)   |                  |  (Saved History)   |
+--------------------+                  +--------------------+                  +--------------------+
```

1. **Working Directory:** Mee normal project folder. Ikkada meeru files edit chestharu.
2. **Staging Area (Index):** Oka **packing box / ready list**. "Next save point (commit) lo eh files vellalo" ikkada select chestham.
3. **Repository (`.git`):** Final ga box seal chesi locker lo pettadam = **Commit**. Okasari commit chesthe, aa snapshot history lo permanent ga save avuthundi.

**Enduku ee madhyalo Staging Area?**
Suppose meeru okate sari 5 files edit chesaru — 3 files login feature ki, 2 files footer bug fix ki. Staging area valla mundu 3 login files add chesi oka commit, tarvatha 2 footer files add chesi inko commit cheyochu! Clean history untundi.


### 3. First Commit Workflow Step-by-Step

Oka file create cheddam:

```bash
echo "# My Portfolio" > README.md
git status
```

`git status` chupisthundi: `README.md` **Untracked files** (red color) lo undi — ante Git ki ee kotha file gurinchi telusu, kani inka track cheyatam start cheyaledu.

Ippudu **Stage** cheddam (`git add`):

```bash
git add README.md
git status
```

Ippudu `README.md` green color lo **Changes to be committed** kindha kanipisthundi. (Anni files okesari add cheyali ante `git add .` vadatharu.)

Ippudu **Commit** cheddam (save point):

```bash
git commit -m "Add README file"
```

Output chudandi: `[main (root-commit) a1b2c3d] Add README file` — Congrats! Mee first Git commit ready!


### 4. Good vs Bad Commit Messages

Commit message chusi "ee commit lo em maarindo" teliyali.

| Bad Message | Good Message |
|---|---|
| `git commit -m "fix"` | `git commit -m "Fix login button alignment on mobile"` |
| `git commit -m "changes"` | `git commit -m "Add student marks validation"` |
| `git commit -m "asdf"` | `git commit -m "Update README with setup steps"` |

> **Tip:** Commit message present tense / imperative lo rayandi — *"Add..."*, *"Fix..."*, *"Update..."* laaga.


### 5. Common Beginner Mistake: `-m` marchipoyi Vim open aithe!

Chala mandi `git commit` ani `-m` lekunda press chestharu. Appudu terminal lo **Vim editor** open ayyi cursor stuck ayinattu anipisthundi!

**Bayapadakandi — bayataki ravadaniki:**
1. Keyboard lo `Esc` press cheyandi.
2. `:q!` ani type chesi `Enter` kottandi (cancel & exit).
3. Message save chesi commit cheyali ante `:wq` ani type chesi `Enter` kottandi.


### Day 2 Homework

1. `git-practice` ane kotha folder create chesi `git init` run cheyandi.
2. `index.html` create chesi `git status` chudandi.
3. `git add index.html` chesi malli `git status` chudandi — em difference kanipinchindi?
4. `git commit -m "Add initial homepage"` tho commit cheyandi.
5. `style.css` & `app.js` rendu files create chesi, `style.css` ni matrame stage chesi commit cheyandi (app.js working directory lone undali!).

**Homework 5 — Sample Commands:**

```bash
touch style.css app.js
git add style.css
git commit -m "Add basic stylesheet"
git status
```

`git status` chusthe `app.js` inka Untracked lo untundi — ide staging area power!


### Summary

| Command | Pani |
|---|---|
| `git init` | Folder ni Git repository ga convert chesthundi |
| `git status` | Working directory & staging area current state chupisthundi |
| `git add <file>` / `git add .` | Changes ni Staging Area lo peduthundi |
| `git commit -m "message"` | Staged changes ni permanent save point ga store chesthundi |

> **Next Day (Day 3):** Mana commits history ni ela chudali (`git log`) & exact ga em lines maarayo (`git diff`) ela check cheyali nerchukuntam!


---


## Day 3 — History & Changes Chudadam: git log & git diff

Ninna manam commits create chesam. Kani 20 commits tarvatha, "Ninna nenu em change chesanu?", "Ee bug eh commit lo vachindi?" ani teliyali ante `git log` & `git diff` vadathamu.


### 1. Commit Hash & `HEAD` ante Emi?

Prathi commit ki Git oka unique ID isthundi — daanini **SHA-1 hash** antaru (40 characters untundi, e.g., `a1b2c3d4e5f6...`). Manam shortcuts ga first **7 characters** (`a1b2c3d`) use cheyochu.

**`HEAD`** = Mee current position pointer. "Ippudu meeru eh branch lo, eh commit daggara unnaro" `HEAD` chupisthundi.

```text
Commit 1 (a1b2c3d) <--- Commit 2 (f4e5d6c) <--- Commit 3 (9a8b7c6) <--- HEAD (main)
```


### 2. History Chudadam: `git log`

Mee project lo ippati varaku unna anni commits list chudadaniki:

```bash
git log
```

Idi koncham peddaga kanipisthundi (author, date, full hash, message). Short & clean ga chudali ante:

```bash
git log --oneline
```

Output ila untundi:

```text
9a8b7c6 (HEAD -> main) Add footer links
f4e5d6c Add navbar styles
a1b2c3d Add initial homepage
```

**Inka useful `git log` flags:**

```bash
git log -n 3                  # Last 3 commits matrame chupinchu
git log --oneline --graph     # Visual branch lines tho chupinchu
git show 9a8b7c6              # Oka specific commit lo em maarindo full ga chupinchu
```

> **Tip:** `git log` screen lo scroll cheyadaniki Arrow keys vadandi. Bayataki ravadaniki **`q`** press cheyandi!


### 3. Exact Line Changes Chudadam: `git diff`

Commit cheyaka mundu "nenu em lines change chesanu?" ani check cheyadam chala manchi habit. Daaniki **`git diff`** vadatharu.

Suppose `index.html` lo oka line add chesi, oka line delete chesaru.

```bash
# Working Directory vs Staging Area (inka git add cheyani changes)
git diff
```

Output lo:
- **`-` (Red line):** Old line (delete chesindi / maarindi)
- **`+` (Green line):** New line (kothaga add chesindi)

Mari okasari `git add index.html` chesaka `git diff` run chesthe? **Em kanipinchadu!** Endukante changes Staging Area ki vellipoyayi. Staging Area lo unna changes chudali ante:

```bash
git diff --staged
```

**Rendu commits madhya difference kuda chudochu:**

```bash
git diff a1b2c3d f4e5d6c
```

| Command | Em compare chesthundi? |
|---|---|
| `git diff` | Working Directory vs Staging Area (unstaged changes) |
| `git diff --staged` | Staging Area vs Last Commit (commit ki ready ga unna changes) |
| `git diff <hash1> <hash2>` | Two commits madhya exact difference |


### 4. Common Beginner Mistakes

- `git add .` chesaka `git diff` empty ga vasthe "naa changes poyaya!" ani kangaru padakandi — avi staging lo unnay, `git diff --staged` tho chudandi.
- `git log` lo stuck ayinattu anipisthe **`q`** press cheyandi (scroll pager close avuthundi).


### Day 3 Homework

1. Mee `git-practice` repo lo `index.html` edit chesi `git diff` run cheyandi (red & green lines chudandi).
2. `git add index.html` chesi `git diff` & `git diff --staged` rendu run chesi difference observe cheyandi.
3. Commit chesi, `git log --oneline` run cheyandi.
4. Last commit hash copy chesi `git show <hash>` run chesi em output vasthundo chudandi.

**Homework 2 — Expected Behaviour:**
- `git add` tarvatha `git diff` blank untundi.
- `git diff --staged` mee staged changes ni red/green lo chupisthundi.


### Summary

| Concept / Command | Pani |
|---|---|
| Commit Hash | Prathi commit ki unique ID (e.g., `9a8b7c6`) |
| `HEAD` | Mee current commit/branch position |
| `git log --oneline` | Short ga commit history chupisthundi |
| `git show <hash>` | Oka commit details & changes chupisthundi |
| `git diff` | Unstaged changes chupisthundi |
| `git diff --staged` | Staged changes chupisthundi |

> **Next Day (Day 4):** Repo ni clean ga unchukovadaniki `.gitignore` ela rayali & secret passwords Git lo leak kakunda ela aapali nerchukuntam!


---


## Day 4 — .gitignore, File Operations & Clean Repos

Real projects lo mee folder lo anni files GitHub ki upload cheyakudadu. Konni files chala peddaga untayi, konni files lo **passwords & API keys** untayi! Ivvala repo ni clean & safe ga ela unchalo nerchukundam.


### 1. Eh Files Git lo Commit Cheyakudadu?

1. **Secrets & Passwords:** `.env` files, API keys, database passwords (GitHub lo public ga pedithe hackers minutes lo dorikestharu!).
2. **Downloaded Packages:** `node_modules/`, Python `venv/`, `__pycache__/` — ivi thousands of files untayi. `package.json` / `requirements.txt` unte evaraina install chesukovachu.
3. **Build / Temp Files:** `dist/`, `.next/`, `*.log`, `.DS_Store` (Mac), `Thumbs.db` (Windows).


### 2. `.gitignore` File Ela Pani Chesthundi?

Project root folder lo **`.gitignore`** ane file create chesi, andulo Git ignore cheyalsina file/folder names rasthe chalu. Git vaatini completely ignore chesthundi!

```text
# Dependencies
node_modules/
venv/

# Environment variables (NEVER commit secrets!)
.env
.env.local

# Logs and OS junk
*.log
.DS_Store

# Build output
dist/
.next/
```

**Pattern Rules:**
- `*.log` → `.log` tho end ayye anni files ignore (e.g., `error.log`, `app.log`)
- `node_modules/` → motham folder & dani lopala anni files ignore
- `!important.log` → `!` pedithe aa okka file matram exception (ignore avvadu)

Tarvatha `.gitignore` file ni commit cheyandi:

```bash
git add .gitignore
git commit -m "Add .gitignore for env and build files"
```

> **Tip:** Node, Python, Java laanti project start chesetappudu [gitignore.io](https://www.toptal.com/developers/gitignore) lo ready-made `.gitignore` templates dorukuthayi.


### 3. Already Track Chesina File ni Ignore Cheyadam Ela?

Chala common mistake: Meeru mundu `.env` file ni accidentally `git add` & `git commit` chesaru. Tarvatha `.gitignore` lo `.env` add chesaru. **Kani Git inka `.env` ni track chesthune untundi!** Endukante `.gitignore` only untracked files meeda work chesthundi.

**Fix:** File ni mee laptop lo delete cheyakunda, Git tracking nunchi matrame teeyadaniki `--cached` vadandi:

```bash
git rm --cached .env
git commit -m "Stop tracking .env file"
```

Ippudu `.env` mee laptop lo safe ga untundi, kani Git history tracking nunchi bayataki vachesindi.


### 4. Git tho Files Delete & Rename Cheyadam

```bash
# File ni folder nunchi & Git nunchi delete cheyadaniki:
git rm old_notes.txt

# File rename cheyadaniki:
git mv old_name.txt new_name.txt
```

> **Note:** Normal ga file delete/rename chesina Git `git status` lo detect chesthundi. Kani `git rm` & `git mv` direct ga stage kuda chesesthayi.


### Day 4 Homework

1. Mee `git-practice` folder lo `.env` & `debug.log` files create cheyandi (`API_KEY=12345` lanti dummy text pettandi).
2. `.gitignore` file create chesi, andulo `.env` & `*.log` rayandi.
3. `git status` run chesi `.env` & `debug.log` kanipisthunnayo ledo check cheyandi (kanipinchakudadu!).
4. `.gitignore` ni stage chesi commit cheyandi.

**Homework — Expected `git status`:**
`Untracked files` lo only `.gitignore` kanipisthundi; `.env` & `debug.log` kanipinchavu.


### Summary

| Concept / Command | Pani |
|---|---|
| `.gitignore` | Git track cheyakoodani files list |
| `*.log` | Wildcard — aa extension unna anni files ignore |
| `git rm --cached <file>` | Laptop lo file unchi, Git tracking nunchi teeseyadam |
| `git mv <a> <b>` | File rename chesi stage cheyadam |

> **Next Day (Day 5 — Phase 2 Start!):** Git lo most powerful feature **Branching** — main code ni disturb cheyakunda parallel worlds lo work cheyadam nerchukuntam!


---


# PHASE 2 — Branching, Merging & Undoing Mistakes


## Day 5 — Branching Basics: Parallel Worlds in Git

Phase 1 lo manam single line (`main`) lo commits chesam. Kani real companies lo okate app meeda 10 developers okesari work chestharu. Okaru payment feature, okaru dark mode, okaru bug fix. Andaru okate `main` lo rasthe code break avuthundi! Daaniki solution: **Branches**.


### 1. Branch ante Emi? (Multiverse / Rough Notebook Analogy)

**`main` branch** = mee working, clean, production-ready code (fair notebook laaga).
**Feature branch** = kotha feature try cheyadaniki teeskune oka separate parallel copy (rough notebook laaga).

```text
         C3 --- C4  (feature-login)
        /
C1 --- C2 --- C5    (main)
```

- `feature-login` lo meeru entha experiment chesina, errors vachina, `main` branch 100% safe & clean ga untundi.
- Feature complete & test ayyaka, daanini `main` loki kalupukovachu (**Merge** — Day 6 lo chuddam).


### 2. Branch Commands (`branch`, `switch`, `checkout`)

```bash
# Unna anni branches chudadaniki (* unna branch lo meeru unnaru)
git branch

# Kotha branch create chesi, ventane daaniki velladaniki (Modern command)
git switch -c feature-navbar

# Old style command (idi kuda chala chotla kanipisthundi — rendu same!)
git checkout -b feature-navbar
```

Branch maaradaniki:

```bash
git switch main              # main branch ki vellu
git switch feature-navbar    # feature-navbar branch ki vellu
```

> **Note:** Git 2.23+ nunchi `git switch` introduce chesaru (kevalam branches kosam, chala clear). Old tutorials lo `git checkout` kanipisthundi. Rendu telisi undali!


### 3. Branch Create Chesaka Em Jaruguthundi?

Let's trace! Meeru `feature-navbar` lo unnaru:

```bash
echo "<nav>Home | Courses</nav>" > navbar.html
git add navbar.html
git commit -m "Add navbar component"
```

Ippudu `main` ki back velli folder chudandi:

```bash
git switch main
ls
```

**Magic!** `navbar.html` ikkada kanipinchadu! Malli `git switch feature-navbar` ki velthe `navbar.html` tirigi vasthundi. Mee computer lone Git files ni seconds lo swap chesthundi!


### 4. Branch Naming & Delete Cheyadam

Industry lo clean branch names vadatharu:
- `feature/login-page` — kotha feature
- `fix/header-crash` — bug fix
- `docs/update-readme` — documentation

Pani ayipoyina branch delete cheyadaniki:

```bash
# Safe delete (already merge ayithe ne delete chesthundi)
git branch -d feature-navbar

# Force delete (merge cheyakunda padeseyali ante)
git branch -D experiment-test
```

> **Important:** Meeru eh branch lo unnaro aa branch ni delete cheyaleru. Mundu `git switch main` ki velli tarvatha delete cheyandi.


### Day 5 Homework

1. `main` branch lo `git branch` run cheyandi.
2. `feature-about` ane kotha branch create chesi switch avvandi (`git switch -c feature-about`).
3. `about.html` file create chesi add & commit cheyandi.
4. `git switch main` chesi `about.html` ledu ani verify cheyandi.
5. `git log --oneline --graph --all` run chesi branch tree chudandi.

**Homework 5 — Hint:** `--all` flag pedithe anni branches commits okate graph lo kanipisthayi.


### Summary

| Command | Pani |
|---|---|
| `git branch` | Local branches list chupisthundi |
| `git switch -c <name>` | Kotha branch create chesi switch avuthundi |
| `git switch <name>` | Existing branch ki maaruthundi |
| `git branch -d <name>` | Merged branch ni delete chesthundi |
| `git log --oneline --graph --all` | Anni branches tree view lo chupisthundi |

> **Next Day (Day 6):** Separate branch lo chesina work ni `main` loki ela kalapali (`git merge`) & **Merge Conflicts** vasthe bayapadakunda ela solve cheyali chuddam!


---


## Day 6 — Merging Branches & Solving Merge Conflicts

Ninna `feature-about` branch lo code rasam. Ippudu aa feature ready ayyindi — daanini `main` branch loki teesukoravali. Daanine **Merging** antaru.


### 1. Merge Ela Cheyali? (2 Steps Rule!)

Always remember: **Meeru eh branch loki changes teesukovalante, mundu aa branch lo undali.**

```bash
# Step 1: main loki vellandi
git switch main

# Step 2: feature-about ni main lo kalapandi
git merge feature-about
```


### 2. Two Types of Merge

**Case A: Fast-Forward Merge**
Meeru `feature` branch lo work chesthunna time lo `main` lo eh kotha commits rakapothe, Git em extra merge commit cheyakunda simply `main` pointer ni munduku jaruputhundi.

```text
Before:  C1 --- C2 (main) --- C3 --- C4 (feature)
After:   C1 --- C2 --- C3 --- C4 (main, feature)
```

**Case B: 3-Way Merge (Merge Commit)**
Meeru `feature` lo work chesthunna time lo inkokaru `main` lo kuda commit chesaru. Appudu Git rendu branches ni kalipi oka kotha **Merge Commit** create chesthundi.

```text
         C3 --- C4 (feature)
        /          \
C1 --- C2 --- C5 --- M (main)
```


### 3. Merge Conflicts Enduku Vasthayi?

**Chala mandi beginners merge conflict chusi bayapadatharu. Bayapadakandi — conflict ante error kaadu, Git meeku aduguthunna question!**

Suppose `main` lo and `feature-title` lo **renditlo okate file lo okate line** ni different ga maaricharu:
- `main` lo Line 1: `<h1>Engineerudu Portal</h1>`
- `feature-title` lo Line 1: `<h1>Learn Coding in Telugu</h1>`

Ippudu `git merge feature-title` chesthe Git confuse avuthundi: *"Rendu branches okate line ni maarichayi. Eh version unchali nenu decide cheyalenu, meeru cheppandi!"*

File open chesthe ila kanipisthundi:

```text
<<<<<<< HEAD
<h1>Engineerudu Portal</h1>
=======
<h1>Learn Coding in Telugu</h1>
>>>>>>> feature-title
```

**Markers Artham:**
- `<<<<<<< HEAD` nunchi `=======` varaku → Mee current branch (`main`) code.
- `=======` nunchi `>>>>>>> feature-title` varaku → Incoming branch code.


### 4. Merge Conflict Solve Cheyadam (4 Simple Steps)

1. Conflict unna file ni editor (VS Code) lo open cheyandi.
2. Meeku kavalsina final code unchi, `<<<<<<<`, `=======`, `>>>>>>>` lines ni **delete cheyandi**. (Okati choose cheyochu, leda rendu combine cheyochu!)

```text
<h1>Engineerudu — Learn Coding in Telugu</h1>
```

3. File save chesi, stage & commit cheyandi:

```bash
git add index.html
git commit -m "Resolve title merge conflict"
```

**Anthe!** Conflict solved.

> **Tip:** Merge madhyalo confuse ayyi motham cancel cheyali ante `git merge --abort` run cheyandi — merge start kakamundu stage ki vellipotharu.


### Day 6 Homework

1. `main` lo `note.txt` file create chesi `Line 1: Main version` ani commit cheyandi.
2. `branch-a` create chesi `note.txt` line 1 ni `Line 1: Branch A version` ga maarchi commit cheyandi.
3. `main` ki velli `note.txt` line 1 ni `Line 1: Updated Main` ga maarchi commit cheyandi.
4. Ippudu `git merge branch-a` run chesi conflict create cheyandi!
5. Conflict markers chusi, manual ga clean chesi, `git add` & `git commit` tho solve cheyandi.

**Homework 5 — Sample Final File:**
`Line 1: Updated Main + Branch A` ani unchi `<<<<<<<`, `=======`, `>>>>>>>` teeseyandi.


### Summary

| Concept / Command | Pani |
|---|---|
| `git merge <branch>` | Vere branch changes ni current branch lo kalapadam |
| Fast-forward merge | `main` lo kotha commits lekapothe pointer direct ga move avvadam |
| Merge conflict | Rendu branches lo okate line maarithe Git help adagadam |
| `git merge --abort` | Conflict solve cheyakunda merge cancel cheyadam |

> **Next Day (Day 7):** Tappu commit chesara? Wrong file edit chesara? Git lo mistakes ni undo cheyadam (`restore`, `reset`, `revert`) nerchukuntam!


---


## Day 7 — Mistakes Undo Cheyadam: restore, reset & revert

Programming lo mistakes common. "Ayyo wrong file delete chesanu!", "Ayyo half-baked code commit chesesanu!" — Git lo prathi stage lo mistake ni undo cheyadaniki clear commands unnay.


### 1. Commit Cheyaka Mundu Undo (`git restore`)

**Case 1: File edit chesaru, kani last commit lo unna clean version malli kavali (inka `git add` cheyaledu):**

```bash
git restore index.html
```

> **Warning:** Idi mee unsaved local edits ni permanently delete chesi last commit version istundi. Careful!

**Case 2: Accidentally `git add secret.txt` chesaru (unstage cheyali):**

```bash
git restore --staged secret.txt
```

Idi file changes ni delete cheyadu — kevalam Staging Area nunchi bayataki teesthundi.


### 2. Last Commit Message / Files Fix Cheyadam (`--amend`)

Commit message lo spelling mistake undi, leda oka chinna file marchipoyaru. Kotha commit cheyakunda last commit ne update cheyochu:

```bash
# Marchipoyina file add chesi:
git add forgot.txt
git commit --amend -m "Add homepage and forgot file"
```

> **Note:** Already GitHub ki push chesina commit ni `--amend` cheyakandi (team history mismatch avuthundi). Local commits ki matrame best.


### 3. Past Commits ki Back Velladam: `git reset`

`git reset` current branch pointer ni mundu commit ki venakki teesukelthundi. Deeniki **3 modes** unnay — idi interview favorite question!

| Mode | Command | Commit History? | Staging Area? | Working Directory (Mee files)? |
|---|---|---|---|---|
| **Soft** | `git reset --soft HEAD~1` | Last commit undo | Changes staged lo untayi | Files safe ga untayi |
| **Mixed** *(default)* | `git reset HEAD~1` | Last commit undo | Unstage avuthayi | Files safe ga untayi |
| **Hard** | `git reset --hard HEAD~1` | Last commit undo | Clear avuthayi | **Changes delete avuthayi!** |

**`HEAD~1` ante emi?** Current commit nunchi **1 step back**. `HEAD~2` ante 2 steps back.

- **"Commit message/splitting sari cheyali, naa code safe undali"** → `--soft`
- **"Commit cancel chesi malli edit cheyali"** → `--mixed` (default)
- **"Naa last commit lo chesina panantha waste, clean ga teeseseyi"** → `--hard`


### 4. Shared Branch lo Safe Undo: `git revert`

Suppose meeru ninna GitHub ki push chesina commit lo bug undi. Ikkada `git reset` vadithe history erase avuthundi — mee teammates pull chesetappudu pedda problem avuthundi!

Daaniki safe solution **`git revert`**:

```bash
git revert a1b2c3d
```

- `git revert` old commit ni **delete cheyadu**.
- Aa commit lo chesina changes ki **exact opposite** (add chesthe delete, delete chesthe add) chesi oka **kotha commit** create chesthundi!
- History clean & safe ga untundi. Team projects lo always `git revert` vadali.


### Day 7 Homework

1. `test.txt` lo edo trash text rasi `git restore test.txt` tho original ki teeskoni randi.
2. `test.txt` edit chesi `git add test.txt` cheyandi. Tarvatha `git restore --staged test.txt` tho unstage cheyandi.
3. Oka commit chesi `git commit --amend -m "Updated message"` try cheyandi.
4. Inko commit chesi `git reset --soft HEAD~1` try cheyandi, `git status` chudandi.
5. Malli commit chesi `git revert HEAD` try chesi `git log --oneline` chudandi.

**Homework 5 — What you'll see:** `git log` lo original commit tho paatu `Revert "..."` ani kotha commit add avuthundi!


### Summary

| Command | Eppudu Vadali? |
|---|---|
| `git restore <file>` | Unstaged local changes discard cheyadaniki |
| `git restore --staged <file>` | Staging Area nunchi file teeyadaniki |
| `git commit --amend` | Last local commit update cheyadaniki |
| `git reset --soft / --hard HEAD~1` | Local commits ni undo cheyadaniki |
| `git revert <hash>` | Push chesina/shared commits ni safe ga undo cheyadaniki |

> **Next Day (Day 8):** Urgent bug vachinappudu sagam lo unna code ni temporary ga ela daachali (`git stash`) & `reset --hard` chesina kuda code ela tirigi techukovalo (`git reflog`) nerchukuntam!


---


## Day 8 — git stash & git reflog (Meeru Safe!)

Ivvala rendu superpowers nerchukuntam: okati mee daily office work ni smooth chesthundi (`stash`), inkoti mee deleted commits ni kapaduthundi (`reflog`).


### 1. Real-Life Scenario: `git stash`

Meeru `feature-payment` branch lo sagam code rasaru — code inka compile kuda avvatledu, so commit cheyadaniki ready ledu.

Suddenly mee manager call: *"Urgent! `main` branch lo login bug undi, ippude `main` ki switch ayyi fix cheyi!"*

Meeru `git switch main` try chesthe, Git error/warning ivvachu (uncommitted changes valla). Sagam code ni commit cheyakunda clean ga pakkana pettadaniki **`git stash`** vadathamu!

```text
Working Changes  --[ git stash ]-->  Hidden Shelf (Clean Working Directory!)
Hidden Shelf     --[ git stash pop ]-->  Working Changes Back!
```

**Useful `stash` commands:**

```bash
# Current changes ni message tho shelf lo pettadaniki
git stash push -m "half done payment form"

# Shelf lo em unnay chudadaniki
git stash list

# Latest stash ni tirigi techukoni shelf nunchi delete cheyadaniki
git stash pop

# Tirigi techukovali kani shelf lo kuda copy undali ante
git stash apply

# Specific stash delete cheyadaniki
git stash drop stash@{0}
```

> **Tip:** `git stash` by default untracked (kotha) files ni store cheyadu. Kotha files kuda stash lo vellali ante `git stash -u` (`--include-untracked`) vadandi.


### 2. Git Time Machine / CCTV Camera: `git reflog`

Imagine cheyandi: Meeru accidentally `git reset --hard HEAD~3` kottesaru, leda oka important branch ni `git branch -D` tho delete chesaru. **"Naa 2 days work motham poyindi!"** ani tension avuthunnaru.

Relax! Git `.git` folder lo mee **prathi movement** (checkout, commit, reset, merge) ni oka secret log lo record chesthundi — daanini **Reflog (Reference Log)** antaru.

```bash
git reflog
```

Output ila untundi:

```text
a1b2c3d (HEAD -> main) HEAD@{0}: reset: moving to HEAD~3
f9e8d7c HEAD@{1}: commit: Finish payment gateway integration
4c5d6e7 HEAD@{2}: commit: Add card validation
```

Chudandi! `reset` cheyaka mundu mee work `f9e8d7c` daggara safe ga undi!

**Recover cheyadam (2 seconds pani):**

```bash
# Lost commit ni malli current branch ki teesukuraadaniki:
git reset --hard f9e8d7c

# Leda aa lost commit nunchi kotha branch create cheyadaniki (very safe!):
git switch -c recovered-work f9e8d7c
```

> **Note:** `git reflog` mee **local laptop** lo matrame untundi (around 30–90 days history store chesthundi). Okasari commit chesina code ni Git easy ga pogottadu!


### Day 8 Homework

1. Mee `git-practice` repo lo `app.js` edit chesi commit cheyakunda `git stash push -m "testing stash"` run cheyandi.
2. `git status` run cheyandi (working directory clean ga untundi!), tarvatha `git stash list` chudandi.
3. `git stash pop` run chesi mee changes tirigi vachayo ledo check cheyandi.
4. Oka commit chesi, daanini `git reset --hard HEAD~1` tho delete cheyandi. Tarvatha `git reflog` chusi aa commit hash tho malli recover cheyandi!

**Homework 4 — Sample Recovery:**
`git reflog` lo reset ki mundu unna commit hash chusi `git reset --hard <hash>` run chesthe mee commit tirigi vasthundi.


### Summary

| Command | Pani |
|---|---|
| `git stash push -m "msg"` | Uncommitted changes ni temporary ga pakkana peduthundi |
| `git stash list` | Saved stashes chupisthundi |
| `git stash pop` | Latest stash ni apply chesi list nunchi teesthundi |
| `git reflog` | Mee local HEAD movements history (deleted commits recovery kosam) |

> **Next Day (Day 9 — Phase 3 Start!):** Ippati varaku anni local laptop lone chesam. Repu **GitHub** account, SSH keys & mee code ni online push cheyadam nerchukuntam!


---


# PHASE 3 — GitHub, Collaboration & Open Source


## Day 9 — GitHub Setup, SSH Keys & Remote Repos

Ippati varaku mana code antha mana laptop lone undi. Laptop crash aithe? Leda friends tho share cheyali ante? Daaniki **GitHub** (Remote Repository) vadathamu.


### 1. Local vs Remote & `origin` ante Emi?

- **Local Repo:** Mee laptop lo unna Git folder.
- **Remote Repo:** GitHub servers lo online lo unna mee project copy.
- **`origin`:** Mee GitHub repo URL ki Git pette oka **nickname**. Prathi sari `https://github.com/user/repo.git` antha type cheyakunda, simple ga `origin` antamu.


### 2. HTTPS vs SSH (SSH Enduku Best?)

GitHub tho connect avvadaniki 2 ways unnay:
- **HTTPS:** URL `https://github.com/...` tho untundi. Push chesetappudu Personal Access Token (PAT) aduguthundi.
- **SSH:** URL `git@github.com:...` tho untundi. Okasari SSH key setup chesthe, **eppatiki password/token adagadu**, automatic & secure ga push avuthundi!

**SSH Key Setup (3 Minutes Pani):**

```bash
# Step 1: SSH key generate cheyandi (Enter 3 times kottandi)
ssh-keygen -t ed25519 -C "meeemail@example.com"

# Step 2: Public key copy cheyandi
cat ~/.ssh/id_ed25519.pub
```

**Step 3:** Aa output (`ssh-ed25519 AAAA...`) copy chesi:
GitHub → **Settings** → **SSH and GPG keys** → **New SSH key** → Paste & Save.

**Step 4:** Connection test cheyandi:

```bash
ssh -T git@github.com
# Output: "Hi username! You've successfully authenticated..."
```


### 3. Local Repo ni GitHub ki Push Cheyadam

GitHub lo oka empty **New Repository** create cheyandi (README add cheyakandi). Mee SSH URL copy chesi:

```bash
git remote add origin git@github.com:username/my-first-repo.git
git remote -v              # Link ayyindo ledo check cheyandi
git branch -M main         # Branch peru main ani ensure cheyandi
git push -u origin main    # First time push (-u ante upstream link save avuthundi)
```

`-u` oka sari vadaka, next time nunchi kevalam **`git push`** ani type chesthe chalu!


### 4. GitHub Repo ni Laptop ki Techukovadam: `git clone`

GitHub lo already unna repo (mee project leda open-source project) ni laptop ki download cheyali ante:

```bash
git clone git@github.com:username/project-name.git
```

`git clone` chesthe automatic ga `origin` kuda set ayipothundi, motham history kuda vasthundi!


### Day 9 Homework

1. GitHub lo free account create chesi, SSH key generate chesi add cheyandi (`ssh -T git@github.com` verify cheyandi).
2. GitHub lo `git-practice` ane kotha public repo create cheyandi.
3. Mee local `git-practice` folder ni `git remote add origin ...` tho link chesi `git push -u origin main` cheyandi.
4. Browser refresh chesi mee files & commit history GitHub lo kanipisthunnayo ledo chudandi!

**Homework — Tip:** `git push` error isthe `git remote -v` run chesi URL sarigga unda leda check cheyandi.


### Summary

| Concept / Command | Pani |
|---|---|
| `origin` | Mee GitHub remote repo URL ki shortcut name |
| `ssh-keygen -t ed25519` | Passwordless secure SSH key generate chesthundi |
| `git remote add origin <url>` | Local repo ni GitHub repo tho connect chesthundi |
| `git push -u origin main` | Local commits ni GitHub ki upload chesthundi |
| `git clone <url>` | GitHub repo ni complete history tho download chesthundi |

> **Next Day (Day 10):** Team lo 5 members work chesetappudu code ela sync cheyali (`git fetch` vs `git pull`) & `rejected` error vasthe ela fix cheyali chuddam!


---


## Day 10 — Team Sync: git push, git fetch & git pull

Team lo work chesetappudu, mee friend oka commit GitHub ki push chesaru. Mee laptop lo aa kotha commit inka ledu. Mee laptop ni GitHub tho **sync** lo unchadaniki `fetch` & `pull` vadathamu.


### 1. `git fetch` vs `git pull` (Big Difference!)

Chala interviews lo ee question pakka adugutharu!

```text
GitHub (origin/main)
       |
       |--- git fetch ---> Remote tracking info matrame update (mee local files touch cheyadu!)
       |
       |--- git pull  ---> git fetch + git merge (ventane mee current branch lo kalupesthundi!)
```

- **`git fetch`:** GitHub lo kotha commits em unnay ani **chusi, download chesthundi**, kani mee working code ni merge cheyadu. Safe! Mundu check chesi tarvatha merge cheyochu:

```bash
git fetch origin
git log origin/main --oneline   # GitHub lo em kotha commits unnayo chudandi
git merge origin/main           # Ok anipisthe merge cheyandi
```

- **`git pull`:** Short cut! Okate command lo fetch + merge chesthundi:

```bash
git pull origin main
```

> **Tip:** Daily morning office work start chese mundu `git pull` cheyadam manchi habit — team lo latest code mee daggara untundi.


### 2. Common Error: `![rejected] main -> main (fetch first)`

Meeru `git push` kottaru, kani Git error ichindi:

```text
! [rejected] main -> main (fetch first)
error: failed to push some refs to 'github.com:...'
hint: Updates were rejected because the remote contains work that you do not have locally.
```

**Enduku vachindi?** Mee friend already GitHub ki oka commit push chesaru, adi mee laptop lo ledu!

**Wrong Fix:** `git push --force` vadakandi — adi mee friend work ni delete chesthundi!

**Right Fix:**
1. Mundu GitHub lo unna friend work ni techukondi:

```bash
git pull origin main
```

2. Conflict vasthe solve chesi commit cheyandi (Day 6 lo nerchukunnam!).
3. Ippudu push cheyandi:

```bash
git push origin main
```


### 3. Remote Branches Chudadam & Push Cheyadam

Meeru laptop lo `feature-cards` ane kotha branch create chesaru. Daanini GitHub ki push cheyali ante:

```bash
git push -u origin feature-cards
```

GitHub lo unna branches anni chudadaniki:

```bash
git branch -a
```


### Day 10 Homework

1. Mee GitHub repo page lo direct ga browser lone `README.md` ni edit chesi "Update from GitHub web" ani commit cheyandi.
2. Mee laptop terminal lo `git fetch origin` run cheyandi. Mee local `README.md` maarinda? (Maaradu!)
3. `git log main..origin/main --oneline` run chesi remote lo unna extra commit chudandi.
4. `git pull origin main` run chesi mee laptop lo `README.md` update ayyindo ledo check cheyandi.

**Homework 3 — Meaning:** `main..origin/main` ante "origin/main lo unna, kani local main lo leni commits chupinchu" ani artham.


### Summary

| Command | Pani |
|---|---|
| `git fetch origin` | GitHub updates download chesthundi (local files change cheyadu) |
| `git pull origin main` | Fetch + Merge (GitHub nunchi latest code teeskuntundi) |
| `git push -u origin <branch>` | Kotha local branch ni GitHub ki push chesthundi |
| `git branch -a` | Local + Remote branches anni chupisthundi |

> **Next Day (Day 11):** Companies lo evaru direct ga `main` lo push cheyaru — andaru **Pull Requests (PRs)** vadatharu. PR ela create cheyalo & code review ela jaruguthundo nerchukuntam!


---


## Day 11 — Pull Requests (PRs) & Code Reviews

Real companies lo `main` branch locked (protected) ga untundi. Meeru entha senior developer ayina direct ga `main` loki `git push` cheyaleru! Code merge avvali ante **Pull Request (PR)** open cheyali.


### 1. Pull Request (PR) ante Emi?

**Pull Request** = *"Nenu `feature-login` branch lo ee changes chesanu. Please review chesi, ok aithe `main` lo merge cheyandi"* ani team ni adige formal request.

**Why PRs are awesome:**
- Bugs `main` loki vellaka munde senior engineers catch chestharu.
- Automated tests (CI/CD) PR meeda automatic ga run avuthayi.
- Prathi feature ki oka discussion & history record untundi.


### 2. Full Real-World PR Workflow (7 Steps)

Office lo prathi roju ide cycle follow avutharu:

```text
1. git switch main && git pull        (Latest code techuko)
2. git switch -c feature/contact-form (Kotha branch create cheyi)
3. Code rayi + git commit             (Chinna clean commits cheyi)
4. git push -u origin feature/contact-form (Branch ni GitHub ki push cheyi)
5. GitHub lo "Compare & pull request" click cheyi (Title + Description rayi)
6. Code Review & Changes              (Comments vaste fix chesi ade branch ki push cheyi!)
7. Merge PR & Delete Branch           (PR merge ayyaka branch delete cheyi)
```

> **Tip:** Review lo evaraina *"Ee variable name marchu"* ante, kotha PR open cheyakandi! Ade `feature/contact-form` branch lo change chesi, commit & `git push` chesthe **automatic ga ade PR update avuthundi**!


### 3. Good PR Description Ela Rayali?

Empty PR open cheyakandi. Reviewer ki easy ga artham ayye 3 lines rayandi:

```text
## What changed?
Added a contact form component with email validation.

## Why?
Users needed a way to report broken links on course pages.

## How to test?
1. Open /contact
2. Enter an invalid email -> error message appears
3. Submit valid email -> success toast appears
```


### 4. Code Review Etiquette

- **Review chesetappudu:** Person ni kaadu, code ni review cheyandi. *"Idhi tappu!"* anakuunda *"Ikkada null check pedithe safer ga untundi emo?"* ani polite ga rayandi.
- **Review teesukunetappudu:** Comments ni personal ga teesukokandi — PR reviews valla mana coding speed & quality chala fast ga peruguthayi!


### Day 11 Homework

1. Mee `git-practice` repo lo `git switch -c feature/bio` create cheyandi.
2. `bio.txt` add chesi commit cheyandi, tarvatha `git push -u origin feature/bio`.
3. GitHub repo open chesi **Compare & pull request** button click cheyandi.
4. Clear title & description rasi PR create cheyandi, tarvatha **Merge pull request** click chesi branch delete cheyandi.
5. Laptop lo `git switch main` & `git pull origin main` run chesi merged code techukondi!

**Homework — Note:** Step 5 tarvatha local lo `git branch -d feature/bio` tho old branch clean cheyandi.


### Summary

| Term | Meaning |
|---|---|
| Pull Request (PR) | Feature branch ni `main` lo merge cheyamani team ki pettina review request |
| Branch Protection | Direct `main` push aapadaniki GitHub lo pette rule |
| Code Review | Merge ki mundu teammates code check chesi feedback ivvadam |

> **Next Day (Day 12):** Inkokari public GitHub project (Open Source) lo contribute cheyadam ela? **Fork** & **Upstream** concepts nerchukuntam!


---


## Day 12 — Open Source Contribution: Fork, Upstream & First PR

Meeru GitHub lo oka cool open-source project chusaru (for example, Engineerudu leda React). Daanilo oka bug fix cheyali anukuntunnaru. Kani meeku **aa repo lo direct ga push permission ledu**! Appudu **Fork + Pull Request** workflow vadathamu.


### 1. Fork vs Clone — Chala Important Difference!

| Feature | `git clone` | Fork (on GitHub) |
|---|---|---|
| **Ekkada create avuthundi?** | Mee **laptop** lo | Mee **GitHub account** lo |
| **Push cheyagalara?** | Owner permission unte ne | Yes! Adi mee account copy kabatti full control untundi |
| **Use Case** | Mee own repo download cheyadaniki | Vere vaalla repo ki contribute cheyadaniki |


### 2. Open Source Contribution Steps (6 Simple Steps)

```text
[Original Repo (upstream)]  --- Fork --->  [Mee GitHub Fork (origin)]
                                                   |
                                               git clone
                                                   v
                                          [Mee Laptop (local)]
```

**Step 1: Fork cheyandi**
Original GitHub repo page lo top-right unna **Fork** button click cheyandi. Mee account lo copy create avuthundi.

**Step 2: Mee Fork ni Clone cheyandi**

```bash
git clone git@github.com:MEE_USERNAME/project-name.git
cd project-name
```

**Step 3: Original Repo ni `upstream` ga Add cheyandi**
Meeru work chesthunna time lo original repo lo kotha commits vasthe sync cheyadaniki original URL ni `upstream` peru tho add cheyandi:

```bash
git remote add upstream git@github.com:ORIGINAL_OWNER/project-name.git
git remote -v
# origin   -> mee fork
# upstream -> original repo
```

**Step 4: Kotha Branch lo Fix Rayandi**
Always kotha branch create cheyandi (`main` lo changes cheyakandi!):

```bash
git switch -c fix/typo-in-readme
# Edit chesi commit cheyandi
git add README.md
git commit -m "Fix typo in installation steps"
```

**Step 5: Mee Fork (`origin`) ki Push cheyandi**

```bash
git push -u origin fix/typo-in-readme
```

**Step 6: Original Repo ki Pull Request Open cheyandi**
Mee GitHub fork page lo **"Contribute → Open pull request"** button vasthundi. Click chesi clear ga description rasi submit cheyandi!


### 3. Mee Fork ni Latest ga Unchadam (`upstream` sync)

Weeks tarvatha original repo lo kotha commits vachayi. Mee fork `main` ni update cheyali ante:

```bash
git switch main
git fetch upstream
git merge upstream/main
git push origin main
```


### 4. First Issue Ela Vethakali?

- GitHub repos lo **Issues** tab lo `good first issue` or `help wanted` labels vethakandi.
- First PR ki big feature avasaram ledu — docs fix, broken link, chinna UI bug, test case add cheyadam tho start cheyandi!


### Day 12 Homework

1. Mee friend GitHub repo (leda edaina practice open-source repo like `firstcontributions/first-contributions`) ni **Fork** cheyandi.
2. Mee fork ni laptop ki `git clone` cheyandi.
3. `git remote add upstream <original-url>` add chesi `git remote -v` tho `origin` & `upstream` rendu kanipisthunnayo ledo check cheyandi.
4. Oka branch create chesi chinna change commit chesi push cheyandi.

**Homework — Note:** `firstcontributions/first-contributions` repo beginners kosam special ga PR practice cheyadaniki undi — try cheyochu!


### Summary

| Term / Command | Pani |
|---|---|
| Fork | Vere vaalla repo ni mee GitHub account lo copy cheyadam |
| `origin` | Mee GitHub fork URL |
| `upstream` | Original owner GitHub repo URL |
| `git fetch upstream` | Original repo latest updates techukovadam |

> **Next Day (Day 13 — Phase 4 Start!):** Ippudu industry-level Git skills: **Rebase**, **Interactive Squash**, & **Cherry-pick** ela & eppudu vadalo nerchukuntam!


---


# PHASE 4 — Real-World Workflows & Interview Prep


## Day 13 — git rebase & git cherry-pick

Senior engineers daily vaduthu unde rendu powerful commands: `git rebase` & `git cherry-pick`. Interviews lo **"Merge vs Rebase difference enti?"** ani 90% companies lo adugutharu!


### 1. Merge vs Rebase — Visual Difference

Suppose meeru `feature` branch create chesaka, `main` lo 2 kotha commits (`C4`, `C5`) vachayi. Ippudu `main` updates ni mee `feature` branch loki teesukovali.

**Option A: `git merge main`** (Extra merge commit `M` create avuthundi)

```text
C1 --- C2 --- C4 --- C5 (main)
         \             \
          C3 --- C6 --- M (feature)
```

**Option B: `git rebase main`** (Mee commits ni `main` tip meeda neat ga straight line lo peduthundi!)

```text
C1 --- C2 --- C4 --- C5 (main) --- C3' --- C6' (feature)
```

**Rebase ela run cheyali:**

```bash
git switch feature
git rebase main
```

- **Merge:** Exact history preserve chesthundi (asalu eppudu em jarigindo untundi), kani graph koncham messy ga untundi.
- **Rebase:** Straight, super clean commit history istundi. Kani commits hashes rewrite avuthayi (`C3` becomes `C3'`).


### 2. Golden Rule of Rebase (Never Forget!)

> **Warning:** Already shared / public branch (like `main` leda teammates vaduthunna branch) meeda **EPPUDU rebase cheyakandi!** Rebase commits ni rewrite chesthundi, so teammates history break avuthundi. Kevalam **mee own local feature branch** meeda matrame rebase vadandi.


### 3. Messy Commits ni Clean Cheyadam: Interactive Rebase (`-i`)

Meeru feature branch lo 3 chinna commits chesaru: `"wip"`, `"fix typo"`, `"actually working"`. PR open chese mundu ee 3 commits ni **okka clean commit** ga kalapali (**Squash**) ante:

```bash
git rebase -i HEAD~3
```

Editor lo ila open avuthundi:

```text
pick a1b2c3d wip
squash f4e5d6c fix typo
squash 9a8b7c6 actually working
```

First commit ki `pick`, migatha vatiki `pick` badulu `squash` (leda `s`) ani rasi save chesthe, anni kalisi okka neat commit ayipothayi!


### 4. Specific Commit ni Pick Cheyadam: `git cherry-pick`

Suppose `feature-big` branch lo 10 commits unnay — feature inka ready ledu. Kani andulo **okka bug fix commit (`f4e5d6c`)** matram urgent ga `main` lo kavali! Motham branch merge cheyakunda aa okka commit matrame techukovadaniki:

```bash
git switch main
git cherry-pick f4e5d6c
```

Git aa okka commit changes ni copy chesi `main` meeda apply chesthundi!


### Day 13 Homework

1. `main` lo oka file commit cheyandi, tarvatha `feat-rebase` branch create chesi 2 commits cheyandi.
2. `main` ki velli vere file meeda oka commit cheyandi (so both branches diverge avuthayi).
3. `feat-rebase` ki velli `git rebase main` run cheyandi.
4. `git log --oneline --graph --all` run chesi straight line history chudandi!
5. Vere branch lo oka chinna commit chesi, aa hash ni `main` loki `git cherry-pick <hash>` tho teesukoni randi.

**Homework — Check:** Rebase ayyaka `git log --graph` lo diamond shape kakunda straight single line kanipisthundi.


### Summary

| Command | Pani |
|---|---|
| `git rebase main` | Mee feature commits ni latest `main` meeda clean straight line lo pettadam |
| `git rebase -i HEAD~3` | Last 3 commits ni squash / edit / reorder cheyadam |
| `git cherry-pick <hash>` | Vere branch nunchi okka specific commit matrame copy cheyadam |

> **Next Day (Day 14):** Companies release versions (`v1.0.0`) ela manage chesthayi (`git tag`), bug eh commit lo vachindo binary search tho ela pattukovali (`git bisect`) nerchukuntam!


---


## Day 14 — Git Workflows, Tags, Releases & git bisect

Project production ki vellinappudu, versions track cheyadam & bugs ni fast ga debug cheyadam chala important. Ivvala real company practices chuddam.


### 1. Popular Git Workflows (Teams Ela Work Chesthayi?)

| Workflow | Ela Pani Chesthundi? | Evaru Vadatharu? |
|---|---|---|
| **GitHub Flow** | Okate `main` + short feature branches + PRs → direct deploy | Startups, web apps (most common!) |
| **Git Flow** | `main`, `develop`, `feature/*`, `release/*`, `hotfix/*` branches | Scheduled mobile/enterprise releases |
| **Trunk-Based** | Andaru chala small PRs tho direct ga `main` lo fast ga merge chestharu + feature flags | Big tech / fast CI-CD teams |


### 2. Semantic Versioning & `git tag`

App launch chesinappudu `v1.0.0`, bug fix chesthe `v1.0.1`, kotha feature chesthe `v1.1.0`, breaking change chesthe `v2.0.0` ani tags pedatharu (**MAJOR.MINOR.PATCH**).

**Tag Create & Push Cheyadam:**

```bash
# Annotated tag (recommended — message & date untayi)
git tag -a v1.0.0 -m "First public release"

# Tags anni chudadaniki
git tag

# GitHub ki tag push cheyadaniki (normal git push tags ni pampadu!)
git push origin v1.0.0

# Anni tags okesari push cheyali ante
git push origin --tags
```

GitHub lo **Releases** tab lo mee `v1.0.0` automatic ga kanipisthundi — akkada release notes & zip files publish cheyochu!


### 3. Ee Line Evaru Rasaru? (`git blame`)

Code lo oka weird line chusaru — "idi enduku ilaa rasaru? evarini adagali?" teliyali ante:

```bash
git blame index.html
```

Prathi line pakkana **commit hash, author peru & date** chupisthundi. (Peru `blame` ayina, idi evarini thittadaniki kaadu — context telusukodaniki!)


### 4. Bug Hunting Superpower: `git bisect`

Imagine: 100 commits mundu app perfect ga pani chesindi (`GOOD`). Ivvala break ayyindi (`BAD`). Aa 100 commits lo exact ga eh commit code ni break chesindo okkokkati check chesthe hours paduthundi.

**`git bisect` Binary Search vaduthundi** — 100 commits lo just **7 steps lo** culprit commit pattesthundi!

```bash
git bisect start
git bisect bad                 # Current commit lo bug undi
git bisect good a1b2c3d        # Ee old commit lo bug ledu

# Git middle commit ki teesukelthundi. Test cheyandi:
# Bug unte: git bisect bad
# Bug lekapothe: git bisect good
# Repeat until Git says: "<hash> is the first bad commit!"

# Debugging ayyaka normal branch ki back ravadaniki:
git bisect reset
```


### Day 14 Homework

1. Mee `git-practice` repo lo `git tag -a v1.0.0 -m "Practice release v1"` create cheyandi.
2. `git tag` & `git show v1.0.0` run chesi output chudandi.
3. `git push origin v1.0.0` run chesi GitHub repo lo **Tags / Releases** section lo check cheyandi.
4. `git blame README.md` run chesi prathi line history chudandi.

**Homework 3 — Note:** `git push` run chesthe branches matrame velthayi; tags pampali ante `--tags` leda tag name explicit ga ivvali.


### Summary

| Command | Pani |
|---|---|
| `git tag -a v1.0.0 -m "msg"` | Release version ki permanent bookmark pettadam |
| `git push origin --tags` | Local tags ni GitHub ki upload cheyadam |
| `git blame <file>` | Prathi line ni eh commit & author rasaro chupisthundi |
| `git bisect` | Binary search tho bug introduce chesina exact commit find chesthundi |

> **Next Day (Day 15 — Final Day!):** Mothan 14 days skills ni combine chesi oka **Mini Capstone Exercise** + **Top 15 Git Interview Questions** + **One-Page Cheat Sheet** chuddam!


---


## Day 15 — Capstone Project & Git Interview Masterclass

Congratulations! Meeru 15 Days of Git & GitHub chivari roju ki vachesaru. Ivvala manam nerchukunna concepts anni okate mini project lo practice chesi, interviews ki 100% ready avudam.


### 1. Final Capstone Exercise (20 Minutes Practice)

Ee steps ni fresh folder lo try cheyandi — meeru anni real-world scenarios cover chesinatte:

1. **Setup & Init:** `student-portfolio` folder create chesi `git init`, `.gitignore` (`*.log`, `.env`) add chesi first commit cheyandi.
2. **Feature Branch:** `git switch -c feature/projects-page` create chesi `projects.html` add & commit cheyandi.
3. **Stash Test:** `projects.html` lo oka half line edit chesi `git stash`, `main` ki switch ayyi `README.md` lo oka line fix chesi commit cheyandi, tarvatha `feature/projects-page` ki vachi `git stash pop` chesi finish & commit cheyandi.
4. **Conflict Practice:** Rendu branches lo `README.md` line 1 ni different ga edit chesi `git merge` lo conflict solve cheyandi.
5. **Release Tag & Push:** GitHub lo repo create chesi push cheyandi, and `v1.0.0` tag push cheyandi!


### 2. Top 15 Git & GitHub Interview Questions (Simple Tenglish Answers)

**1. Git vs GitHub difference enti?**
Git ante mana computer lo offline lo code versions track chese tool. GitHub ante aa Git repos ni online store chesi team tho collaborate chese cloud platform.

**2. Git 3 areas enti?**
Working Directory (mana files), Staging Area (`git add` tho ready chese box), mariyu Repository (`.git` folder lo saved commits).

**3. `git fetch` vs `git pull` difference enti?**
`git fetch` remote nunchi updates download chesthundi kani mana local branch lo merge cheyadu. `git pull` = `git fetch` + `git merge` (ventane current branch lo kalupesthundi).

**4. `git reset` vs `git revert` difference enti?**
`git reset` commit pointer ni venakki jaripi history ni change chesthundi (local commits ki safe). `git revert` old commit ni delete cheyakunda daaniki opposite changes tho oka kotha commit create chesthundi (shared branches ki safe).

**5. `git reset --soft`, `--mixed`, `--hard` madhya difference?**
`--soft` commits undo chesi changes ni staging lo unchuthundi. `--mixed` (default) staging nunchi teesi working directory lo unchuthundi. `--hard` changes motham delete chesthundi.

**6. `git merge` vs `git rebase` difference enti?**
`merge` rendu branches ni kalipi oka merge commit create chesthundi (history preserve avuthundi). `rebase` mee feature commits ni target branch tip meeda straight line lo apply chesthundi (clean linear history, kani shared branches meeda vadakudadu).

**7. Merge conflict eppudu vasthundi? Ela solve chestharu?**
Rendu branches lo okate file lo okate line ni different ga edit chesi merge chesthe conflict vasthundi. `<<<<<<<`, `=======`, `>>>>>>>` markers chusi, correct code unchi, markers delete chesi `git add` & `git commit` chestham.

**8. `git stash` eppudu vadatharu?**
Commit cheyadaniki ready leni half-done work ni temporary ga pakkana petti vere branch ki switch avvali anukunnappudu vadatharu.

**9. Accidental ga `git reset --hard` chesi commit pogottukunte ela recover chestharu?**
`git reflog` run chesi reset ki mundu unna commit hash chusi, `git reset --hard <hash>` leda `git switch -c recovery <hash>` tho recover cheyochu.

**10. Already commit chesina `.env` file ni Git tracking nunchi ela teeyali?**
`.gitignore` lo `.env` add chesi, `git rm --cached .env` run chesi commit cheyali (idi local file delete cheyadu).

**11. `HEAD` ante emi?**
`HEAD` ante meeru currently work chesthunna branch/commit ni point chese pointer.

**12. `git cherry-pick` ante emi?**
Vere branch nunchi motham branch merge cheyakunda okka specific commit matrame current branch loki copy chesukovadam.

**13. Fork vs Clone difference enti?**
Fork ante vere vaalla repo ni mee GitHub account loki copy cheyadam. Clone ante online repo ni mee local laptop loki download cheyadam.

**14. Open source contribution lo `origin` & `upstream` ante enti?**
`origin` = mee GitHub fork. `upstream` = original author repository.

**15. `git bisect` enduku vadatharu?**
Chala commits madhya bug exact ga eh commit lo introduce ayyindo binary search tho fast ga kanukkodaniki vadatharu.


### 3. One-Page Git Cheat Sheet (Bookmark Cheyandi!)

```bash
# Setup
git config --global user.name "Name"
git config --global user.email "email@example.com"
git init
git clone <url>

# Daily Cycle
git status
git add <file>              # or: git add .
git commit -m "message"
git log --oneline --graph
git diff                    # unstaged changes
git diff --staged           # staged changes

# Branches & Merging
git branch
git switch -c <branch>      # create & switch
git switch <branch>         # switch
git merge <branch>
git branch -d <branch>

# Undo & Save
git restore <file>          # discard local edits
git restore --staged <file> # unstage
git commit --amend
git reset --soft HEAD~1
git revert <hash>
git stash push -m "msg"
git stash pop
git reflog

# GitHub & Team
git remote add origin <url>
git push -u origin <branch>
git fetch origin
git pull origin main
git rebase main
git cherry-pick <hash>
git tag -a v1.0.0 -m "msg"
git push origin --tags
```

> **Course Complete!**
> Meeru ippudu Git & GitHub basics nunchi real-world team workflows varaku confident ga handle cheyagalaru. Next step: Engineerudu Projects page lo oka open-source project ki mee first Pull Request open cheyandi!

import type { CourseActivities } from "./types";

export const git: CourseActivities = {
  quiz: {
    "1": [
      { q: "Git and GitHub difference?", options: ["Git = tool, GitHub = online lo repos unche website", "Rendu okkate", "Git = website, GitHub = tool", "GitHub paatha Git"], why: "Internet lekunda kuda Git pani chesthundi." },
      { q: "Git version chudadaniki command type cheyandi.", accept: ["git --version", "git -v", "git version"], why: "Number vasthe install ayinatte." },
      { q: "Version control main use?", options: ["Prathi change history untundi, venakki vellochu", "Code fast ga run avuthundi", "Bugs automatic ga pothayi", "Laptop clean avuthundi"], why: "`final_v2_FINAL.zip` avasaram ledu." },
    ],
    "2": [
      { q: "Folder ni Git repo cheyadaniki command type cheyandi.", accept: ["git init"], why: "`.git` folder create avuthundi." },
      { q: "`index.html` ni staging area lo pettadaniki command type cheyandi.", accept: ["git add index.html", "git add .", "git add ./index.html"], why: "Tarvatha `git commit`." },
      { q: "Correct order?", options: ["edit, add, commit", "commit, add, edit", "add, edit, commit", "edit, commit, add"], why: "Edit chesi, box lo petti (add), seal veyyi (commit)." },
    ],
    "3": [
      { q: "History ni okkokka line lo chudadaniki command type cheyandi.", accept: ["git log --oneline"], why: "Hash chinnadi and message matrame." },
      { q: "`git diff` (options lekunda) em chupisthundi?", options: ["Inka add cheyani changes", "Commit ayina changes", "Branches", "Remote URL"], why: "Add chesinavi chudadaniki `git diff --staged`." },
      { q: "`HEAD` ante?", options: ["Ippudu manam unna commit / branch", "First commit", "GitHub repo", "Main file"], why: "\"Meeru ikkada unnaru\" ane gurthu." },
    ],
    "4": [
      { q: "Git ki eh files vaddo eh file lo rastham? Peru type cheyandi.", accept: [".gitignore"], why: "Mundu dot marchipokandi." },
      { q: "`.env` file ni enduku commit cheyakudadu?", options: ["Passwords / keys untayi", "File pedda", "Git ki ardam kaadu", "Cheyochu"], why: "Okka sari push ayithe history lo untundi. Key marchali." },
      { q: "Already track ayina file `.gitignore` lo pedithe?", options: ["Inka track avuthune untundi", "Ventane aagipothundi", "Delete avuthundi", "Error"], why: "`git rm --cached file` kuda kavali." },
    ],
    "5": [
      { q: "`feature-login` branch create chesi daaniki velladaniki command type cheyandi.", accept: ["git switch -c feature-login", "git checkout -b feature-login"], why: "`-c` ante create." },
      { q: "Branch enduku?", options: ["`main` ni paadu cheyakunda kotha pani", "Speed kosam", "Backup kosam matrame", "Files delete ki"], why: "Rough notebook laaga. Bagunte merge." },
      { q: "Current branch ni ela gurthupadatham `git branch` lo?", options: ["Mundu `*` untundi", "Last lo untundi", "Red color", "Capital letters"], why: "`* main` ante main lo unnaru." },
    ],
    "6": [
      { q: "`feature` ni `main` lo merge cheyali. Mundu eh branch lo undali?", options: ["main", "feature", "Edaina", "Kotha branch"], why: "Ekkadiki kavalo akkadiki velli, `git merge feature`." },
      { q: "Conflict eppudu vasthundi?", options: ["Same lines ni rendu branches veru ga marchinappudu", "Prathi merge ki", "Files ekkuva unte", "Internet lekapothe"], why: "Git ki eh version kavalo teliyadu, manam cheppali." },
      { q: "Conflict fix chesaka tarvatha?", options: ["git add, git commit", "git init", "git clone", "git push --force"], why: "`<<<<`, `====`, `>>>>` lines teeseyadam marchipokandi." },
    ],
    "7": [
      { q: "Already push chesina commit ni safe ga undo?", options: ["git revert", "git reset --hard", ".git delete", "git init"], why: "`revert` kotha commit chesthundi, history alage untundi." },
      { q: "`app.js` lo add cheyani changes ni vadileyadaniki command type cheyandi.", accept: ["git restore app.js", "git checkout -- app.js"], why: "Jagratha: aa changes tirigi raavu." },
      { q: "`git reset --hard` danger enduku?", options: ["Commit cheyani changes pothayi", "Slow", "Internet kavali", "Danger kaadu"], why: "Mundu `git status` chudandi." },
    ],
    "8": [
      { q: "Sagam pani ni commit cheyakunda pakkana pettadaniki command type cheyandi.", accept: ["git stash", "git stash push"], why: "Shelf lo pettinattu." },
      { q: "Stash ni tirigi techukuni shelf nunchi teeyadaniki?", options: ["git stash pop", "git stash list", "git stash clear", "git stash drop"], why: "`apply` ayithe shelf lo kuda untundi." },
      { q: "Poyina commit vethakadaniki?", options: ["git reflog", "git status", "git diff", "git tag"], why: "HEAD ekkadekkada tirigindo CCTV laaga record." },
    ],
    "9": [
      { q: "`origin` ante?", options: ["Remote repo ki pettina short name", "First commit", "Main branch", "GitHub password"], why: "`git remote -v` tho URL chudochu." },
      { q: "Remote URLs chudadaniki command type cheyandi.", accept: ["git remote -v", "git remote --verbose"], why: "Push error vasthe mundu idi check." },
      { q: "SSH lo eh key ni GitHub lo pettali?", options: ["Public key (.pub)", "Private key", "Rendu", "Password"], why: "Private key evariki ivvakudadu." },
    ],
    "10": [
      { q: "`git fetch` and `git pull` difference?", options: ["pull = fetch + merge", "fetch = pull + merge", "Rendu okkate", "pull upload chesthundi"], why: "`fetch` mee files ni marchadu." },
      { q: "Push rejected: remote lo kotha commits unnayi. Em cheyali?", options: ["Mundu git pull, tarvatha push", "git push --force", "Repo delete", "git init"], why: "`--force` team pani ni cheripeyochu." },
      { q: "`main` ni `origin` ki pampadaniki command type cheyandi.", accept: ["git push origin main", "git push -u origin main", "git push --set-upstream origin main"], why: "`-u` first time petti, tarvatha `git push` chalu." },
    ],
    "11": [
      { q: "Pull Request ante?", options: ["Naa changes chusi merge cheyandi ani adagadam", "Code download", "Branch delete", "Bug report"], why: "Merge mundu team review chesthundi." },
      { q: "Manchi PR ela untundi?", options: ["Chinnadi, okka pani, clear description", "50 files okesari", "Description lekunda", "Direct ga main lo"], why: "Chinna PR review easy." },
      { q: "Review comment vachindi. Em cheyali?", options: ["Same branch lo fix chesi push", "Kotha PR prathi sari", "PR delete", "Ignore"], why: "PR automatic ga update avuthundi." },
    ],
    "12": [
      { q: "Fork ante?", options: ["Vere vaalla repo ki mee GitHub lo copy", "Laptop lo copy", "Kotha branch", "Commit undo"], why: "Laptop lo copy ante clone." },
      { q: "`upstream` sadharananga denni chupisthundi?", options: ["Original repo", "Mee fork", "Mee laptop", "Main branch"], why: "`origin` = mee fork." },
      { q: "First contribution ki manchi label?", options: ["good first issue", "wontfix", "critical", "duplicate"], why: "Beginners kosam pettinavi." },
    ],
    "13": [
      { q: "Rebase golden rule?", options: ["Share chesina branch ni rebase cheyakudadu", "Roju rebase cheyali", "main ni matrame rebase", "Rule ledu"], why: "History maaruthundi, team ki problem." },
      { q: "Okka specific commit ni techukovadaniki?", options: ["git cherry-pick", "git merge", "git clone", "git stash"], why: "`git cherry-pick <hash>`." },
      { q: "Last 3 commits ni clean cheyadaniki command type cheyandi.", accept: ["git rebase -i head~3", "git rebase --interactive head~3"], why: "`pick`, `squash`, `reword` options vasthayi." },
    ],
    "14": [
      { q: "Version 1.4.2 lo bug fix chesaru. Next version?", options: ["1.4.3", "1.5.0", "2.0.0", "1.4.2"], why: "MAJOR.MINOR.PATCH. Bug fix = PATCH." },
      { q: "`git blame` em chupisthundi?", options: ["Prathi line last ga evaru marcharo", "Bugs list", "Deleted files", "Branches"], why: "Thittadaniki kaadu, reason telusukovadaniki!" },
      { q: "`git bisect` ela vethukuthundi?", options: ["Prathi sari sagam commits teesesthu", "Okkokkati mundu nunchi", "Random ga", "Files peru batti"], why: "Binary search. 1000 commits lo kuda ~10 steps." },
    ],
    "15": [
      { q: "Laptop lo `git clone` em chesthundi?", options: ["Repo and full history download", "Files matrame, history lekunda", "Fork create", "Push"], why: "Anduke offline lo kuda `git log` pani chesthundi." },
      { q: "Working directory state chudadaniki command type cheyandi.", accept: ["git status"], why: "Confuse ayithe mundu idi." },
      { q: "Team lo undo ki `reset` kanna `revert` enduku?", options: ["History maaradu", "Fast", "Peru chinnadi", "Internet vaddu"], why: "Shared history ni marchakudadu." },
    ],
  },
};

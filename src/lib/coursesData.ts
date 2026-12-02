export interface CodingChallenge {
  title: string;
  instructions: string;
  initialCode: string;
  testCode: string; // JavaScript code to evaluate and test the student's solution
  solutionCode: string; // Correct solution code for reference
  language?: "javascript" | "sql"; // Language switcher for sandbox compiler
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl?: string; // YouTube Video ID (e.g. "dQw4w9WgXcQ")
  overview: string; // Markdown descriptions of the lesson
  overviewUrl?: string; // Optional path to dynamic markdown overview file
  resources: { name: string; url: string }[];
  challenge?: CodingChallenge;
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: number;
  title: string;
  description: string;
  duration: string;
  level: string;
  days: number;
  badge?: string;
  icon?: "database" | "git";
  modules: CourseModule[];
}

export const coursesData: Course[] = [
  {
    id: 4,
    title: "SQL & Relational Databases",
    description: "Master SQL query writing, database schemas, filtering, and aggregations. Learn database concepts from scratch using interactive queries.",
    duration: "25 hours",
    level: "Beginner to Intermediate",
    days: 30,
    modules: [
      {
        id: "sql-m1",
        title: "30 Days of SQL Masterclass",
        lessons: [
          {
            id: "sql-m1-l1",
            title: "Full 30-Day Course Content",
            duration: "30 Days",
            overview: "Welcome to the complete 30-day SQL masterclass in Tenglish. This massive single lesson covers everything from basic databases to advanced optimization. Scroll through the contents on the right to navigate your daily learning journey.",
            overviewUrl: "/courses/sql/30_days_sql_tenglish.md",
            resources: [
              { name: "DB Fiddle (Practice environment)", url: "https://www.db-fiddle.com" },
              { name: "SQLBolt Interactive", url: "https://sqlbolt.com/" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 5,
    title: "Advanced SQL",
    description:
      "Window functions, recursive CTEs, analytics patterns, indexing & EXPLAIN, transactions & locking, and real interview problems — industry-level SQL in Tenglish, with every example runnable in your browser.",
    duration: "40 hours",
    level: "Intermediate to Advanced",
    days: 20,
    badge: "New",
    modules: [
      {
        id: "sql-adv-m1",
        title: "Advanced SQL — 20 Days",
        lessons: [
          {
            id: "sql-adv-l1",
            title: "Advanced SQL — 20 Days",
            duration: "20 Days",
            overview:
              "Advanced SQL in Tenglish: query execution order, NULL logic, JOIN patterns, CTEs, window functions, gaps & islands, cohort and funnel analytics, recursive CTEs, data modeling, data cleaning, indexing, optimization, transactions & locking, production SQL and an interview masterclass.",
            overviewUrl: "/courses/sql/advanced_sql_tenglish.md",
            resources: [
              { name: "LeetCode SQL 50", url: "https://leetcode.com/studyplan/top-sql-50/" },
              { name: "MySQL 8.0 Reference: Window Functions", url: "https://dev.mysql.com/doc/refman/8.0/en/window-functions.html" },
              { name: "Use The Index, Luke (indexing guide)", url: "https://use-the-index-luke.com/" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 6,
    title: "Git & GitHub",
    description:
      "Learn Git and GitHub from zero in simple Tenglish — commits, branches, merge conflicts, undoing mistakes, pull requests, open-source contributions, and interview prep.",
    duration: "15 hours",
    level: "Beginner to Industry-Ready",
    days: 15,
    badge: "New",
    icon: "git",
    modules: [
      {
        id: "git-m1",
        title: "15 Days of Git & GitHub",
        lessons: [
          {
            id: "git-m1-l1",
            title: "15 Days of Git & GitHub",
            duration: "15 Days",
            overview:
              "Complete 15-day Git & GitHub course in simple Tenglish — from your first commit to branches, merge conflicts, pull requests, open source, and interview prep.",
            overviewUrl: "/courses/git/15_days_git_tenglish.md",
            resources: [
              { name: "Learn Git Branching (Interactive)", url: "https://learngitbranching.js.org/" },
              { name: "Pro Git Book (Free Official Guide)", url: "https://git-scm.com/book/en/v2" },
              { name: "GitHub Skills (Hands-on Courses)", url: "https://skills.github.com/" }
            ]
          }
        ]
      }
    ]
  }
];

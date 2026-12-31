import type { CourseActivities } from "./types";
import { python } from "./python";
import { sql } from "./sql";
import { advancedSql } from "./advancedSql";
import { git } from "./git";

/** Quizzes and checked practice for each course, by course id and then day number. */
export const activities: Record<string, CourseActivities> = { "7": python, "4": sql, "5": advancedSql, "6": git };

"use client";

import { createContext } from "react";
import type { FileMaker } from "@/lib/pythonRunner";

/** What the interactive parts of a lesson need to know about the page they are on. */
export const LessonContext = createContext<{ courseId: number; makers: FileMaker[] }>({ courseId: 0, makers: [] });

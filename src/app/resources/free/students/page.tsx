import type { Metadata } from "next";
import StudentToolsClient from "@/components/StudentToolsClient";

export const metadata: Metadata = {
  title: "Free Student Tools & Software — Engineerudu",
  description:
    "Verified directory of free pro tools for engineering students (Figma, JetBrains, AutoCAD, GitHub Student Pack, Azure, Altium, Ansys) with direct claim links.",
  openGraph: {
    title: "Free Student Tools & Software — Engineerudu",
    description:
      "Claim official free student access to Figma, JetBrains, AutoCAD, GitHub Student Pack, Azure and more using your college email or student ID.",
  },
};

export default function FreeStudentToolsPage() {
  return <StudentToolsClient />;
}

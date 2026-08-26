import type { RoadmapPhase } from "./types";

/**
 * Recommended placement prep order.
 * estimatedWeeks is a starting point — edit values here without touching UI.
 */
export const PLACEMENT_ROADMAP: RoadmapPhase[] = [
  {
    id: "phase-1",
    phase: 1,
    title: "Programming Fundamentals",
    description: "Get fluent in one language (Java, C++, or Python) and core syntax, I/O, and debugging.",
    estimatedWeeks: 2,
    subjectIds: ["programming-languages"],
  },
  {
    id: "phase-2",
    phase: 2,
    title: "DSA",
    description: "Build the problem-solving base used in online assessments and coding rounds.",
    estimatedWeeks: 8,
    subjectIds: ["dsa"],
  },
  {
    id: "phase-3",
    phase: 3,
    title: "OOP",
    description: "Cover language-level OOP and design questions common in interviews.",
    estimatedWeeks: 2,
    subjectIds: ["oop"],
  },
  {
    id: "phase-4",
    phase: 4,
    title: "DBMS + SQL",
    description: "Theory plus hands-on queries for both interviews and take-home assessments.",
    estimatedWeeks: 3,
    subjectIds: ["dbms", "sql"],
  },
  {
    id: "phase-5",
    phase: 5,
    title: "Operating Systems",
    description: "Processes, memory, and concurrency — high-frequency core CS round topics.",
    estimatedWeeks: 3,
    subjectIds: ["operating-systems"],
  },
  {
    id: "phase-6",
    phase: 6,
    title: "Computer Networks",
    description: "HTTP, TCP/IP, and “what happens when you enter a URL” style questions.",
    estimatedWeeks: 2,
    subjectIds: ["computer-networks"],
  },
  {
    id: "phase-7",
    phase: 7,
    title: "Computer Organization",
    description: "Cache, pipelining, and number systems for companies that probe hardware-aware CS.",
    estimatedWeeks: 2,
    subjectIds: ["computer-organization"],
  },
  {
    id: "phase-8",
    phase: 8,
    title: "System Design",
    description: "High-level design for internships (light) and SDE-1/SDE-2 product-company rounds.",
    estimatedWeeks: 3,
    subjectIds: ["system-design"],
  },
  {
    id: "phase-9",
    phase: 9,
    title: "Mock Interviews",
    description: "Timed DSA, core CS oral rounds, and behavioral practice with peers.",
    estimatedWeeks: 2,
    subjectIds: [],
  },
  {
    id: "phase-10",
    phase: 10,
    title: "Company-Specific Preparation",
    description: "OA patterns, past questions, and role-weighted subjects for your target companies.",
    estimatedWeeks: 3,
    subjectIds: ["git-github", "software-testing", "aptitude"],
  },
];

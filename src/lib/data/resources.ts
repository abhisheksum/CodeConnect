export interface Resource {
  id: string;
  title: string;
  category: "dsa" | "cs" | "aptitude" | "interview";
  difficulty: "Easy" | "Medium" | "Hard";
  desc: string;
  url: string | null;
}

export const resources: Resource[] = [
  { id: "grokking-coding-interview", title: "Grokking the Coding Interview", category: "dsa", difficulty: "Medium", desc: "Comprehensive guide to algorithmic patterns.", url: null },
  { id: "cs50", title: "CS50: Introduction to Computer Science", category: "cs", difficulty: "Easy", desc: "Harvard's famous intro to CS course.", url: "https://cs50.harvard.edu/x/" },
  { id: "quantitative-aptitude-formulas", title: "Quantitative Aptitude Formulas", category: "aptitude", difficulty: "Easy", desc: "Cheat sheet for common quant problems.", url: null },
  { id: "system-design-primer", title: "System Design Primer", category: "cs", difficulty: "Hard", desc: "Learn how to design large-scale systems.", url: "https://github.com/donnemartin/system-design-primer" },
  { id: "behavioral-interview-questions", title: "Behavioral Interview Questions", category: "interview", difficulty: "Medium", desc: "STAR method guide and common questions.", url: null },
  { id: "neetcode-150", title: "NeetCode 150", category: "dsa", difficulty: "Medium", desc: "Curated list of LeetCode problems.", url: "https://neetcode.io/" },
];
import type { Subject, Topic } from "./types";
import { makeTopic, placeholderResource } from "./helpers";

const questions: Record<string, string[]> = {
  dsa: ["How do you choose between an array, hash map, and tree?", "Explain the time and space complexity of binary search.", "When is dynamic programming a good fit?"],
  oop: ["Explain encapsulation, inheritance, polymorphism, and abstraction.", "Interface vs abstract class?", "Composition vs inheritance?"],
  dbms: ["What is normalization?", "DELETE vs DROP vs TRUNCATE?", "Explain ACID properties.", "What is an index?", "Explain different types of joins.", "Primary key vs candidate key?"],
  "operating-systems": ["Process vs thread?", "What is deadlock and what are its four conditions?", "What is virtual memory?", "Paging vs segmentation?", "What is context switching?"],
  "computer-networks": ["OSI vs TCP/IP?", "TCP vs UDP?", "What happens when you enter a URL?", "HTTP vs HTTPS?", "Explain the TCP three-way handshake."],
  sql: ["How do joins work?", "What is a correlated subquery?", "How would you optimize a slow query?"],
  "system-design": ["How would you design a URL shortener?", "How do you choose a database for a new service?", "Explain horizontal scaling and caching."],
};

const topicDetails: Record<string, string[]> = {
  dsa: ["Arrays", "Strings", "Linked Lists", "Stack and Queue", "Trees", "Graphs", "Hashing", "Recursion", "Searching", "Sorting", "Greedy", "Dynamic Programming"],
  oop: ["Classes and Objects", "Encapsulation", "Inheritance", "Polymorphism", "Abstraction", "Interfaces", "SOLID Principles", "Design Patterns"],
  dbms: ["DBMS Basics", "ER Model", "Relational Model", "Keys", "Normalization", "SQL", "Transactions", "ACID Properties", "Concurrency Control", "Indexing", "Joins", "Views", "Stored Procedures", "Triggers", "Query Optimization"],
  "operating-systems": ["OS Basics", "Processes", "Threads", "CPU Scheduling", "Process Synchronization", "Deadlocks", "Memory Management", "Virtual Memory", "File Systems", "I/O Management", "Linux Basics"],
  "computer-networks": ["Network Basics", "OSI Model", "TCP/IP", "IP Addressing", "DNS", "HTTP and HTTPS", "TCP vs UDP", "Three-way Handshake", "Routing", "Network Security"],
  "computer-organization": ["Number Systems", "Digital Logic", "CPU Organization", "Instruction Set Architecture", "Pipelining", "Memory Hierarchy", "Cache Memory", "I/O Organization"],
  "software-engineering": ["SDLC", "Agile and Scrum", "Requirements", "Design Principles", "Version Control", "Code Reviews", "CI/CD", "Maintenance"],
  sql: ["SELECT and Filtering", "Joins", "Aggregation", "Subqueries", "Window Functions", "Indexes", "Transactions", "Query Optimization"],
  "system-design": ["Requirements and Estimation", "API Design", "Databases", "Caching", "Load Balancing", "Queues and Streams", "Availability", "Observability"],
  "theory-of-computation": ["Sets and Relations", "Finite Automata", "Regular Expressions", "Context-free Grammars", "Pushdown Automata", "Turing Machines", "Decidability"],
  "compiler-design": ["Compiler Phases", "Lexical Analysis", "Parsing", "Semantic Analysis", "Intermediate Code", "Optimization", "Code Generation"],
  "discrete-mathematics": ["Logic", "Proofs", "Sets", "Relations", "Combinatorics", "Graph Theory", "Probability"],
  "web-technologies": ["HTML and CSS", "JavaScript", "Browser Basics", "HTTP APIs", "Frontend Architecture", "Accessibility", "Web Performance", "Security Basics"],
  "computer-security": ["Security Principles", "Authentication", "Authorization", "Cryptography", "Network Security", "Web Vulnerabilities", "Secure Development"],
  "cloud-computing": ["Cloud Models", "Compute", "Storage", "Networking", "Containers", "Serverless", "Monitoring", "Cost and Reliability"],
  "distributed-systems": ["Distributed System Basics", "Replication", "Partitioning", "Consistency", "Consensus", "Queues", "Fault Tolerance", "Distributed Transactions"],
  "git-github": ["Repositories", "Branches", "Commits", "Merging", "Rebasing", "Pull Requests", "Actions", "Collaboration"],
  aptitude: ["Percentages", "Ratios", "Averages", "Time and Work", "Permutations", "Data Interpretation", "Logical Puzzles"],
  "programming-languages": ["Types and Memory", "Control Flow", "Functions", "Collections", "Exceptions", "Concurrency", "Language Trade-offs"],
  "software-testing": ["Testing Fundamentals", "Unit Testing", "Integration Testing", "System Testing", "Test Design", "Automation", "CI Testing", "Debugging"],
};

type Priority = "tier1" | "tier2" | "tier3";
type Level = "Easy" | "Medium" | "Hard";
const meta: Record<string, [string, string, Priority, Level, string]> = {
  dsa: ["Data Structures & Algorithms", "Build the problem-solving skill used in online assessments and coding rounds.", "tier1", "Hard", "8–10 weeks"], oop: ["Object-Oriented Programming", "Model maintainable software and answer design questions with confidence.", "tier1", "Medium", "2 weeks"], dbms: ["Database Management Systems", "Master data modeling and transaction concepts asked in core CS rounds.", "tier1", "Medium", "2–3 weeks"], "operating-systems": ["Operating Systems", "Understand processes, memory, concurrency, and Linux fundamentals.", "tier1", "Hard", "3 weeks"], "computer-networks": ["Computer Networks", "Prepare for practical networking questions from browser to backend.", "tier1", "Medium", "2 weeks"], "computer-organization": ["Computer Organization & Architecture", "Learn hardware-aware concepts that strengthen systems fundamentals.", "tier2", "Hard", "2 weeks"], "software-engineering": ["Software Engineering", "Turn engineering process and delivery knowledge into interview answers.", "tier2", "Easy", "1 week"], sql: ["SQL", "Practice query patterns used in OAs, interviews, and data roles.", "tier1", "Medium", "2 weeks"], "system-design": ["System Design", "Move from requirements to scalable, observable service designs.", "tier2", "Hard", "3 weeks"], "theory-of-computation": ["Theory of Computation", "Review formal models and complexity ideas behind computation.", "tier3", "Hard", "1 week"], "compiler-design": ["Compiler Design", "Understand how source code becomes executable instructions.", "tier3", "Hard", "1–2 weeks"], "discrete-mathematics": ["Discrete Mathematics", "Sharpen the logic, counting, and graph reasoning behind algorithms.", "tier3", "Medium", "1 week"], "web-technologies": ["Web Technologies", "Prepare for frontend and full-stack questions across the browser stack.", "tier3", "Medium", "2 weeks"], "computer-security": ["Computer Security / Cyber Security", "Build security awareness for application and infrastructure roles.", "tier3", "Hard", "2 weeks"], "cloud-computing": ["Cloud Computing", "Learn the primitives behind modern deployable applications.", "tier3", "Medium", "2 weeks"], "distributed-systems": ["Distributed Systems", "Reason about scale, consistency, and failure across machines.", "tier3", "Hard", "2–3 weeks"], "git-github": ["Git & GitHub", "Build collaboration habits expected on real engineering teams.", "tier2", "Easy", "3–5 days"], aptitude: ["Aptitude & Logical Reasoning", "Improve speed and accuracy for company screening tests.", "tier3", "Medium", "2 weeks"], "programming-languages": ["Programming Languages", "Choose and use one language deeply while comparing trade-offs.", "tier2", "Medium", "2 weeks"], "software-testing": ["Software Testing", "Learn how quality is designed, automated, and defended in interviews.", "tier2", "Medium", "1 week"],
};

function buildTopics(id: string, name: string): Topic[] {
  return (topicDetails[id] ?? ["Foundations", "Core Concepts", "Interview Practice"]).map((topicName, index) => makeTopic({
    id: `${id}-${index + 1}`, name: topicName,
    explanation: `${topicName} fundamentals for ${name.toLowerCase()} placement preparation.`,
    concepts: [`${topicName} terminology`, `Common ${topicName.toLowerCase()} patterns`, "Trade-offs and practical use"],
    interviewQuestions: questions[id]?.slice(0, 2) ?? [`Explain the key ideas in ${topicName}.`, `Where would you use ${topicName} in production?`],
    practiceQuestions: [`Solve a beginner ${topicName.toLowerCase()} exercise.`, `Explain your approach and its complexity.`],
    resources: [placeholderResource({ title: `${topicName} interview notes`, type: "article", subject: name, topic: topicName, difficulty: meta[id][3], description: "Add a trusted resource link here when curated." })],
  }));
}

export const SUBJECTS: Subject[] = Object.entries(meta).map(([id, [name, description, priority, difficulty, estimatedTime]]) => ({
  id, name, slug: id, shortName: name.replace("Computer ", "").replace(" & GitHub", ""), description, category: priority === "tier1" ? "Core CS" : priority === "tier2" ? "Engineering" : "Role dependent", priority, difficulty, estimatedTime,
  topics: buildTopics(id, name), interviewQuestions: questions[id] ?? [`What are the most important ${name.toLowerCase()} concepts for placements?`, `How would you apply ${name.toLowerCase()} in a real project?`], resources: [],
}));

export const SUBJECT_BY_SLUG = Object.fromEntries(SUBJECTS.map((subject) => [subject.slug, subject])) as Record<string, Subject>;
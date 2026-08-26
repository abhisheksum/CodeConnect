export type PlacementPriority = "tier1" | "tier2" | "tier3";
export type Difficulty = "Easy" | "Medium" | "Hard";
export type ResourceType = "article" | "video" | "course" | "docs" | "practice";

export type RoleId =
  | "sde"
  | "frontend"
  | "backend"
  | "fullstack"
  | "data-engineer"
  | "cloud-engineer"
  | "devops";

export interface LearningResource {
  title: string;
  type: ResourceType;
  subject: string;
  topic?: string;
  difficulty: Difficulty;
  description: string;
  /** Populate later. Never a fabricated URL. */
  url: string | null;
}

export interface Topic {
  id: string;
  name: string;
  explanation: string;
  concepts: string[];
  interviewQuestions: string[];
  practiceQuestions: string[];
  resources: LearningResource[];
}

export interface Subject {
  id: string;
  name: string;
  slug: string;
  shortName: string;
  description: string;
  category: string;
  priority: PlacementPriority;
  difficulty: Difficulty;
  estimatedTime: string;
  topics: Topic[];
  interviewQuestions: string[];
  resources: LearningResource[];
}

export interface RolePrep {
  id: RoleId;
  name: string;
  description: string;
  recommendations: {
    subjectId: string;
    stars: 1 | 2 | 3 | 4 | 5;
  }[];
}

export interface RoadmapPhase {
  id: string;
  phase: number;
  title: string;
  description: string;
  estimatedWeeks: number;
  subjectIds: string[];
}

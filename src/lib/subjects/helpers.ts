import type { Difficulty, LearningResource, Topic } from "./types";

export function makeTopic(input: {
  id: string;
  name: string;
  explanation: string;
  concepts: string[];
  interviewQuestions: string[];
  practiceQuestions: string[];
  resources?: LearningResource[];
}): Topic {
  return {
    ...input,
    resources: input.resources ?? [],
  };
}

export function placeholderResource(input: {
  title: string;
  type: LearningResource["type"];
  subject: string;
  topic?: string;
  difficulty: Difficulty;
  description: string;
}): LearningResource {
  return { ...input, url: null };
}

export interface Challenge {
  id: string;
  title: string;
  description?: string;
  difficulty: "Easy" | "Medium" | "Hard";
  topic: string;
  participants: number;
  url: string | null;
}

export const challenges: Challenge[] = [
  {
    id: "reverse-array",
    title: "Reverse an Array in-place",
    description: "Write a function that reverses a string. The input string is given as an array of characters. You must do this by modifying the input array in-place with O(1) extra memory.",
    difficulty: "Easy",
    topic: "Arrays",
    participants: 128,
    url: null,
  },
  { id: "valid-parentheses", title: "Valid Parentheses", difficulty: "Easy", topic: "Stack", participants: 245, url: "https://leetcode.com/problems/valid-parentheses/" },
  { id: "merge-k-sorted-lists", title: "Merge K Sorted Lists", difficulty: "Hard", topic: "Linked List", participants: 89, url: "https://leetcode.com/problems/merge-k-sorted-lists/" },
  { id: "longest-substring-without-repeating-characters", title: "Longest Substring Without Repeating Characters", difficulty: "Medium", topic: "Sliding Window", participants: 190, url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
];
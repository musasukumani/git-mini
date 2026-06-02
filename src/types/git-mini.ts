export type IssueStatus = "open" | "closed";
export type PullRequestStatus = "open" | "merged" | "draft";
export type CheckStatus = "passing" | "failing" | "pending";
export type SortMode = "stars" | "updated" | "issues";

export interface UserProfile {
  id: string;
  name: string;
  handle: string;
  role: string;
  location: string;
  bio: string;
  followers: number;
  following: number;
  skills: Skill[];
  pinnedRepoIds: string[];
}

export interface Skill {
  name: string;
  level: "core" | "comfortable" | "learning";
}

export interface Contributor {
  id: string;
  name: string;
  handle: string;
  role: string;
}

export interface Repository {
  id: string;
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  openIssues: number;
  updatedAt: string;
  readme: string;
  topics: string[];
  contributorIds: string[];
  files: RepositoryFile[];
}

export interface RepositoryFile {
  path: string;
  type: "file" | "folder";
  language?: string;
  size?: string;
  updatedAt: string;
  message: string;
  content?: string;
}

export interface Issue {
  id: string;
  repoId: string;
  title: string;
  status: IssueStatus;
  labels: string[];
  author: string;
  createdAt: string;
  comments: number;
}

export interface PullRequest {
  id: string;
  repoId: string;
  title: string;
  status: PullRequestStatus;
  sourceBranch: string;
  targetBranch: string;
  reviewer: string;
  checks: CheckStatus;
  createdAt: string;
}

export interface ActivityEvent {
  id: string;
  repoId: string;
  actor: string;
  action: string;
  createdAt: string;
}

export interface RepositoryFilters {
  query: string;
  language: string;
}

export interface IssueFilters {
  status: IssueStatus | "all";
  label: string;
}

import type { ActivityEvent, Contributor, Issue, PullRequest, Repository, UserProfile } from "@/types/git-mini";

export const profile: UserProfile = {
  id: "u1",
  name: "Musa Sukumani",
  handle: "musa-dev",
  role: "Frontend Developer",
  location: "Johannesburg, South Africa",
  bio: "Building practical, accessible frontend tools with React and TypeScript.",
  followers: 128,
  following: 42,
  pinnedRepoIds: ["repo-dashboard", "repo-api-kit", "repo-design-system"],
  skills: [
    { name: "React", level: "core" },
    { name: "TypeScript", level: "core" },
    { name: "Next.js", level: "comfortable" },
    { name: "Accessibility", level: "comfortable" },
    { name: "Testing", level: "learning" }
  ]
};

export const contributors: Contributor[] = [
  { id: "u1", name: "Musa Sukumani", handle: "musa-dev", role: "Frontend" },
  { id: "u2", name: "Ari Chen", handle: "ari-ui", role: "Design Systems" },
  { id: "u3", name: "Sam Rivera", handle: "sam-qa", role: "QA" }
];

export const repositories: Repository[] = [
  {
    id: "repo-dashboard",
    name: "dashboard-kit",
    description: "Reusable dashboard components for product teams.",
    language: "TypeScript",
    stars: 312,
    forks: 38,
    openIssues: 8,
    updatedAt: "2026-05-30",
    readme: "Dashboard Kit provides reusable cards, filters, and status views for internal tools.",
    topics: ["react", "dashboard", "accessibility"],
    contributorIds: ["u1", "u2"]
  },
  {
    id: "repo-api-kit",
    name: "mock-api-workbench",
    description: "Mock API states for frontend workflows.",
    language: "JavaScript",
    stars: 184,
    forks: 21,
    openIssues: 5,
    updatedAt: "2026-05-26",
    readme: "Mock API Workbench helps frontend developers design loading, empty, and error states.",
    topics: ["mock-data", "frontend", "testing"],
    contributorIds: ["u1", "u3"]
  },
  {
    id: "repo-design-system",
    name: "signal-ui",
    description: "A compact component system for developer tools.",
    language: "CSS",
    stars: 427,
    forks: 56,
    openIssues: 3,
    updatedAt: "2026-05-29",
    readme: "Signal UI focuses on dense, readable layouts, badges, forms, and keyboard-friendly controls.",
    topics: ["css", "components", "design-system"],
    contributorIds: ["u1", "u2", "u3"]
  }
];

export const issues: Issue[] = [
  {
    id: "issue-1",
    repoId: "repo-dashboard",
    title: "Improve table focus states",
    status: "open",
    labels: ["accessibility"],
    author: "Ari",
    createdAt: "2026-05-24",
    comments: 6
  },
  {
    id: "issue-2",
    repoId: "repo-api-kit",
    title: "Add delayed response preset",
    status: "open",
    labels: ["enhancement"],
    author: "Sam",
    createdAt: "2026-05-25",
    comments: 2
  },
  {
    id: "issue-3",
    repoId: "repo-design-system",
    title: "Document badge contrast rules",
    status: "closed",
    labels: ["documentation"],
    author: "Musa",
    createdAt: "2026-05-18",
    comments: 4
  }
];

export const pullRequests: PullRequest[] = [
  {
    id: "pr-1",
    repoId: "repo-dashboard",
    title: "Add responsive stat grid",
    status: "open",
    sourceBranch: "feature/stat-grid",
    targetBranch: "main",
    reviewer: "Ari",
    checks: "passing",
    createdAt: "2026-05-27"
  },
  {
    id: "pr-2",
    repoId: "repo-api-kit",
    title: "Mock error response editor",
    status: "draft",
    sourceBranch: "feature/error-editor",
    targetBranch: "main",
    reviewer: "Sam",
    checks: "pending",
    createdAt: "2026-05-28"
  },
  {
    id: "pr-3",
    repoId: "repo-design-system",
    title: "Tighten badge spacing",
    status: "merged",
    sourceBranch: "fix/badge-spacing",
    targetBranch: "main",
    reviewer: "Musa",
    checks: "passing",
    createdAt: "2026-05-22"
  }
];

export const activity: ActivityEvent[] = [
  { id: "act-1", repoId: "repo-dashboard", actor: "Musa", action: "reviewed a pull request", createdAt: "2026-05-30" },
  { id: "act-2", repoId: "repo-design-system", actor: "Ari", action: "closed an accessibility issue", createdAt: "2026-05-29" },
  { id: "act-3", repoId: "repo-api-kit", actor: "Sam", action: "opened a bug report", createdAt: "2026-05-28" }
];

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
    contributorIds: ["u1", "u2"],
    files: [
      {
        path: "src",
        type: "folder",
        updatedAt: "2026-05-30",
        message: "Add responsive dashboard widgets"
      },
      {
        path: "src/components/StatGrid.tsx",
        type: "file",
        language: "TypeScript",
        size: "2.4 KB",
        updatedAt: "2026-05-30",
        message: "Add responsive stat grid",
        content: `import type { ReactNode } from "react";

type Stat = {
  label: string;
  value: string | number;
  helper: string;
  icon?: ReactNode;
};

export function StatGrid({ stats }: { stats: Stat[] }) {
  return (
    <section className="stat-grid" aria-label="Dashboard metrics">
      {stats.map((stat) => (
        <article key={stat.label} className="stat-card">
          <div className="stat-card-header">
            <span>{stat.label}</span>
            {stat.icon}
          </div>
          <strong>{stat.value}</strong>
          <p>{stat.helper}</p>
        </article>
      ))}
    </section>
  );
}`
      },
      {
        path: "src/lib/sort-dashboard.ts",
        type: "file",
        language: "TypeScript",
        size: "1.1 KB",
        updatedAt: "2026-05-29",
        message: "Extract dashboard sorting helpers",
        content: `export type DashboardSortMode = "updated" | "priority" | "status";

export function sortDashboardItems<T extends { updatedAt: string; priority: number }>(
  items: T[],
  mode: DashboardSortMode
) {
  return [...items].sort((first, second) => {
    if (mode === "priority") return second.priority - first.priority;
    return new Date(second.updatedAt).getTime() - new Date(first.updatedAt).getTime();
  });
}`
      },
      {
        path: "README.md",
        type: "file",
        language: "Markdown",
        size: "920 B",
        updatedAt: "2026-05-28",
        message: "Document dashboard components",
        content: `# Dashboard Kit

Reusable dashboard components for internal tools.

- Responsive stat cards
- Accessible status lists
- Filter-friendly data helpers
- Compact product UI layouts`
      }
    ]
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
    contributorIds: ["u1", "u3"],
    files: [
      {
        path: "src",
        type: "folder",
        updatedAt: "2026-05-26",
        message: "Add response preset editor"
      },
      {
        path: "src/mock-server.js",
        type: "file",
        language: "JavaScript",
        size: "1.8 KB",
        updatedAt: "2026-05-26",
        message: "Add delayed response preset",
        content: `const presets = new Map();

export function registerPreset(name, resolver) {
  presets.set(name, resolver);
}

export async function resolvePreset(name, context = {}) {
  const preset = presets.get(name);

  if (!preset) {
    throw new Error(\`Unknown preset: \${name}\`);
  }

  const delay = context.delayMs ?? 240;
  await new Promise((resolve) => setTimeout(resolve, delay));

  return preset(context);
}`
      },
      {
        path: "src/states/loading-state.js",
        type: "file",
        language: "JavaScript",
        size: "1.0 KB",
        updatedAt: "2026-05-25",
        message: "Model loading and empty states",
        content: `export function createLoadingState(label) {
  return {
    status: "loading",
    label,
    startedAt: new Date().toISOString()
  };
}

export function createEmptyState(message) {
  return {
    status: "empty",
    message,
    results: []
  };
}`
      },
      {
        path: "package.json",
        type: "file",
        language: "JSON",
        size: "612 B",
        updatedAt: "2026-05-23",
        message: "Add package scripts",
        content: `{
  "name": "mock-api-workbench",
  "version": "0.2.0",
  "type": "module",
  "scripts": {
    "dev": "node src/mock-server.js",
    "test": "node --test"
  }
}`
      }
    ]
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
    contributorIds: ["u1", "u2", "u3"],
    files: [
      {
        path: "src",
        type: "folder",
        updatedAt: "2026-05-29",
        message: "Refine component primitives"
      },
      {
        path: "src/styles/tokens.css",
        type: "file",
        language: "CSS",
        size: "1.6 KB",
        updatedAt: "2026-05-29",
        message: "Tighten badge spacing",
        content: `:root {
  --signal-canvas: #0d1117;
  --signal-panel: #161b22;
  --signal-border: #30363d;
  --signal-text: #f0f6fc;
  --signal-muted: #8b949e;
  --signal-accent: #58a6ff;
  --signal-radius: 6px;
}

.signal-card {
  border: 1px solid var(--signal-border);
  border-radius: var(--signal-radius);
  background: var(--signal-panel);
}`
      },
      {
        path: "src/components/Badge.css",
        type: "file",
        language: "CSS",
        size: "840 B",
        updatedAt: "2026-05-28",
        message: "Document badge contrast rules",
        content: `.badge {
  display: inline-flex;
  align-items: center;
  min-height: 20px;
  border-radius: 999px;
  padding: 0 7px;
  font-size: 12px;
  font-weight: 500;
}

.badge-info {
  background: rgba(56, 139, 253, 0.16);
  color: #58a6ff;
}`
      },
      {
        path: "docs/accessibility.md",
        type: "file",
        language: "Markdown",
        size: "1.2 KB",
        updatedAt: "2026-05-24",
        message: "Add keyboard guidance",
        content: `# Accessibility

Signal UI components must support keyboard navigation, visible focus states,
semantic labels, and sufficient contrast in light and dark themes.`
      }
    ]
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

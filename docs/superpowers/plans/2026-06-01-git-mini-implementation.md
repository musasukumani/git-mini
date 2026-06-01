# Git Mini Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Git Mini as a polished React + Next.js frontend dashboard with typed mock data, real App Router pages, reusable UI components, client-side filtering, mock issue creation, responsive styling, verification, and documentation.

**Architecture:** Use a manual Next.js App Router scaffold so the project remains compact and understandable. Server components own page composition; client components own filters, tabs, and mock issue state; pure helper functions handle sorting and filtering so they can be tested directly.

**Tech Stack:** Next.js, React, TypeScript, CSS Modules/global CSS, Vitest, Testing Library, local TypeScript mock data.

---

## Scope Check

The approved spec describes one frontend application with six related screens. It does not need to be split into separate projects. The implementation should be delivered as one coherent Next.js app, with frequent commits after stable vertical slices.

## File Structure

Create or modify these files:

- `package.json`: scripts and dependencies for Next.js, React, TypeScript, linting, and tests.
- `next.config.mjs`: minimal Next.js configuration.
- `tsconfig.json`: TypeScript settings for Next.js.
- `vitest.config.ts`: Vitest configuration using jsdom for component tests.
- `next-env.d.ts`: Next.js generated type references.
- `app/layout.tsx`: root HTML shell, metadata, and shared app layout.
- `app/page.tsx`: dashboard route.
- `app/repositories/page.tsx`: repository list route.
- `app/repositories/[repoId]/page.tsx`: repository detail route.
- `app/issues/page.tsx`: issues route.
- `app/pull-requests/page.tsx`: pull requests route.
- `app/profile/page.tsx`: profile route.
- `app/not-found.tsx`: friendly missing route state.
- `app/globals.css`: design system tokens, reset, responsive layout, and all app styling.
- `src/types/git-mini.ts`: core TypeScript interfaces and union types.
- `src/data/mock-data.ts`: typed mock profile, repositories, issues, pull requests, contributors, activity, and skills.
- `src/lib/repository-utils.ts`: repository search, language filtering, and sorting helpers.
- `src/lib/issue-utils.ts`: issue filtering and issue creation helpers.
- `src/lib/pull-request-utils.ts`: pull request grouping and status helpers.
- `src/components/ui/Button.tsx`: reusable button/link component.
- `src/components/ui/Badge.tsx`: reusable status and label badge.
- `src/components/ui/Card.tsx`: reusable card wrapper.
- `src/components/ui/EmptyState.tsx`: reusable empty/error panel.
- `src/components/ui/PageHeader.tsx`: reusable page heading.
- `src/components/ui/SearchInput.tsx`: labeled search input.
- `src/components/ui/StatCard.tsx`: compact metric card.
- `src/components/ui/StatusDot.tsx`: compact state marker.
- `src/components/layout/AppShell.tsx`: header, navigation, and main content shell.
- `src/components/repositories/RepoCard.tsx`: repository summary card.
- `src/components/repositories/RepositoryBrowser.tsx`: client-side search/filter/sort view.
- `src/components/repositories/RepositoryDetail.tsx`: repository detail composition.
- `src/components/issues/IssueList.tsx`: issue list rendering.
- `src/components/issues/IssueWorkspace.tsx`: client-side issue filters and creation form.
- `src/components/pull-requests/PullRequestList.tsx`: pull request status list.
- `src/components/profile/ContributionGrid.tsx`: contribution-style activity grid.
- `src/components/dashboard/DashboardOverview.tsx`: dashboard composition.
- `src/lib/__tests__/repository-utils.test.ts`: repository helper tests.
- `src/lib/__tests__/issue-utils.test.ts`: issue helper tests.
- `src/components/issues/__tests__/IssueWorkspace.test.tsx`: mock issue creation component test.
- `README.md`: project purpose, setup, feature list, skills demonstrated, and future tests.

## Task 1: Scaffold Next.js Project

**Files:**
- Create: `package.json`
- Create: `next.config.mjs`
- Create: `tsconfig.json`
- Create: `vitest.config.ts`
- Create: `next-env.d.ts`
- Create: `app/layout.tsx`
- Create: `app/page.tsx`
- Create: `app/globals.css`
- Modify: `.gitignore`

- [ ] **Step 1: Create package metadata and scripts**

Create `package.json`:

```json
{
  "name": "git-mini",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.0",
    "@testing-library/react": "^16.1.0",
    "@testing-library/user-event": "^14.5.0",
    "@types/node": "^22.10.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "eslint": "^9.17.0",
    "eslint-config-next": "^15.0.0",
    "jsdom": "^25.0.0",
    "typescript": "^5.7.0",
    "vitest": "^2.1.0"
  }
}
```

- [ ] **Step 2: Create Next and TypeScript config**

Create `next.config.mjs`:

```js
/** @type {import('next').NextConfig} */
const nextConfig = {};

export default nextConfig;
```

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

Create `next-env.d.ts`:

```ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />

// This file is required by Next.js and should not be edited by hand.
```

Create `vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"]
  },
  resolve: {
    alias: {
      "@": new URL("./src", import.meta.url).pathname
    }
  }
});
```

- [ ] **Step 3: Create minimal app shell**

Create `app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Git Mini",
  description: "A compact GitHub-inspired frontend dashboard built with Next.js."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

Create `app/page.tsx`:

```tsx
export default function HomePage() {
  return (
    <main className="app-main">
      <h1>Git Mini</h1>
      <p>A compact developer dashboard is being assembled.</p>
    </main>
  );
}
```

Create `app/globals.css`:

```css
:root {
  color-scheme: light;
  --bg: #f6f8fa;
  --surface: #ffffff;
  --text: #17202a;
  --muted: #667085;
  --border: #d8dee4;
  --accent: #0969da;
  --accent-strong: #0550ae;
  --success: #1a7f37;
  --warning: #9a6700;
  --danger: #cf222e;
  --radius: 8px;
  --shadow: 0 12px 28px rgba(16, 24, 40, 0.08);
  font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
}

a {
  color: inherit;
}

button,
input,
select,
textarea {
  font: inherit;
}

:focus-visible {
  outline: 3px solid rgba(9, 105, 218, 0.35);
  outline-offset: 2px;
}

.app-main {
  min-height: 100vh;
  padding: 32px;
}
```

- [ ] **Step 4: Install dependencies after user approval**

Run after explicit approval because the project currently has no installed packages:

```bash
npm install
```

Expected: `package-lock.json` and `node_modules/` are created.

- [ ] **Step 5: Verify the scaffold**

Run:

```bash
npm run typecheck
npm run build
```

Expected: both commands complete successfully.

- [ ] **Step 6: Commit scaffold**

```bash
git add package.json package-lock.json next.config.mjs tsconfig.json vitest.config.ts next-env.d.ts app .gitignore
git commit -m "chore: scaffold Next.js app"
```

## Task 2: Add Types, Mock Data, and Tested Helpers

**Files:**
- Create: `src/types/git-mini.ts`
- Create: `src/data/mock-data.ts`
- Create: `src/lib/repository-utils.ts`
- Create: `src/lib/issue-utils.ts`
- Create: `src/lib/pull-request-utils.ts`
- Create: `src/test/setup.ts`
- Create: `src/lib/__tests__/repository-utils.test.ts`
- Create: `src/lib/__tests__/issue-utils.test.ts`

- [ ] **Step 1: Write repository helper tests first**

Create `src/lib/__tests__/repository-utils.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import type { Repository } from "@/types/git-mini";
import { filterRepositories, sortRepositories } from "../repository-utils";

const repos: Repository[] = [
  {
    id: "alpha",
    name: "alpha-tools",
    description: "Internal tooling",
    language: "TypeScript",
    stars: 120,
    forks: 14,
    openIssues: 6,
    updatedAt: "2026-05-20",
    readme: "Alpha readme",
    topics: ["automation"],
    contributorIds: ["u1"]
  },
  {
    id: "beta",
    name: "beta-ui",
    description: "Design system",
    language: "CSS",
    stars: 240,
    forks: 20,
    openIssues: 2,
    updatedAt: "2026-05-28",
    readme: "Beta readme",
    topics: ["design"],
    contributorIds: ["u1", "u2"]
  }
];

describe("repository utilities", () => {
  it("filters repositories by search query and language", () => {
    expect(filterRepositories(repos, { query: "beta", language: "CSS" })).toEqual([repos[1]]);
  });

  it("sorts repositories by stars, updated date, and open issues", () => {
    expect(sortRepositories(repos, "stars")[0]?.id).toBe("beta");
    expect(sortRepositories(repos, "updated")[0]?.id).toBe("beta");
    expect(sortRepositories(repos, "issues")[0]?.id).toBe("alpha");
  });
});
```

- [ ] **Step 2: Run tests and verify they fail for missing modules**

Run:

```bash
npm test -- src/lib/__tests__/repository-utils.test.ts
```

Expected: FAIL because `@/types/git-mini` and `../repository-utils` do not exist yet.

- [ ] **Step 3: Write issue helper tests first**

Create `src/lib/__tests__/issue-utils.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import type { Issue } from "@/types/git-mini";
import { createIssue, filterIssues } from "../issue-utils";

const issues: Issue[] = [
  {
    id: "i1",
    repoId: "alpha",
    title: "Fix keyboard state",
    status: "open",
    labels: ["accessibility"],
    author: "Musa",
    createdAt: "2026-05-22",
    comments: 3
  },
  {
    id: "i2",
    repoId: "beta",
    title: "Archive old theme",
    status: "closed",
    labels: ["maintenance"],
    author: "Ari",
    createdAt: "2026-05-25",
    comments: 1
  }
];

describe("issue utilities", () => {
  it("filters issues by status and label", () => {
    expect(filterIssues(issues, { status: "open", label: "accessibility" })).toEqual([issues[0]]);
  });

  it("creates an open issue with a stable local id", () => {
    expect(createIssue({ title: "Improve empty states", repoId: "beta", label: "ux" }, 3)).toMatchObject({
      id: "local-3",
      title: "Improve empty states",
      repoId: "beta",
      status: "open",
      labels: ["ux"],
      comments: 0
    });
  });
});
```

- [ ] **Step 4: Run tests and verify they fail for missing modules**

Run:

```bash
npm test -- src/lib/__tests__/issue-utils.test.ts
```

Expected: FAIL because `@/types/git-mini` and `../issue-utils` do not exist yet.

- [ ] **Step 5: Create test setup**

Create `src/test/setup.ts`:

```ts
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 6: Create core types**

Create `src/types/git-mini.ts`:

```ts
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
```

- [ ] **Step 7: Create helper implementations**

Create `src/lib/repository-utils.ts`:

```ts
import type { Repository, RepositoryFilters, SortMode } from "@/types/git-mini";

export function filterRepositories(repositories: Repository[], filters: RepositoryFilters): Repository[] {
  const query = filters.query.trim().toLowerCase();

  return repositories.filter((repository) => {
    const matchesQuery =
      query.length === 0 ||
      repository.name.toLowerCase().includes(query) ||
      repository.description.toLowerCase().includes(query);
    const matchesLanguage = filters.language === "all" || repository.language === filters.language;

    return matchesQuery && matchesLanguage;
  });
}

export function sortRepositories(repositories: Repository[], sortMode: SortMode): Repository[] {
  return [...repositories].sort((a, b) => {
    if (sortMode === "stars") return b.stars - a.stars;
    if (sortMode === "issues") return b.openIssues - a.openIssues;
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });
}

export function getRepositoryLanguages(repositories: Repository[]): string[] {
  return Array.from(new Set(repositories.map((repository) => repository.language))).sort();
}
```

Create `src/lib/issue-utils.ts`:

```ts
import type { Issue, IssueFilters } from "@/types/git-mini";

export function filterIssues(issues: Issue[], filters: IssueFilters): Issue[] {
  return issues.filter((issue) => {
    const matchesStatus = filters.status === "all" || issue.status === filters.status;
    const matchesLabel = filters.label === "all" || issue.labels.includes(filters.label);

    return matchesStatus && matchesLabel;
  });
}

export function createIssue(
  input: { title: string; repoId: string; label: string },
  nextIndex: number
): Issue {
  return {
    id: `local-${nextIndex}`,
    repoId: input.repoId,
    title: input.title.trim(),
    status: "open",
    labels: [input.label],
    author: "You",
    createdAt: new Date().toISOString().slice(0, 10),
    comments: 0
  };
}

export function getIssueLabels(issues: Issue[]): string[] {
  return Array.from(new Set(issues.flatMap((issue) => issue.labels))).sort();
}
```

Create `src/lib/pull-request-utils.ts`:

```ts
import type { CheckStatus, PullRequest } from "@/types/git-mini";

export function getCheckLabel(checks: CheckStatus): string {
  if (checks === "passing") return "Checks passing";
  if (checks === "failing") return "Checks failing";
  return "Checks pending";
}

export function getOpenPullRequests(pullRequests: PullRequest[]): PullRequest[] {
  return pullRequests.filter((pullRequest) => pullRequest.status !== "merged");
}
```

- [ ] **Step 8: Create typed mock data**

Create `src/data/mock-data.ts` with at least:

```ts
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
  { id: "issue-1", repoId: "repo-dashboard", title: "Improve table focus states", status: "open", labels: ["accessibility"], author: "Ari", createdAt: "2026-05-24", comments: 6 },
  { id: "issue-2", repoId: "repo-api-kit", title: "Add delayed response preset", status: "open", labels: ["enhancement"], author: "Sam", createdAt: "2026-05-25", comments: 2 },
  { id: "issue-3", repoId: "repo-design-system", title: "Document badge contrast rules", status: "closed", labels: ["documentation"], author: "Musa", createdAt: "2026-05-18", comments: 4 }
];

export const pullRequests: PullRequest[] = [
  { id: "pr-1", repoId: "repo-dashboard", title: "Add responsive stat grid", status: "open", sourceBranch: "feature/stat-grid", targetBranch: "main", reviewer: "Ari", checks: "passing", createdAt: "2026-05-27" },
  { id: "pr-2", repoId: "repo-api-kit", title: "Mock error response editor", status: "draft", sourceBranch: "feature/error-editor", targetBranch: "main", reviewer: "Sam", checks: "pending", createdAt: "2026-05-28" },
  { id: "pr-3", repoId: "repo-design-system", title: "Tighten badge spacing", status: "merged", sourceBranch: "fix/badge-spacing", targetBranch: "main", reviewer: "Musa", checks: "passing", createdAt: "2026-05-22" }
];

export const activity: ActivityEvent[] = [
  { id: "act-1", repoId: "repo-dashboard", actor: "Musa", action: "reviewed a pull request", createdAt: "2026-05-30" },
  { id: "act-2", repoId: "repo-design-system", actor: "Ari", action: "closed an accessibility issue", createdAt: "2026-05-29" },
  { id: "act-3", repoId: "repo-api-kit", actor: "Sam", action: "opened a bug report", createdAt: "2026-05-28" }
];
```

- [ ] **Step 9: Run tests and typecheck**

Run:

```bash
npm test
npm run typecheck
```

Expected: tests pass and TypeScript reports no errors.

- [ ] **Step 10: Commit data and helpers**

```bash
git add src
git commit -m "feat: add typed Git Mini data model"
```

## Task 3: Build Reusable UI and Layout Components

**Files:**
- Create: `src/components/ui/Button.tsx`
- Create: `src/components/ui/Badge.tsx`
- Create: `src/components/ui/Card.tsx`
- Create: `src/components/ui/EmptyState.tsx`
- Create: `src/components/ui/PageHeader.tsx`
- Create: `src/components/ui/SearchInput.tsx`
- Create: `src/components/ui/StatCard.tsx`
- Create: `src/components/ui/StatusDot.tsx`
- Create: `src/components/layout/AppShell.tsx`
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Create UI primitives**

Create the UI files with these public APIs:

```tsx
// Button.tsx
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: never;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

type LinkButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

export function Button(props: ButtonProps | LinkButtonProps) {
  const variant = props.variant ?? "secondary";
  if ("href" in props && props.href) {
    return <Link className={`button button-${variant}`} href={props.href}>{props.children}</Link>;
  }
  const { children, variant: _variant, ...buttonProps } = props as ButtonProps;
  return <button className={`button button-${variant}`} {...buttonProps}>{children}</button>;
}
```

```tsx
// Badge.tsx
import type { ReactNode } from "react";

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "success" | "warning" | "danger" | "info" }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}
```

```tsx
// Card.tsx
import type { ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`card ${className}`.trim()}>{children}</section>;
}
```

```tsx
// EmptyState.tsx
export function EmptyState({ title, message }: { title: string; message: string }) {
  return (
    <div className="empty-state" role="status">
      <h2>{title}</h2>
      <p>{message}</p>
    </div>
  );
}
```

```tsx
// PageHeader.tsx
import type { ReactNode } from "react";

export function PageHeader({ title, description, actions }: { title: string; description: string; actions?: ReactNode }) {
  return (
    <div className="page-header">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {actions ? <div className="page-actions">{actions}</div> : null}
    </div>
  );
}
```

```tsx
// SearchInput.tsx
export function SearchInput({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (value: string) => void; placeholder: string }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />
    </label>
  );
}
```

```tsx
// StatCard.tsx
export function StatCard({ label, value, detail }: { label: string; value: string | number; detail: string }) {
  return (
    <article className="stat-card">
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{detail}</p>
    </article>
  );
}
```

```tsx
// StatusDot.tsx
export function StatusDot({ tone, label }: { tone: "success" | "warning" | "danger" | "neutral"; label: string }) {
  return <span className={`status-dot status-${tone}`} aria-label={label} title={label} />;
}
```

- [ ] **Step 2: Create shared app shell**

Create `src/components/layout/AppShell.tsx`:

```tsx
import Link from "next/link";
import type { ReactNode } from "react";

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/repositories", label: "Repositories" },
  { href: "/issues", label: "Issues" },
  { href: "/pull-requests", label: "Pull Requests" },
  { href: "/profile", label: "Profile" }
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <header className="app-header">
        <Link className="brand" href="/">Git Mini</Link>
        <nav aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </nav>
      </header>
      <main className="app-main">{children}</main>
    </div>
  );
}
```

Modify `app/layout.tsx` to wrap children:

```tsx
import { AppShell } from "@/components/layout/AppShell";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Git Mini",
  description: "A compact GitHub-inspired frontend dashboard built with Next.js."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Extend global CSS for primitives and layout**

Append styles to `app/globals.css` for `.app-shell`, `.app-header`, `.brand`, `.button`, `.badge`, `.card`, `.field`, `.stat-card`, `.status-dot`, `.page-header`, `.empty-state`, responsive grids, and mobile navigation. Keep cards at `8px` radius or less.

- [ ] **Step 4: Run verification**

Run:

```bash
npm run typecheck
npm run build
```

Expected: both commands pass.

- [ ] **Step 5: Commit UI shell**

```bash
git add app src/components
git commit -m "feat: add Git Mini app shell"
```

## Task 4: Build Dashboard, Repository Browser, and Repository Detail

**Files:**
- Create: `src/components/repositories/RepoCard.tsx`
- Create: `src/components/repositories/RepositoryBrowser.tsx`
- Create: `src/components/repositories/RepositoryDetail.tsx`
- Create: `src/components/dashboard/DashboardOverview.tsx`
- Modify: `app/page.tsx`
- Modify: `app/repositories/page.tsx`
- Modify: `app/repositories/[repoId]/page.tsx`
- Modify: `app/not-found.tsx`

- [ ] **Step 1: Build repository card and browser**

Create `RepoCard` with repository name, description, language badge, stars, forks, issues, updated date, and a detail link.

Create `RepositoryBrowser` as a client component:

```tsx
"use client";

import { useMemo, useState } from "react";
import type { Repository, SortMode } from "@/types/git-mini";
import { filterRepositories, getRepositoryLanguages, sortRepositories } from "@/lib/repository-utils";
import { EmptyState } from "@/components/ui/EmptyState";
import { SearchInput } from "@/components/ui/SearchInput";
import { RepoCard } from "./RepoCard";

export function RepositoryBrowser({ repositories }: { repositories: Repository[] }) {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("all");
  const [sortMode, setSortMode] = useState<SortMode>("updated");

  const languages = useMemo(() => getRepositoryLanguages(repositories), [repositories]);
  const visibleRepositories = useMemo(() => {
    return sortRepositories(filterRepositories(repositories, { query, language }), sortMode);
  }, [language, query, repositories, sortMode]);

  return (
    <section className="stack">
      <div className="toolbar" aria-label="Repository filters">
        <SearchInput label="Search repositories" value={query} onChange={setQuery} placeholder="Search by name or description" />
        <label className="field">
          <span>Language</span>
          <select value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="all">All languages</option>
            {languages.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label className="field">
          <span>Sort</span>
          <select value={sortMode} onChange={(event) => setSortMode(event.target.value as SortMode)}>
            <option value="updated">Updated</option>
            <option value="stars">Stars</option>
            <option value="issues">Open issues</option>
          </select>
        </label>
      </div>
      {visibleRepositories.length === 0 ? (
        <EmptyState title="No repositories found" message="Try a different search term or language filter." />
      ) : (
        <div className="repo-grid">{visibleRepositories.map((repository) => <RepoCard key={repository.id} repository={repository} />)}</div>
      )}
    </section>
  );
}
```

- [ ] **Step 2: Build repository routes**

Create `app/repositories/page.tsx` to render `PageHeader` and `RepositoryBrowser`.

Create `app/repositories/[repoId]/page.tsx` to find the selected repo by `params.repoId`, call `notFound()` if missing, and render `RepositoryDetail`.

Create `app/not-found.tsx` with an `EmptyState` and a link back to `/repositories`.

- [ ] **Step 3: Build dashboard route**

Create `DashboardOverview` with profile summary, stat cards, recent activity, open issues, pull request summaries, and pinned repositories. Update `app/page.tsx` to render it with typed mock data.

- [ ] **Step 4: Run verification**

Run:

```bash
npm run typecheck
npm run build
```

Expected: both commands pass.

- [ ] **Step 5: Commit dashboard and repositories**

```bash
git add app src/components src/lib src/data
git commit -m "feat: build dashboard and repositories"
```

## Task 5: Build Issues and Pull Requests

**Files:**
- Create: `src/components/issues/IssueList.tsx`
- Create: `src/components/issues/IssueWorkspace.tsx`
- Create: `src/components/issues/__tests__/IssueWorkspace.test.tsx`
- Create: `src/components/pull-requests/PullRequestList.tsx`
- Modify: `app/issues/page.tsx`
- Modify: `app/pull-requests/page.tsx`

- [ ] **Step 1: Write issue workspace component test first**

Create `src/components/issues/__tests__/IssueWorkspace.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { issues, repositories } from "@/data/mock-data";
import { IssueWorkspace } from "../IssueWorkspace";

describe("IssueWorkspace", () => {
  it("adds a locally created issue to the visible list", async () => {
    const user = userEvent.setup();
    render(<IssueWorkspace initialIssues={issues} repositories={repositories} />);

    await user.type(screen.getByLabelText(/issue title/i), "Improve repo cards");
    await user.selectOptions(screen.getByLabelText(/repository/i), "repo-dashboard");
    await user.selectOptions(screen.getByLabelText(/label/i), "enhancement");
    await user.click(screen.getByRole("button", { name: /create issue/i }));

    expect(screen.getByText("Improve repo cards")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test and verify it fails for missing component**

Run:

```bash
npm test -- src/components/issues/__tests__/IssueWorkspace.test.tsx
```

Expected: FAIL because `IssueWorkspace` does not exist yet.

- [ ] **Step 3: Implement issues UI**

Create `IssueList` to render title, status, labels, author, date, comments, and linked repository name.

Create `IssueWorkspace` as a client component with:

- `initialIssues` and `repositories` props.
- `useState` for created issues, status filter, label filter, title, repo id, and label.
- `useMemo` to merge initial and created issues, compute labels, and filter issues.
- A labeled form for title, repository, and label.
- Submit handler that calls `createIssue`, appends to local state, and clears the title.
- Empty state when filters produce no issues.

Update `app/issues/page.tsx` to render `PageHeader` and `IssueWorkspace`.

- [ ] **Step 4: Implement pull request UI**

Create `PullRequestList` to render title, status, branches, reviewer, check label, date, and repository name. Use `getCheckLabel` for check text and badge tones for passing, failing, and pending.

Update `app/pull-requests/page.tsx` to render `PageHeader` and `PullRequestList`.

- [ ] **Step 5: Run tests and verification**

Run:

```bash
npm test
npm run typecheck
npm run build
```

Expected: tests, typecheck, and build pass.

- [ ] **Step 6: Commit issues and pull requests**

```bash
git add app src/components src/lib
git commit -m "feat: build issues and pull requests"
```

## Task 6: Build Profile, Responsive Polish, README, and Final Verification

**Files:**
- Create: `src/components/profile/ContributionGrid.tsx`
- Modify: `app/profile/page.tsx`
- Modify: `app/globals.css`
- Modify: `README.md`

- [ ] **Step 1: Build profile page**

Create `ContributionGrid` with a deterministic array of contribution counts and accessible labels such as `aria-label="8 contributions on week 3"`.

Create `app/profile/page.tsx` to render:

- Profile identity, role, location, bio, followers, and following.
- Skill badges grouped by level.
- Pinned repositories.
- Contribution grid.

- [ ] **Step 2: Finish responsive and accessibility polish**

Review `app/globals.css` for:

- Mobile stacking below `760px`.
- Navigation wrapping without overlap.
- Tables or list cards becoming single-column on mobile.
- Visible focus states on links, buttons, selects, inputs, and textareas.
- Button text fitting without viewport-based font scaling.
- Cards staying at `8px` radius or less.

- [ ] **Step 3: Write README**

Create `README.md` with:

```md
# Git Mini

Git Mini is a compact GitHub-inspired frontend dashboard built with React, Next.js, and TypeScript. It demonstrates practical frontend engineering skills through repository browsing, issue management, pull request review states, profile data, responsive layout, typed mock data, reusable UI components, and verification.

## Features

- Dashboard with profile summary, repository stats, activity, issues, and pull request status.
- Repository browser with search, language filter, and sorting.
- Repository detail pages with README preview, issues, pull requests, contributors, and activity.
- Issues workspace with status and label filters plus mock issue creation.
- Pull request list with review, branch, check, and merge states.
- Profile page with pinned repositories, contribution activity, and skills.

## Stack

- Next.js App Router
- React
- TypeScript
- CSS
- Vitest and Testing Library
- Local typed mock data

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm test
npm run typecheck
npm run build
```

## Frontend Skills Demonstrated

- Component architecture with reusable UI primitives.
- TypeScript interfaces for core app data.
- State management for filters, sorting, selected data, and issue creation.
- Responsive layout for mobile, tablet, and desktop.
- Accessible semantic HTML, labels, focus states, and keyboard-friendly controls.
- Local mock data shaped like API responses.
- Tests for filtering and mock issue creation.
- Clear documentation and git-friendly project structure.

## Future Improvements

- Add GitHub API integration behind a feature flag.
- Add persistent local storage for created issues.
- Add more component tests for repository and pull request views.
- Add visual regression checks for dashboard layout.
```

- [ ] **Step 4: Run final verification**

Run:

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

Expected: all commands pass. If `npm run lint` fails because `next lint` is unavailable in the installed Next version, replace the script with an ESLint command supported by the project and rerun lint.

- [ ] **Step 5: Start dev server**

Run:

```bash
npm run dev
```

Expected: Next.js starts on `http://localhost:3000` or the next available port.

- [ ] **Step 6: Inspect in browser**

Open the local URL and verify:

- Dashboard is the first screen.
- Navigation reaches all six sections.
- Repository search, language filter, and sort work.
- Repository detail pages load and missing IDs show not found UI.
- Issue filters work.
- Mock issue creation adds an issue.
- Pull request states are visible.
- Profile page is responsive.
- Mobile width does not create overlapping text or controls.

- [ ] **Step 7: Commit final app**

```bash
git add app src README.md package.json package-lock.json next.config.mjs tsconfig.json vitest.config.ts next-env.d.ts
git commit -m "feat: complete Git Mini frontend"
```

## Plan Self-Review

- Spec coverage: Dashboard, repositories, repository detail, issues, pull requests, profile, typed mock data, reusable components, responsive design, accessibility, tests, verification, README, and local-only constraints are covered.
- Placeholder scan: No placeholder markers or intentionally incomplete implementation steps remain.
- Type consistency: The plan consistently uses `Repository`, `Issue`, `PullRequest`, `UserProfile`, `Contributor`, `ActivityEvent`, `SortMode`, `RepositoryFilters`, and `IssueFilters`.
- Dependency note: Dependency installation must be explicitly approved during execution because the user requested approval before installing dependencies.

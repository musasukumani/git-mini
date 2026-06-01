# Git Mini Design

## Summary

Git Mini is a polished frontend portfolio app inspired by GitHub-style workflows. It will be built with React and Next.js using the App Router. The app should feel like a serious developer tool where users can inspect repositories, issues, pull requests, activity, and a basic profile from typed local mock data.

The first version is intentionally frontend-only. It will not include authentication, a real backend, or unnecessary dependencies.

## Goals

- Demonstrate React, TypeScript, Next.js, HTML, CSS, responsive design, accessibility, state management, API-style data handling, testing or verification, and clear documentation.
- Build the actual Git Mini app as the first screen, not a landing page.
- Keep the codebase understandable for a learning frontend developer while still looking polished and professional.
- Use local mock data as the source of truth for the first version.

## Non-Goals

- No authentication.
- No real backend or database.
- No GitHub API integration in the first version.
- No large state management library unless the project later grows enough to justify it.
- No marketing-style hero page.

## Chosen Approach

Use a hybrid Next.js approach:

- Next.js App Router provides real pages and clean URLs.
- React client components provide interactive dashboard behavior.
- Typed mock data models repositories, issues, pull requests, user profile, contributors, and activity.
- Reusable UI components keep the implementation consistent and easy to extend.

This approach gives a stronger portfolio signal than a single-page tabbed prototype while staying simpler than a backend-driven application.

## Routes

The app will use these primary routes:

- `/` for the dashboard.
- `/repositories` for searchable and sortable repository browsing.
- `/repositories/[repoId]` for repository detail.
- `/issues` for global issue filtering and mock issue creation.
- `/pull-requests` for pull request review and status browsing.
- `/profile` for user details, pinned repositories, contribution activity, and skills.

## Core Screens

### Dashboard

The dashboard shows a profile summary, repository stats, recent activity, open issues, and pull request status. It should act as the user's home base and provide quick links into repositories, issues, pull requests, and profile details.

### Repository List

The repository list displays repository cards or a compact list with name, description, language, stars, forks, issue count, and last updated date. Users can search by repository name, filter by language, and sort by stars, updated date, or open issues.

### Repository Detail

The repository detail page shows a repo overview, README preview, related issues, related pull requests, contributors, and activity. It should make the selected repository feel inspectable without needing a real GitHub API.

### Issues

The issues page lists issue status, labels, author, date, and comment count. Users can filter by status and label, and create a mock issue using local React state. Newly created issues remain in memory for the current session.

### Pull Requests

The pull requests page lists pull request status, source and target branches, reviewer, checks, and date. It should include visual states for passing checks, failing checks, pending review, and merged work.

### Profile

The profile page shows user details, pinned repositories, a contribution-style activity grid, and skills. It should reinforce the portfolio purpose by showing frontend engineering strengths through product UI rather than explanatory marketing copy.

## Component Design

Reusable UI components should include:

- `Button`
- `Badge`
- `Card`
- `Tabs`
- `SearchInput`
- `StatCard`
- `RepoCard`
- `EmptyState`
- `StatusDot`
- `PageHeader`

Feature components should stay grouped around their domain where practical:

- Dashboard summary sections.
- Repository filtering and repository cards.
- Repository detail sections.
- Issue filters and issue creation form.
- Pull request status list.
- Profile summary and contribution grid.

## Data Model

Core TypeScript types should cover:

- `UserProfile`
- `Repository`
- `Issue`
- `PullRequest`
- `ActivityEvent`
- `Contributor`
- `Label`
- `Skill`

Mock data should live in TypeScript modules. Components should consume typed data through clear imports or small helper functions rather than hard-coded inline arrays scattered throughout the UI.

## State Management

Use local React state for the first version:

- Repository search query.
- Repository language filter.
- Repository sort mode.
- Selected or active UI tab where needed.
- Issue status filter.
- Issue label filter.
- Mock issue creation form state.
- Created issues stored in memory for the current session.

Derived lists should be computed with `useMemo` where it keeps filtering and sorting readable and avoids unnecessary recalculation.

## UI Direction

Git Mini should feel like a compact developer dashboard:

- Neutral dark-friendly palette with clean contrast.
- Dense but readable cards and tables.
- Small badges for status, labels, language, checks, and issue state.
- Practical app navigation.
- No decorative fluff or oversized hero treatment.
- Responsive layouts that shift from side-by-side dashboard grids on desktop to stacked sections on mobile.

The visual direction can be GitHub-inspired, but it must not copy GitHub exactly.

## Accessibility

The app should use:

- Semantic landmarks such as `header`, `nav`, `main`, `section`, and form labels.
- Keyboard-friendly links, buttons, tabs, filters, and form fields.
- Visible focus states.
- Accessible names for icon-only or compact controls.
- Sufficient color contrast for badges, text, borders, and focus rings.

## Loading, Empty, and Error States

Even with local mock data, the UI should demonstrate production thinking:

- Loading states can be lightweight skeletons or pending panels for data sections.
- Empty states should appear for no search results, no filtered issues, and no related repository items.
- Error states can be modeled with a reusable error or unavailable-state component.

## Testing and Verification

If the scaffold includes a test setup, add focused tests for:

- Repository filtering and sorting.
- Issue filtering.
- Mock issue creation.

If the scaffold does not include testing by default, the first version should document recommended tests in the README and rely on available verification commands such as build, lint, and type checking.

## Documentation

The README should explain:

- What Git Mini is.
- How to run the app locally.
- The stack used.
- The main features.
- How the app demonstrates frontend developer and frontend engineer job requirements.
- Suggested future tests or enhancements.

## Implementation Constraints

- Keep dependencies minimal.
- Do not add authentication.
- Do not add a real backend.
- Do not delete existing files without asking.
- Prefer simple, maintainable code over clever abstractions.
- Keep the first implementation understandable for a learning frontend developer.

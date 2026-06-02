# Git Mini

Git Mini is a compact GitHub-inspired frontend dashboard built with React, Next.js, and TypeScript. It demonstrates practical frontend engineering skills through repository browsing, issue management, pull request review states, profile data, responsive layout, typed mock data, reusable UI components, and verification.

## Features

- Dashboard with profile summary, repository stats, activity, issues, and pull request status.
- Repository browser with search, language filter, and sorting.
- Repository detail pages with README preview, issues, pull requests, contributors, and activity.
- Issues workspace with status and category filters plus mock issue creation.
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
npm run lint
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

import type { Issue, IssueFilters } from "@/types/git-mini";

export function filterIssues(issues: Issue[], filters: IssueFilters): Issue[] {
  return issues.filter((issue) => {
    const matchesStatus = filters.status === "all" || issue.status === filters.status;
    const matchesLabel = filters.label === "all" || issue.labels.includes(filters.label);

    return matchesStatus && matchesLabel;
  });
}

export function createIssue(input: { title: string; repoId: string; label: string }, nextIndex: number): Issue {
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

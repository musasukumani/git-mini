import type { CheckStatus, PullRequest } from "@/types/git-mini";

export function getCheckLabel(checks: CheckStatus): string {
  if (checks === "passing") return "Checks passing";
  if (checks === "failing") return "Checks failing";
  return "Checks pending";
}

export function getOpenPullRequests(pullRequests: PullRequest[]): PullRequest[] {
  return pullRequests.filter((pullRequest) => pullRequest.status !== "merged");
}

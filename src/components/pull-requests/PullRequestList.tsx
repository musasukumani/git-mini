import type { PullRequest, Repository } from "@/types/git-mini";
import { getCheckLabel } from "@/lib/pull-request-utils";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { StatusDot } from "@/components/ui/StatusDot";

function getCheckTone(checks: PullRequest["checks"]) {
  if (checks === "passing") return "success";
  if (checks === "failing") return "danger";
  return "warning";
}

export function PullRequestList({ pullRequests, repositories }: { pullRequests: PullRequest[]; repositories: Repository[] }) {
  return (
    <div className="stack">
      {pullRequests.map((pullRequest) => {
        const repository = repositories.find((item) => item.id === pullRequest.repoId);
        const checkTone = getCheckTone(pullRequest.checks);

        return (
          <Card key={pullRequest.id} className="content-card">
            <article className="pr-row">
              <div>
                <div className="title-line">
                  <StatusDot tone={checkTone} label={getCheckLabel(pullRequest.checks)} />
                  <h2>{pullRequest.title}</h2>
                </div>
                <p>
                  {repository?.name ?? "Unknown repository"}: {pullRequest.sourceBranch} into {pullRequest.targetBranch}
                </p>
                <p>Reviewer: {pullRequest.reviewer} | Opened {pullRequest.createdAt}</p>
              </div>
              <div className="pr-badges">
                <Badge tone={pullRequest.status === "merged" ? "success" : pullRequest.status === "draft" ? "warning" : "info"}>
                  {pullRequest.status}
                </Badge>
                <Badge tone={checkTone}>{getCheckLabel(pullRequest.checks)}</Badge>
              </div>
            </article>
          </Card>
        );
      })}
    </div>
  );
}

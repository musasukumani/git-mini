import type { Issue, Repository } from "@/types/git-mini";
import { Badge } from "@/components/ui/Badge";

export function IssueList({ issues, repositories }: { issues: Issue[]; repositories: Repository[] }) {
  return (
    <div className="item-list">
      {issues.map((issue) => {
        const repository = repositories.find((item) => item.id === issue.repoId);

        return (
          <article key={issue.id} className="list-item">
            <div>
              <h3>{issue.title}</h3>
              <p>
                {repository?.name ?? "Unknown repository"} opened by {issue.author} on {issue.createdAt} with {issue.comments} comments
              </p>
              <div className="topic-row">
                {issue.labels.map((label) => (
                  <Badge key={label}>{label}</Badge>
                ))}
              </div>
            </div>
            <Badge tone={issue.status === "open" ? "success" : "neutral"}>{issue.status}</Badge>
          </article>
        );
      })}
    </div>
  );
}

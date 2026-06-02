import type { ActivityEvent, Contributor, Issue, PullRequest, Repository } from "@/types/git-mini";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { StatCard } from "@/components/ui/StatCard";
import { getCheckLabel } from "@/lib/pull-request-utils";

function getFileIcon(type: "file" | "folder") {
  return type === "folder" ? "[dir]" : "[file]";
}

export function RepositoryDetail({
  repository,
  contributors,
  issues,
  pullRequests,
  activity
}: {
  repository: Repository;
  contributors: Contributor[];
  issues: Issue[];
  pullRequests: PullRequest[];
  activity: ActivityEvent[];
}) {
  const repositoryIssues = issues.filter((issue) => issue.repoId === repository.id);
  const repositoryPullRequests = pullRequests.filter((pullRequest) => pullRequest.repoId === repository.id);
  const repositoryActivity = activity.filter((event) => event.repoId === repository.id);
  const repositoryContributors = contributors.filter((contributor) => repository.contributorIds.includes(contributor.id));
  const sourceFiles = repository.files.filter((file) => file.type === "file" && file.content);

  return (
    <div className="detail-grid">
      <section className="stack">
        <div className="repo-action-bar" aria-label="Repository file controls">
          <div className="branch-pill">main</div>
          <span>{repository.contributorIds.length} contributors</span>
          <span>{repository.files.length} files</span>
        </div>
        <Card className="file-browser">
          <div className="file-browser-header">
            <strong>{repository.name}</strong>
            <span>Updated {repository.updatedAt}</span>
          </div>
          <div className="file-list" aria-label={`${repository.name} files`}>
            {repository.files.map((file) => (
              <article key={file.path} className="file-row">
                <div className="file-name">
                  <span aria-hidden="true">{getFileIcon(file.type)}</span>
                  <strong>{file.path}</strong>
                </div>
                <p>{file.message}</p>
                <span>{file.updatedAt}</span>
              </article>
            ))}
          </div>
        </Card>
        <section className="stack" aria-labelledby="source-preview-heading">
          <div className="section-heading">
            <h2 id="source-preview-heading">Code preview</h2>
            <Badge tone="info">{sourceFiles.length} files</Badge>
          </div>
          {sourceFiles.map((file) => (
            <Card key={file.path} className="code-card">
              <div className="code-card-header">
                <strong>{file.path}</strong>
                <span>
                  {file.language} {file.size ? `- ${file.size}` : ""}
                </span>
              </div>
              <CodeBlock code={file.content ?? ""} language={file.language ?? "Text"} />
            </Card>
          ))}
        </section>
        <div className="stat-grid">
          <StatCard label="Stars" value={repository.stars} detail="Signals from developers" />
          <StatCard label="Forks" value={repository.forks} detail="Community copies" />
          <StatCard label="Issues" value={repository.openIssues} detail="Open work items" />
        </div>
        <Card className="content-card">
          <h2>README preview</h2>
          <p>{repository.readme}</p>
          <div className="topic-row">
            {repository.topics.map((topic) => (
              <Badge key={topic}>{topic}</Badge>
            ))}
          </div>
        </Card>
        <Card className="content-card">
          <h2>Issues</h2>
          <div className="item-list">
            {repositoryIssues.map((issue) => (
              <article key={issue.id} className="list-item">
                <div>
                  <h3>{issue.title}</h3>
                  <p>{issue.author} opened on {issue.createdAt}</p>
                </div>
                <Badge tone={issue.status === "open" ? "success" : "neutral"}>{issue.status}</Badge>
              </article>
            ))}
          </div>
        </Card>
      </section>
      <aside className="stack">
        <Card className="content-card">
          <h2>Pull requests</h2>
          <div className="item-list">
            {repositoryPullRequests.map((pullRequest) => (
              <article key={pullRequest.id} className="list-item compact">
                <div>
                  <h3>{pullRequest.title}</h3>
                  <p>{pullRequest.sourceBranch} into {pullRequest.targetBranch}</p>
                </div>
                <Badge tone={pullRequest.checks === "passing" ? "success" : "warning"}>{getCheckLabel(pullRequest.checks)}</Badge>
              </article>
            ))}
          </div>
        </Card>
        <Card className="content-card">
          <h2>Contributors</h2>
          <div className="item-list">
            {repositoryContributors.map((contributor) => (
              <article key={contributor.id} className="list-item compact">
                <div>
                  <h3>{contributor.name}</h3>
                  <p>@{contributor.handle}</p>
                </div>
                <Badge>{contributor.role}</Badge>
              </article>
            ))}
          </div>
        </Card>
        <Card className="content-card">
          <h2>Activity</h2>
          <div className="item-list">
            {repositoryActivity.map((event) => (
              <article key={event.id} className="list-item compact">
                <div>
                  <h3>{event.actor}</h3>
                  <p>{event.action} on {event.createdAt}</p>
                </div>
              </article>
            ))}
          </div>
        </Card>
      </aside>
    </div>
  );
}

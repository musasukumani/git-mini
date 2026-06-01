import Link from "next/link";
import type { Repository } from "@/types/git-mini";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export function RepoCard({ repository }: { repository: Repository }) {
  return (
    <Card className="repo-card">
      <div className="repo-card-header">
        <div>
          <h2>
            <Link href={`/repositories/${repository.id}`}>{repository.name}</Link>
          </h2>
          <p>{repository.description}</p>
        </div>
        <Badge tone="info">{repository.language}</Badge>
      </div>
      <div className="meta-row" aria-label={`${repository.name} repository stats`}>
        <span>{repository.stars} stars</span>
        <span>{repository.forks} forks</span>
        <span>{repository.openIssues} open issues</span>
      </div>
      <div className="topic-row">
        {repository.topics.map((topic) => (
          <Badge key={topic}>{topic}</Badge>
        ))}
      </div>
      <p className="muted-text">Updated {repository.updatedAt}</p>
    </Card>
  );
}

import type { ActivityEvent, Issue, PullRequest, Repository, UserProfile } from "@/types/git-mini";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { getOpenPullRequests } from "@/lib/pull-request-utils";
import { RepoCard } from "@/components/repositories/RepoCard";

export function DashboardOverview({
  profile,
  repositories,
  issues,
  pullRequests,
  activity
}: {
  profile: UserProfile;
  repositories: Repository[];
  issues: Issue[];
  pullRequests: PullRequest[];
  activity: ActivityEvent[];
}) {
  const openIssues = issues.filter((issue) => issue.status === "open");
  const openPullRequests = getOpenPullRequests(pullRequests);
  const pinnedRepositories = repositories.filter((repository) => profile.pinnedRepoIds.includes(repository.id));
  const totalStars = repositories.reduce((sum, repository) => sum + repository.stars, 0);

  return (
    <div className="stack">
      <PageHeader
        title="Dashboard"
        description="A compact view of repository health, review activity, and frontend work in progress."
        actions={<Button href="/repositories" variant="primary">Browse repositories</Button>}
      />
      <section className="dashboard-grid" aria-label="Dashboard summary">
        <Card className="profile-card">
          <p className="eyebrow">@{profile.handle}</p>
          <h2>{profile.name}</h2>
          <p>{profile.bio}</p>
          <div className="meta-row">
            <span>{profile.role}</span>
            <span>{profile.location}</span>
          </div>
          <div className="topic-row">
            {profile.skills.slice(0, 4).map((skill) => (
              <Badge key={skill.name} tone={skill.level === "core" ? "info" : "neutral"}>
                {skill.name}
              </Badge>
            ))}
          </div>
        </Card>
        <div className="stat-grid">
          <StatCard label="Repositories" value={repositories.length} detail="Tracked projects" />
          <StatCard label="Stars" value={totalStars} detail="Across portfolio repos" />
          <StatCard label="Open issues" value={openIssues.length} detail="Ready for triage" />
          <StatCard label="Active PRs" value={openPullRequests.length} detail="Awaiting review or checks" />
        </div>
      </section>
      <section className="dashboard-columns">
        <Card className="content-card">
          <div className="section-heading">
            <h2>Recent activity</h2>
            <Button href="/profile" variant="ghost">View profile</Button>
          </div>
          <div className="item-list">
            {activity.map((event) => (
              <article key={event.id} className="list-item">
                <div>
                  <h3>{event.actor} {event.action}</h3>
                  <p>{repositories.find((repository) => repository.id === event.repoId)?.name} on {event.createdAt}</p>
                </div>
              </article>
            ))}
          </div>
        </Card>
        <Card className="content-card">
          <div className="section-heading">
            <h2>Open work</h2>
            <Button href="/issues" variant="ghost">View issues</Button>
          </div>
          <div className="item-list">
            {openIssues.map((issue) => (
              <article key={issue.id} className="list-item">
                <div>
                  <h3>{issue.title}</h3>
                  <p>{issue.comments} comments</p>
                </div>
                <Badge tone="success">open</Badge>
              </article>
            ))}
          </div>
        </Card>
      </section>
      <section className="stack" aria-labelledby="pinned-repositories">
        <div className="section-heading">
          <h2 id="pinned-repositories">Pinned repositories</h2>
          <Button href="/repositories" variant="ghost">See all</Button>
        </div>
        <div className="repo-grid">
          {pinnedRepositories.map((repository) => (
            <RepoCard key={repository.id} repository={repository} />
          ))}
        </div>
      </section>
    </div>
  );
}

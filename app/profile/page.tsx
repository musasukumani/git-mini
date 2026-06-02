import { profile, repositories } from "@/data/mock-data";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { RepoCard } from "@/components/repositories/RepoCard";
import { ContributionGrid } from "@/components/profile/ContributionGrid";

export default function ProfilePage() {
  const pinnedRepositories = repositories.filter((repository) => profile.pinnedRepoIds.includes(repository.id));

  return (
    <div className="stack">
      <PageHeader
        title="Profile"
        description="A practical developer profile with pinned repositories, skills, and contribution activity."
      />
      <section className="dashboard-grid">
        <Card className="profile-card">
          <p className="eyebrow">@{profile.handle}</p>
          <h2>{profile.name}</h2>
          <p>{profile.bio}</p>
          <div className="meta-row">
            <span>{profile.role}</span>
            <span>{profile.location}</span>
          </div>
          <div className="meta-row">
            <span>{profile.followers} followers</span>
            <span>{profile.following} following</span>
          </div>
        </Card>
        <Card className="content-card">
          <h2>Skills</h2>
          <div className="skill-list">
            {profile.skills.map((skill) => (
              <Badge key={skill.name} tone={skill.level === "core" ? "info" : skill.level === "comfortable" ? "success" : "warning"}>
                {skill.name} - {skill.level}
              </Badge>
            ))}
          </div>
        </Card>
      </section>
      <Card className="content-card">
        <div className="section-heading">
          <h2>Contribution activity</h2>
          <Badge tone="success">Consistent</Badge>
        </div>
        <ContributionGrid />
      </Card>
      <section className="stack" aria-labelledby="profile-pinned-repositories">
        <h2 id="profile-pinned-repositories">Pinned repositories</h2>
        <div className="repo-grid">
          {pinnedRepositories.map((repository) => (
            <RepoCard key={repository.id} repository={repository} />
          ))}
        </div>
      </section>
    </div>
  );
}

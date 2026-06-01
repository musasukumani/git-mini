import { notFound } from "next/navigation";
import { activity, contributors, issues, pullRequests, repositories } from "@/data/mock-data";
import { PageHeader } from "@/components/ui/PageHeader";
import { RepositoryDetail } from "@/components/repositories/RepositoryDetail";

export default async function RepositoryDetailPage({ params }: { params: Promise<{ repoId: string }> }) {
  const { repoId } = await params;
  const repository = repositories.find((item) => item.id === repoId);

  if (!repository) {
    notFound();
  }

  return (
    <>
      <PageHeader title={repository.name} description={repository.description} />
      <RepositoryDetail
        repository={repository}
        contributors={contributors}
        issues={issues}
        pullRequests={pullRequests}
        activity={activity}
      />
    </>
  );
}

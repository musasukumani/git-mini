import { pullRequests, repositories } from "@/data/mock-data";
import { PullRequestList } from "@/components/pull-requests/PullRequestList";
import { PageHeader } from "@/components/ui/PageHeader";

export default function PullRequestsPage() {
  return (
    <>
      <PageHeader
        title="Pull requests"
        description="Review branch status, reviewer ownership, checks, and merged work across repositories."
      />
      <PullRequestList pullRequests={pullRequests} repositories={repositories} />
    </>
  );
}

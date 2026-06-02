import { issues, repositories } from "@/data/mock-data";
import { IssueWorkspace } from "@/components/issues/IssueWorkspace";
import { PageHeader } from "@/components/ui/PageHeader";

export default function IssuesPage() {
  return (
    <>
      <PageHeader
        title="Issues"
        description="Filter existing issues and create local mock issues to demonstrate stateful frontend workflows."
      />
      <IssueWorkspace initialIssues={issues} repositories={repositories} />
    </>
  );
}

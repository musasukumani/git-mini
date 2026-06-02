import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

export default function NotFound() {
  return (
    <div className="stack">
      <EmptyState title="Repository not found" message="The repository you are looking for is not available in Git Mini." />
      <div className="center-actions">
        <Button href="/repositories" variant="primary">Back to repositories</Button>
      </div>
    </div>
  );
}

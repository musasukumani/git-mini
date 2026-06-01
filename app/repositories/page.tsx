import { repositories } from "@/data/mock-data";
import { PageHeader } from "@/components/ui/PageHeader";
import { RepositoryBrowser } from "@/components/repositories/RepositoryBrowser";

export default function RepositoriesPage() {
  return (
    <>
      <PageHeader
        title="Repositories"
        description="Search, filter, and sort frontend projects by language, stars, updates, and open issues."
      />
      <RepositoryBrowser repositories={repositories} />
    </>
  );
}

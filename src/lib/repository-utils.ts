import type { Repository, RepositoryFilters, SortMode } from "@/types/git-mini";

export function filterRepositories(repositories: Repository[], filters: RepositoryFilters): Repository[] {
  const query = filters.query.trim().toLowerCase();

  return repositories.filter((repository) => {
    const matchesQuery =
      query.length === 0 ||
      repository.name.toLowerCase().includes(query) ||
      repository.description.toLowerCase().includes(query);
    const matchesLanguage = filters.language === "all" || repository.language === filters.language;

    return matchesQuery && matchesLanguage;
  });
}

export function sortRepositories(repositories: Repository[], sortMode: SortMode): Repository[] {
  return [...repositories].sort((a, b) => {
    if (sortMode === "stars") return b.stars - a.stars;
    if (sortMode === "issues") return b.openIssues - a.openIssues;
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });
}

export function getRepositoryLanguages(repositories: Repository[]): string[] {
  return Array.from(new Set(repositories.map((repository) => repository.language))).sort();
}

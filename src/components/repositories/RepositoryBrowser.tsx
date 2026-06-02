"use client";

import { useMemo, useState } from "react";
import type { Repository, SortMode } from "@/types/git-mini";
import { filterRepositories, getRepositoryLanguages, sortRepositories } from "@/lib/repository-utils";
import { EmptyState } from "@/components/ui/EmptyState";
import { SearchInput } from "@/components/ui/SearchInput";
import { RepoCard } from "./RepoCard";

export function RepositoryBrowser({ repositories }: { repositories: Repository[] }) {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("all");
  const [sortMode, setSortMode] = useState<SortMode>("updated");

  const languages = useMemo(() => getRepositoryLanguages(repositories), [repositories]);
  const visibleRepositories = useMemo(() => {
    return sortRepositories(filterRepositories(repositories, { query, language }), sortMode);
  }, [language, query, repositories, sortMode]);

  return (
    <section className="stack" aria-label="Repository browser">
      <div className="toolbar" aria-label="Repository filters">
        <SearchInput label="Search repositories" value={query} onChange={setQuery} placeholder="Search by name or description" />
        <label className="field">
          <span>Language</span>
          <select value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="all">All languages</option>
            {languages.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Sort</span>
          <select value={sortMode} onChange={(event) => setSortMode(event.target.value as SortMode)}>
            <option value="updated">Updated</option>
            <option value="stars">Stars</option>
            <option value="issues">Open issues</option>
          </select>
        </label>
      </div>
      {visibleRepositories.length === 0 ? (
        <EmptyState title="No repositories found" message="Try a different search term or language filter." />
      ) : (
        <div className="repo-grid">
          {visibleRepositories.map((repository) => (
            <RepoCard key={repository.id} repository={repository} />
          ))}
        </div>
      )}
    </section>
  );
}

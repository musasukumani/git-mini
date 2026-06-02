"use client";

import { FormEvent, useMemo, useState } from "react";
import type { Issue, IssueStatus, Repository } from "@/types/git-mini";
import { createIssue, filterIssues, getIssueLabels } from "@/lib/issue-utils";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { IssueList } from "./IssueList";

export function IssueWorkspace({ initialIssues, repositories }: { initialIssues: Issue[]; repositories: Repository[] }) {
  const [createdIssues, setCreatedIssues] = useState<Issue[]>([]);
  const [status, setStatus] = useState<IssueStatus | "all">("all");
  const [label, setLabel] = useState("all");
  const [title, setTitle] = useState("");
  const [repoId, setRepoId] = useState(repositories[0]?.id ?? "");
  const [newLabel, setNewLabel] = useState("enhancement");

  const allIssues = useMemo(() => [...createdIssues, ...initialIssues], [createdIssues, initialIssues]);
  const labels = useMemo(() => getIssueLabels(allIssues), [allIssues]);
  const visibleIssues = useMemo(() => filterIssues(allIssues, { status, label }), [allIssues, label, status]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || !repoId) return;

    const issue = createIssue({ title, repoId, label: newLabel }, allIssues.length + 1);
    setCreatedIssues((current) => [issue, ...current]);
    setTitle("");
    setStatus("all");
    setLabel("all");
  }

  return (
    <div className="detail-grid">
      <Card className="content-card">
        <h2>Create mock issue</h2>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label className="field">
            <span>Issue title</span>
            <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Describe the issue" />
          </label>
          <label className="field">
            <span>Repository</span>
            <select value={repoId} onChange={(event) => setRepoId(event.target.value)}>
              {repositories.map((repository) => (
                <option key={repository.id} value={repository.id}>
                  {repository.name}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Label</span>
            <select value={newLabel} onChange={(event) => setNewLabel(event.target.value)}>
              {["enhancement", "accessibility", "documentation", "maintenance", "ux"].map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <Button type="submit" variant="primary">Create issue</Button>
        </form>
      </Card>
      <section className="stack" aria-label="Issue list">
        <Card className="content-card">
          <h2>Filters</h2>
          <div className="toolbar compact-toolbar">
            <label className="field">
              <span>Status</span>
              <select value={status} onChange={(event) => setStatus(event.target.value as IssueStatus | "all")}>
                <option value="all">All statuses</option>
                <option value="open">Open</option>
                <option value="closed">Closed</option>
              </select>
            </label>
            <label className="field">
              <span>Category</span>
              <select value={label} onChange={(event) => setLabel(event.target.value)}>
                <option value="all">All labels</option>
                {labels.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </Card>
        {visibleIssues.length === 0 ? (
          <EmptyState title="No issues match these filters" message="Try a different status or label filter." />
        ) : (
          <IssueList issues={visibleIssues} repositories={repositories} />
        )}
      </section>
    </div>
  );
}

import { describe, expect, it } from "vitest";
import type { Issue } from "@/types/git-mini";
import { createIssue, filterIssues } from "../issue-utils";

const issues: Issue[] = [
  {
    id: "i1",
    repoId: "alpha",
    title: "Fix keyboard state",
    status: "open",
    labels: ["accessibility"],
    author: "Musa",
    createdAt: "2026-05-22",
    comments: 3
  },
  {
    id: "i2",
    repoId: "beta",
    title: "Archive old theme",
    status: "closed",
    labels: ["maintenance"],
    author: "Ari",
    createdAt: "2026-05-25",
    comments: 1
  }
];

describe("issue utilities", () => {
  it("filters issues by status and label", () => {
    expect(filterIssues(issues, { status: "open", label: "accessibility" })).toEqual([issues[0]]);
  });

  it("creates an open issue with a stable local id", () => {
    expect(createIssue({ title: "Improve empty states", repoId: "beta", label: "ux" }, 3)).toMatchObject({
      id: "local-3",
      title: "Improve empty states",
      repoId: "beta",
      status: "open",
      labels: ["ux"],
      comments: 0
    });
  });
});

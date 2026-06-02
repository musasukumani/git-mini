import { describe, expect, it } from "vitest";
import type { Repository } from "@/types/git-mini";
import { filterRepositories, sortRepositories } from "../repository-utils";

const repos: Repository[] = [
  {
    id: "alpha",
    name: "alpha-tools",
    description: "Internal tooling",
    language: "TypeScript",
    stars: 120,
    forks: 14,
    openIssues: 6,
    updatedAt: "2026-05-20",
    readme: "Alpha readme",
    topics: ["automation"],
    contributorIds: ["u1"],
    files: []
  },
  {
    id: "beta",
    name: "beta-ui",
    description: "Design system",
    language: "CSS",
    stars: 240,
    forks: 20,
    openIssues: 2,
    updatedAt: "2026-05-28",
    readme: "Beta readme",
    topics: ["design"],
    contributorIds: ["u1", "u2"],
    files: []
  }
];

describe("repository utilities", () => {
  it("filters repositories by search query and language", () => {
    expect(filterRepositories(repos, { query: "beta", language: "CSS" })).toEqual([repos[1]]);
  });

  it("sorts repositories by stars, updated date, and open issues", () => {
    expect(sortRepositories(repos, "stars")[0]?.id).toBe("beta");
    expect(sortRepositories(repos, "updated")[0]?.id).toBe("beta");
    expect(sortRepositories(repos, "issues")[0]?.id).toBe("alpha");
  });
});

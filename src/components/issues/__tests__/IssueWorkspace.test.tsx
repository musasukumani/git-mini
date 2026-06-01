import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { issues, repositories } from "@/data/mock-data";
import { IssueWorkspace } from "../IssueWorkspace";

describe("IssueWorkspace", () => {
  it("adds a locally created issue to the visible list", async () => {
    const user = userEvent.setup();
    render(<IssueWorkspace initialIssues={issues} repositories={repositories} />);

    await user.type(screen.getByLabelText(/issue title/i), "Improve repo cards");
    await user.selectOptions(screen.getByLabelText(/repository/i), "repo-dashboard");
    await user.selectOptions(screen.getByLabelText(/label/i), "enhancement");
    await user.click(screen.getByRole("button", { name: /create issue/i }));

    expect(screen.getByText("Improve repo cards")).toBeInTheDocument();
  });
});

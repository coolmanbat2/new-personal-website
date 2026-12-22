import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";
import Project from "./components/Project";
import projectData from "./data/projects.json";

describe("portfolio page", () => {
  test("renders the About section", () => {
    render(<App />);

    expect(screen.getByText("About", { exact: true })).toBeInTheDocument();
  });

  test("renders a featured project and its highlight", () => {
    const project = projectData.featured[0];
    render(<App />);

    expect(screen.getByText(project.title, { exact: true })).toBeInTheDocument();
    expect(screen.getByText(project.highlights[0])).toBeVisible();
  });

  test("does not show a GitHub link when a project has no repository URL", () => {
    render(
      <Project
        project={{ title: "Offline project", highlights: [] }}
        viewText="View on GitHub"
      />
    );

    expect(
      screen.queryByRole("link", { name: "View on GitHub" })
    ).not.toBeInTheDocument();
  });

  test("shows the current TD Bank role and its date range", () => {
    render(<App />);

    expect(
      screen.getByText("Software Engineer - TD Bank", { exact: true })
    ).toBeInTheDocument();
    expect(screen.getByText("January 2025 - Present", { exact: true })).toBeInTheDocument();
  });

  test("provides accessible links to the LinkedIn and GitHub profiles", () => {
    render(<App />);

    expect(screen.getByRole("link", { name: "LinkedIn profile" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/thanusun-thayaparan/"
    );
    expect(screen.getByRole("link", { name: "GitHub profile" })).toHaveAttribute(
      "href",
      "https://github.com/coolmanbat2"
    );
  });
});

import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render } from "@testing-library/react";
import Notes from "./notes";
import { useContent } from "../../../context/content-context";
import { parsePortfolio } from "../../../lib/content/schema";
import portfolio from "../../../../data/portfolio.json";
import { createContent } from "../../../../test/fixtures";

vi.mock("../../../context/content-context", () => ({ useContent: vi.fn() }));
vi.mock("../../window/window-focus", () => ({ useWindowFocus: () => true }));
vi.mock("../../window/toolbar", () => ({ Toolbar: () => null }));

afterEach(cleanup);

describe("project notes", () => {
  it("opens an unlinked project's brief with the corrected description", () => {
    vi.mocked(useContent).mockReturnValue(parsePortfolio(portfolio));
    const { container } = render(
      <Notes payload="project:mnemo" openedAt={1} />
    );
    const article = container.querySelector("article")!;
    expect(article.querySelector("h1")?.textContent).toBe("MNEMO");
    expect(article.textContent).toContain("Obsidian");
    expect(article.textContent).toContain("Chris V Jacob");
    expect(article.textContent).not.toContain("early stages of memory loss");
  });

  it("keeps the public source link in a project brief", () => {
    vi.mocked(useContent).mockReturnValue(parsePortfolio(portfolio));
    const { container } = render(<Notes payload="project:blab" openedAt={1} />);
    expect(
      container.querySelector(
        'article a[href="https://github.com/akshay-abraham/blab"]'
      )
    ).not.toBeNull();
  });

  it("can display awards when no awards have been supplied", () => {
    vi.mocked(useContent).mockReturnValue(createContent({ awards: [] }));
    const { container } = render(<Notes payload="awards" openedAt={1} />);
    expect(container.querySelector("article h1")?.textContent).toBe(
      "Honors & Awards"
    );
  });
});

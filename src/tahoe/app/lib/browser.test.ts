import { describe, expect, it, vi } from "vitest";
import { SEARCH_URL, getHost, openExternalUrl, toUrl } from "./browser";

describe("toUrl", () => {
  it("adds https to bare domains", () => {
    expect(toUrl("example.com")).toBe("https://example.com/");
    expect(toUrl("en.wikipedia.org/wiki/Nepal")).toBe(
      "https://en.wikipedia.org/wiki/Nepal"
    );
  });

  it("keeps explicit protocols", () => {
    expect(toUrl("http://example.com")).toBe("http://example.com/");
  });

  it("searches anything that isn't a URL", () => {
    expect(toUrl("macos portfolio")).toBe(`${SEARCH_URL}macos%20portfolio`);
    expect(toUrl("hello")).toBe(`${SEARCH_URL}hello`);
  });

  it("never navigates to non-web protocols", () => {
    expect(toUrl("javascript:alert(1)")).toContain(SEARCH_URL);
    expect(toUrl("file:///etc/passwd")).toContain(SEARCH_URL);
  });

  it("ignores empty input", () => {
    expect(toUrl("   ")).toBe("");
  });
});

it("shows the host without www", () => {
  expect(getHost("https://www.example.com/about")).toBe("example.com");
});

describe("opening external pages", () => {
  const gmail = "https://mail.google.com/mail/?view=cm#draft";

  it("opens Gmail in a separate tab and detaches the opener before navigation", () => {
    const tab = {
      opener: {},
      location: { replace: vi.fn(() => expect(tab.opener).toBeNull()) },
    };
    const browser = { open: vi.fn(() => tab) };

    openExternalUrl(gmail, browser as unknown as Window);

    expect(browser.open).toHaveBeenCalledWith("about:blank", "_blank");
    expect(tab.location.replace).toHaveBeenCalledWith(gmail);
  });

  it("leaves the desktop in the current browser tab when the pop-up is blocked", () => {
    const browser = {
      open: vi.fn(() => null),
      location: { assign: vi.fn() },
      top: { location: { assign: vi.fn() } },
    };

    openExternalUrl(gmail, browser as unknown as Window);

    expect(browser.top.location.assign).toHaveBeenCalledWith(gmail);
    expect(browser.location.assign).not.toHaveBeenCalled();
  });

  it("does not open non-web schemes", () => {
    const browser = { open: vi.fn() };
    openExternalUrl("javascript:alert(1)", browser as unknown as Window);
    expect(browser.open).not.toHaveBeenCalled();
  });
});

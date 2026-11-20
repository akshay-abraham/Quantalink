import { describe, expect, it } from "vitest";
import { siteFrameUrl } from "./site-frame";

const owner = "https://akshayabraham.vercel.app";
const local = "http://localhost:9002";

describe("Safari's classic site route", () => {
  it("loads the classic home while keeping the address separate", () => {
    expect(siteFrameUrl(local, owner, local)).toBe(`${local}/site`);
    expect(siteFrameUrl(`${owner}/#contact`, owner, local)).toBe(
      `${local}/site#contact`
    );
  });

  it("maps other portfolio pages without changing the path", () => {
    expect(siteFrameUrl(`${local}/about`, owner, local)).toBe(`${local}/about`);
    expect(siteFrameUrl(`${owner}/projects`, owner, local)).toBe(
      `${local}/projects`
    );
  });

  it("keeps external destinations and non-web URLs out of the frame", () => {
    expect(siteFrameUrl("https://mail.google.com", owner, local)).toBeNull();
    expect(siteFrameUrl("https://example.com", owner, local)).toBeNull();
    expect(
      siteFrameUrl(
        "blob:https://akshayabraham.vercel.app/document",
        owner,
        local
      )
    ).toBeNull();
  });
});

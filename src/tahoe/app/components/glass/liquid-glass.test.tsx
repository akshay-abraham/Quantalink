import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, waitFor } from "@testing-library/react";
import LiquidGlassLayer from "./liquid-glass";

const { init, destroy, markChanged, loseContext } = vi.hoisted(() => ({
  init: vi.fn(),
  destroy: vi.fn(),
  markChanged: vi.fn(),
  loseContext: vi.fn(),
}));

vi.mock("@ybouane/liquidglass", () => ({ LiquidGlass: { init } }));
vi.mock("../../context/system-context", () => ({
  useSystem: () => ({ wallpaper: "day", isDark: false, power: "on" }),
}));
vi.mock("../../context/content-context", () => ({
  useContent: () => ({
    system: { wallpapers: [{ id: "day", src: "/day.webp" }] },
  }),
}));

beforeEach(() => {
  vi.clearAllMocks();
  init.mockResolvedValue({
    destroy,
    markChanged,
    renderer: { gl: { getExtension: () => ({ loseContext }) } },
  });
  vi.spyOn(document, "hidden", "get").mockReturnValue(false);
  Object.defineProperty(document, "fonts", {
    configurable: true,
    value: { ready: Promise.resolve() },
  });
  vi.stubGlobal("matchMedia", () => ({
    matches: true,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    }
  );
  vi.stubGlobal(
    "Image",
    class {
      src = "";
      complete = true;
      naturalWidth = 1600;
      naturalHeight = 1000;
      decode = () => Promise.resolve();
    }
  );
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("liquid glass lifecycle", () => {
  it("keeps the library's glass a direct root child and disposes its renderer", async () => {
    const { unmount } = render(<LiquidGlassLayer material="dock" />);
    await waitFor(() => expect(init).toHaveBeenCalledOnce());
    const { root, glassElements } = init.mock.calls[0][0];
    expect(glassElements[0].parentElement).toBe(root);
    unmount();
    expect(destroy).toHaveBeenCalledOnce();
    expect(loseContext).toHaveBeenCalledOnce();
  });

  it("does not allocate a renderer for an inactive toolbar", () => {
    render(<LiquidGlassLayer material="toolbar" active={false} />);
    expect(init).not.toHaveBeenCalled();
  });

  it("uses the CSS fallback when media preferences disable the effect", () => {
    vi.stubGlobal("matchMedia", () => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    render(<LiquidGlassLayer material="spotlight" />);
    expect(init).not.toHaveBeenCalled();
  });

  it("disposes an initialization that finishes after unmount", async () => {
    let finish: (value: {
      destroy: typeof destroy;
      markChanged: typeof markChanged;
    }) => void;
    init.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = resolve;
        })
    );
    const { unmount } = render(<LiquidGlassLayer material="dock" />);
    await waitFor(() => expect(init).toHaveBeenCalledOnce());
    unmount();
    finish!({ destroy, markChanged });
    await waitFor(() => expect(destroy).toHaveBeenCalledOnce());
  });
});

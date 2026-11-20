export const SEARCH_URL = "https://www.bing.com/search?q=";

const looksLikeUrl = (input: string) =>
  /^[a-z][a-z\d+.-]*:\/\//i.test(input) ||
  (!/\s/.test(input) && /^[^.]+\.[^.]{2,}/.test(input)) ||
  /^localhost(:\d+)?(\/|$)/.test(input);

export const toUrl = (input: string): string => {
  const value = input.trim();
  if (!value) return "";
  if (!looksLikeUrl(value)) return `${SEARCH_URL}${encodeURIComponent(value)}`;

  const withProtocol = /^[a-z][a-z\d+.-]*:\/\//i.test(value)
    ? value
    : `https://${value}`;
  try {
    const url = new URL(withProtocol);
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.href
      : `${SEARCH_URL}${encodeURIComponent(value)}`;
  } catch {
    return `${SEARCH_URL}${encodeURIComponent(value)}`;
  }
};

export const getHost = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

export const isSecure = (url: string) => url.startsWith("https://");

/** Open a real browser tab, with a top-level fallback for blocked pop-ups. */
export const openExternalUrl = (address: string, browser: Window = window) => {
  let url: URL;
  try {
    url = new URL(address);
  } catch {
    return;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return;

  // Opening with noopener would return null even when the tab opens. Detach
  // the blank tab's opener before sending it to the external origin.
  const tab = browser.open("about:blank", "_blank");
  if (tab) {
    try {
      tab.opener = null;
      tab.location.replace(url.href);
      return;
    } catch {
      tab.close();
    }
  }

  const top = browser.top ?? browser;
  try {
    top.location.assign(url.href);
  } catch {
    // An unrelated site can embed the portfolio and block top-level navigation.
    if (top !== browser) browser.location.assign(url.href);
  }
};

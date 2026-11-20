/** Only portfolio pages are embedded. Cross-origin iframe failures are opaque. */
export const siteFrameUrl = (
  address: string,
  ownerWebsite: string | undefined,
  currentOrigin: string
) => {
  try {
    const parsed = new URL(address);
    const ownerOrigin = ownerWebsite
      ? new URL(ownerWebsite).origin
      : currentOrigin;
    if (
      (parsed.protocol === "https:" || parsed.protocol === "http:") &&
      (parsed.origin === currentOrigin || parsed.origin === ownerOrigin)
    ) {
      const path = parsed.pathname === "/" ? "/site" : parsed.pathname;
      return `${currentOrigin}${path}${parsed.search}${parsed.hash}`;
    }
  } catch {
    // Safari handles search and non-URL views elsewhere.
  }
  return null;
};

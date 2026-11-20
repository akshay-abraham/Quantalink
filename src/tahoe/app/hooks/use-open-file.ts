import { useCallback } from "react";
import { useContent } from "../context/content-context";
import { useWindows } from "../context/window-context";
import { Location, OpenTarget } from "../lib/file-system";
import { openExternalUrl } from "../lib/browser";
import { siteFrameUrl } from "../lib/site-frame";

export function useOpenTarget(onOpenFolder?: (location: Location) => void) {
  const { openApp } = useWindows();
  const ownerWebsite = useContent().profile.links.website;

  return useCallback(
    (target: OpenTarget) => {
      switch (target.type) {
        case "app":
          return openApp(target.app, target.payload);
        case "url":
          return siteFrameUrl(target.url, ownerWebsite, window.location.origin)
            ? openApp("safari", target.url)
            : openExternalUrl(target.url);
        case "folder":
          return onOpenFolder
            ? onOpenFolder(target.location)
            : openApp("finder", target.location);
      }
    },
    [openApp, onOpenFolder, ownerWebsite]
  );
}

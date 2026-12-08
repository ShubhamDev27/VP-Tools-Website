"use client";

import { useEffect } from "react";
import {
  isAnalyticsEnabled,
  trackWhatsAppClick,
  trackPhoneClick,
  trackEmailClick,
  trackDownloadClick,
  trackAppDownloadClick,
} from "@/app/utils/analytics";

const DOWNLOAD_EXTENSION_RE = /\.(pdf|docx?|xlsx?|pptx?|zip|csv)(\?.*)?$/i;

export default function AutoLinkTracking() {
  useEffect(() => {
    if (!isAnalyticsEnabled()) return;

    const handleClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest("a");
      const href = anchor?.getAttribute("href");
      if (!href) return;

      if (href.startsWith("tel:")) {
        trackPhoneClick(href);
      } else if (href.startsWith("mailto:")) {
        trackEmailClick(href);
      } else if (href.includes("wa.me") || href.includes("api.whatsapp.com")) {
        trackWhatsAppClick(href);
      } else if (
        href.includes("play.google.com") ||
        href.includes("apps.apple.com")
      ) {
        trackAppDownloadClick(href);
      } else if (
        anchor?.hasAttribute("download") ||
        DOWNLOAD_EXTENSION_RE.test(href)
      ) {
        const fileName =
          anchor?.getAttribute("download") ||
          href.split("/").pop() ||
          "file";
        trackDownloadClick(href, fileName);
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return null;
}

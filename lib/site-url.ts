const DEFAULT_SITE_URL = "https://htooaungkhant.dev";

/**
 * Normalizes a configured site URL (handles missing protocol, quotes,
 * whitespace, trailing slashes, or invalid strings) so metadataBase and
 * metadata routes never throw ERR_INVALID_URL during builds.
 */
export function resolveSiteUrl(rawValue?: string): string {
  const candidates = [
    rawValue,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
  ];

  for (const candidate of candidates) {
    if (!candidate) continue;

    const cleaned = candidate
      .trim()
      .replace(/^['"]+|['"]+$/g, "")
      .trim()
      .replace(/\/+$/, "");

    if (!cleaned || /^(undefined|null)$/i.test(cleaned)) continue;

    const withProtocol = /^https?:\/\//i.test(cleaned)
      ? cleaned
      : `${/^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(cleaned) ? "http" : "https"}://${cleaned}`;

    try {
      const parsed = new URL(withProtocol);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        return parsed.origin;
      }
    } catch {
      // Try next candidate or fall back to DEFAULT_SITE_URL
    }
  }

  return DEFAULT_SITE_URL;
}

export function getSiteUrl(): string {
  return resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
}

export function getMetadataBase(): URL {
  return new URL(getSiteUrl());
}

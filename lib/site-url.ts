const DEFAULT_SITE_URL = "https://htooaungkhant.dev";

/**
 * Normalizes a configured site URL (handles missing protocol, quotes,
 * whitespace, trailing slashes, or invalid strings) so metadataBase and
 * metadata routes never throw ERR_INVALID_URL during builds.
 */
export function resolveSiteUrl(rawValue?: string): string {
  if (!rawValue) return DEFAULT_SITE_URL;

  const cleaned = rawValue
    .trim()
    .replace(/^['"]+|['"]+$/g, "")
    .trim()
    .replace(/\/+$/, "");

  if (!cleaned || /^(undefined|null)$/i.test(cleaned)) {
    return DEFAULT_SITE_URL;
  }

  const withProtocol = /^https?:\/\//i.test(cleaned)
    ? cleaned
    : `${/^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(cleaned) ? "http" : "https"}://${cleaned}`;

  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.origin;
    }
  } catch {
    // Fall back to DEFAULT_SITE_URL on invalid input
  }

  return DEFAULT_SITE_URL;
}

export function getSiteUrl(): string {
  return resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
}

export function getMetadataBase(): URL {
  return new URL(getSiteUrl());
}

export type UtmData = {
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
};

const STORAGE_KEY = "guardioes_utm_v1";

function readFromUrl(): UtmData | null {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  const utmSource = params.get("utm_source");
  const utmMedium = params.get("utm_medium");
  const utmCampaign = params.get("utm_campaign");
  if (!utmSource && !utmMedium && !utmCampaign) return null;
  return { utmSource, utmMedium, utmCampaign };
}

export function getUtm(): UtmData {
  if (typeof window === "undefined") {
    return { utmSource: null, utmMedium: null, utmCampaign: null };
  }

  const fromUrl = readFromUrl();
  if (fromUrl) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fromUrl));
    } catch {
      // sessionStorage indisponível
    }
    return fromUrl;
  }

  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored) as UtmData;
  } catch {
    // sessionStorage indisponível
  }

  return { utmSource: null, utmMedium: null, utmCampaign: null };
}

export function getSource(defaultSource: string): string {
  if (typeof window === "undefined") return defaultSource;
  const params = new URLSearchParams(window.location.search);
  return params.get("src") || params.get("origem") || defaultSource;
}

export function normalizePhone(value: string): string {
  return value.replace(/[^\d+]/g, "").slice(0, 20);
}

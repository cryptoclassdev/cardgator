export interface GeoLocation {
  countryCode: string;
  countryName: string;
}

export async function detectCountry(): Promise<GeoLocation | null> {
  try {
    // Using ip-api.com (free, no API key required, 45 requests/minute limit)
    const response = await fetch("http://ip-api.com/json/?fields=countryCode,country", {
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    if (data.countryCode) {
      return {
        countryCode: data.countryCode,
        countryName: data.country,
      };
    }

    return null;
  } catch {
    // Silently fail - geolocation is a nice-to-have
    return null;
  }
}

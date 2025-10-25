// Constants
const USER_API_KEY = "cck-1425-MOCK-API-KEY-001";
const VERIFICATION_ENDPOINT_BASE_URL = "https://api.certified-content.com/v1/verify";

// State Machine
export enum VerificationState {
  LOADING,
  CERTIFIED,
  UNCERTIFIED,
  ERROR,
}

// URL Builder
export const buildVerificationUrl = (genContentId: string, userKey: string): string => {
  const url = new URL(VERIFICATION_ENDPOINT_BASE_URL);
  url.searchParams.append("genContentId", genContentId);
  url.searchParams.append("userKey", userKey);
  return url.toString();
};

// Key Decoding
export const decodeAndStripSalt = (obfuscatedKey: string): string => {
  try {
    const decodedKey = atob(obfuscatedKey);
    // A salt of 10 characters is applied to the beginning and end of the API key,
    // so this needs to be stripped out.
    return decodedKey.substring(10, decodedKey.length - 10);
  } catch (error) {
    console.error("Error decoding key:", error);
    return "";
  }
};

// Data Fetcher
export const fetchData = async (
  genContentId: string,
  userSecret?: string,
  proxyUrl?: string
): Promise<VerificationState> => {
  let apiKey = USER_API_KEY;

  if (proxyUrl) {
    // Secure Proxy Method: The key is handled by the proxy
    const response = await fetch(`${proxyUrl}?genContentId=${genContentId}`);
    if (response.ok) {
      return VerificationState.CERTIFIED;
    } else {
      return VerificationState.UNCERTIFIED;
    }
  } else if (userSecret) {
    apiKey = decodeAndStripSalt(userSecret);
  }

  const verificationUrl = buildVerificationUrl(genContentId, apiKey);

  let retries = 3;
  let delay = 1000;

  while (retries > 0) {
    try {
      const response = await fetch(verificationUrl);
      if (response.ok) {
        const data = await response.json();
        if (data.status === "CERTIFIED") {
          return VerificationState.CERTIFIED;
        } else {
          return VerificationState.UNCERTIFIED;
        }
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }

    retries--;
    if (retries > 0) {
      await new Promise(resolve => setTimeout(resolve, delay));
      delay *= 2; // Exponential backoff
    }
  }

  return VerificationState.ERROR;
};

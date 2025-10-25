export declare enum VerificationState {
    LOADING = 0,
    CERTIFIED = 1,
    UNCERTIFIED = 2,
    ERROR = 3
}
export declare const buildVerificationUrl: (genContentId: string, userKey: string) => string;
export declare const decodeAndStripSalt: (obfuscatedKey: string) => string;
export declare const fetchData: (genContentId: string, userSecret?: string, proxyUrl?: string) => Promise<VerificationState>;

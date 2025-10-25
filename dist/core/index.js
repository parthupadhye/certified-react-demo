var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
// Constants
var USER_API_KEY = "cck-1425-MOCK-API-KEY-001";
var VERIFICATION_ENDPOINT_BASE_URL = "https://api.certified-content.com/v1/verify";
// State Machine
export var VerificationState;
(function (VerificationState) {
    VerificationState[VerificationState["LOADING"] = 0] = "LOADING";
    VerificationState[VerificationState["CERTIFIED"] = 1] = "CERTIFIED";
    VerificationState[VerificationState["UNCERTIFIED"] = 2] = "UNCERTIFIED";
    VerificationState[VerificationState["ERROR"] = 3] = "ERROR";
})(VerificationState || (VerificationState = {}));
// URL Builder
export var buildVerificationUrl = function (genContentId, userKey) {
    var url = new URL(VERIFICATION_ENDPOINT_BASE_URL);
    url.searchParams.append("genContentId", genContentId);
    url.searchParams.append("userKey", userKey);
    return url.toString();
};
// Key Decoding
export var decodeAndStripSalt = function (obfuscatedKey) {
    try {
        var decodedKey = atob(obfuscatedKey);
        // A salt of 10 characters is applied to the beginning and end of the API key,
        // so this needs to be stripped out.
        return decodedKey.substring(10, decodedKey.length - 10);
    }
    catch (error) {
        console.error("Error decoding key:", error);
        return "";
    }
};
// Data Fetcher
export var fetchData = function (genContentId, userSecret, proxyUrl) { return __awaiter(void 0, void 0, void 0, function () {
    var apiKey, response, verificationUrl, retries, delay, response, data, error_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                apiKey = USER_API_KEY;
                if (!proxyUrl) return [3 /*break*/, 2];
                return [4 /*yield*/, fetch("".concat(proxyUrl, "?genContentId=").concat(genContentId))];
            case 1:
                response = _a.sent();
                if (response.ok) {
                    return [2 /*return*/, VerificationState.CERTIFIED];
                }
                else {
                    return [2 /*return*/, VerificationState.UNCERTIFIED];
                }
                return [3 /*break*/, 3];
            case 2:
                if (userSecret) {
                    apiKey = decodeAndStripSalt(userSecret);
                }
                _a.label = 3;
            case 3:
                verificationUrl = buildVerificationUrl(genContentId, apiKey);
                retries = 3;
                delay = 1000;
                _a.label = 4;
            case 4:
                if (!(retries > 0)) return [3 /*break*/, 13];
                _a.label = 5;
            case 5:
                _a.trys.push([5, 9, , 10]);
                return [4 /*yield*/, fetch(verificationUrl)];
            case 6:
                response = _a.sent();
                if (!response.ok) return [3 /*break*/, 8];
                return [4 /*yield*/, response.json()];
            case 7:
                data = _a.sent();
                if (data.status === "CERTIFIED") {
                    return [2 /*return*/, VerificationState.CERTIFIED];
                }
                else {
                    return [2 /*return*/, VerificationState.UNCERTIFIED];
                }
                _a.label = 8;
            case 8: return [3 /*break*/, 10];
            case 9:
                error_1 = _a.sent();
                console.error("Error fetching data:", error_1);
                return [3 /*break*/, 10];
            case 10:
                retries--;
                if (!(retries > 0)) return [3 /*break*/, 12];
                return [4 /*yield*/, new Promise(function (resolve) { return setTimeout(resolve, delay); })];
            case 11:
                _a.sent();
                delay *= 2; // Exponential backoff
                _a.label = 12;
            case 12: return [3 /*break*/, 4];
            case 13: return [2 /*return*/, VerificationState.ERROR];
        }
    });
}); };

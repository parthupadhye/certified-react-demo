/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */


function __esDecorate(ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
}
function __runInitializers(thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
}
function __setFunctionName(f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
}
function __awaiter(thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
}

function __generator(thisArg, body) {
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
}

typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

// Constants
var USER_API_KEY = "cck-1425-MOCK-API-KEY-001";
var VERIFICATION_ENDPOINT_BASE_URL = "https://api.certified-content.com/v1/verify";
// State Machine
var VerificationState;
(function (VerificationState) {
  VerificationState[VerificationState["LOADING"] = 0] = "LOADING";
  VerificationState[VerificationState["CERTIFIED"] = 1] = "CERTIFIED";
  VerificationState[VerificationState["UNCERTIFIED"] = 2] = "UNCERTIFIED";
  VerificationState[VerificationState["ERROR"] = 3] = "ERROR";
})(VerificationState || (VerificationState = {}));
// URL Builder
var buildVerificationUrl = function (genContentId, userKey) {
  var url = new URL(VERIFICATION_ENDPOINT_BASE_URL);
  url.searchParams.append("genContentId", genContentId);
  url.searchParams.append("userKey", userKey);
  return url.toString();
};
// Key Decoding
var decodeAndStripSalt = function (obfuscatedKey) {
  try {
    var decodedKey = atob(obfuscatedKey);
    // A salt of 10 characters is applied to the beginning and end of the API key,
    // so this needs to be stripped out.
    return decodedKey.substring(10, decodedKey.length - 10);
  } catch (error) {
    console.error("Error decoding key:", error);
    return "";
  }
};
// Data Fetcher
var fetchData = function (genContentId, userSecret, proxyUrl) {
  return __awaiter(void 0, void 0, void 0, function () {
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
          } else {
            return [2 /*return*/, VerificationState.UNCERTIFIED];
          }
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
          _a.trys.push([5, 9,, 10]);
          return [4 /*yield*/, fetch(verificationUrl)];
        case 6:
          response = _a.sent();
          if (!response.ok) return [3 /*break*/, 8];
          return [4 /*yield*/, response.json()];
        case 7:
          data = _a.sent();
          if (data.status === "CERTIFIED") {
            return [2 /*return*/, VerificationState.CERTIFIED];
          } else {
            return [2 /*return*/, VerificationState.UNCERTIFIED];
          }
        case 8:
          return [3 /*break*/, 10];
        case 9:
          error_1 = _a.sent();
          console.error("Error fetching data:", error_1);
          return [3 /*break*/, 10];
        case 10:
          retries--;
          if (!(retries > 0)) return [3 /*break*/, 12];
          return [4 /*yield*/, new Promise(function (resolve) {
            return setTimeout(resolve, delay);
          })];
        case 11:
          _a.sent();
          delay *= 2; // Exponential backoff
          _a.label = 12;
        case 12:
          return [3 /*break*/, 4];
        case 13:
          return [2 /*return*/, VerificationState.ERROR];
      }
    });
  });
};

export { VerificationState as V, __awaiter as _, __generator as a, __setFunctionName as b, __esDecorate as c, __runInitializers as d, buildVerificationUrl as e, fetchData as f, decodeAndStripSalt as g };
//# sourceMappingURL=index-DEeNLzg9.js.map

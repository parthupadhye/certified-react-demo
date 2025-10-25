import { V as VerificationState, _ as __awaiter, a as __generator, f as fetchData } from './index-DEeNLzg9.js';
import React, { useState, useRef, useEffect } from 'react';

var CertifiedContentBadge = function (_a) {
  var genContentId = _a.genContentId,
    userSecret = _a.userSecret,
    proxyUrl = _a.proxyUrl;
  var _b = useState(VerificationState.LOADING),
    verificationState = _b[0],
    setVerificationState = _b[1];
  var parentRef = useRef(null);
  useEffect(function () {
    var _a, _b;
    var secret = userSecret || ((_b = (_a = parentRef.current) === null || _a === void 0 ? void 0 : _a.parentElement) === null || _b === void 0 ? void 0 : _b.getAttribute('data-cc-secret')) || undefined;
    var verifyContent = function () {
      return __awaiter(void 0, void 0, void 0, function () {
        var state;
        return __generator(this, function (_a) {
          switch (_a.label) {
            case 0:
              setVerificationState(VerificationState.LOADING);
              return [4 /*yield*/, fetchData(genContentId, secret, proxyUrl)];
            case 1:
              state = _a.sent();
              setVerificationState(state);
              return [2 /*return*/];
          }
        });
      });
    };
    verifyContent();
  }, [genContentId, userSecret, proxyUrl]);
  var renderBadge = function () {
    switch (verificationState) {
      case VerificationState.CERTIFIED:
        return React.createElement("div", {
          style: {
            color: 'green'
          }
        }, "\u2713 Certified Content");
      case VerificationState.UNCERTIFIED:
        return React.createElement("div", {
          style: {
            color: 'red'
          }
        }, "! Uncertified Content");
      case VerificationState.ERROR:
        return React.createElement("div", {
          style: {
            color: 'orange'
          }
        }, "? Verification Error");
      case VerificationState.LOADING:
      default:
        return React.createElement("div", null, "... Loading");
    }
  };
  return React.createElement("div", {
    ref: parentRef
  }, renderBadge());
};

export { CertifiedContentBadge as default };
//# sourceMappingURL=react.js.map

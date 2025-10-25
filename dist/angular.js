import { _ as __awaiter, V as VerificationState, b as __setFunctionName, c as __esDecorate, d as __runInitializers, a as __generator, f as fetchData } from './index-DEeNLzg9.js';
import { Component, Input, signal } from '@angular/core';

var CertifiedContentBadge = function () {
  var _classDecorators = [Component({
    selector: 'certified-content-badge',
    standalone: true,
    template: "\n    <div>\n      {{ renderBadge() }}\n    </div>\n  "
  })];
  var _classDescriptor;
  var _classExtraInitializers = [];
  var _classThis;
  var _genContentId_decorators;
  var _genContentId_initializers = [];
  var _genContentId_extraInitializers = [];
  var _userSecret_decorators;
  var _userSecret_initializers = [];
  var _userSecret_extraInitializers = [];
  var _proxyUrl_decorators;
  var _proxyUrl_initializers = [];
  var _proxyUrl_extraInitializers = [];
  _classThis = /** @class */function () {
    function CertifiedContentBadge_1(el) {
      this.el = el;
      this.genContentId = __runInitializers(this, _genContentId_initializers, void 0);
      this.userSecret = (__runInitializers(this, _genContentId_extraInitializers), __runInitializers(this, _userSecret_initializers, void 0));
      this.proxyUrl = (__runInitializers(this, _userSecret_extraInitializers), __runInitializers(this, _proxyUrl_initializers, void 0));
      this.verificationState = (__runInitializers(this, _proxyUrl_extraInitializers), signal(VerificationState.LOADING));
    }
    CertifiedContentBadge_1.prototype.ngOnInit = function () {
      var _a;
      var secret = this.userSecret || ((_a = this.el.nativeElement.parentElement) === null || _a === void 0 ? void 0 : _a.getAttribute('data-cc-secret')) || undefined;
      this.verifyContent(secret);
    };
    CertifiedContentBadge_1.prototype.verifyContent = function (secret) {
      return __awaiter(this, void 0, void 0, function () {
        var state;
        return __generator(this, function (_a) {
          switch (_a.label) {
            case 0:
              this.verificationState.set(VerificationState.LOADING);
              return [4 /*yield*/, fetchData(this.genContentId, secret, this.proxyUrl)];
            case 1:
              state = _a.sent();
              this.verificationState.set(state);
              return [2 /*return*/];
          }
        });
      });
    };
    CertifiedContentBadge_1.prototype.renderBadge = function () {
      switch (this.verificationState()) {
        case VerificationState.CERTIFIED:
          return '✓ Certified Content';
        case VerificationState.UNCERTIFIED:
          return '! Uncertified Content';
        case VerificationState.ERROR:
          return '? Verification Error';
        case VerificationState.LOADING:
        default:
          return '... Loading';
      }
    };
    return CertifiedContentBadge_1;
  }();
  __setFunctionName(_classThis, "CertifiedContentBadge");
  (function () {
    var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
    _genContentId_decorators = [Input()];
    _userSecret_decorators = [Input()];
    _proxyUrl_decorators = [Input()];
    __esDecorate(null, null, _genContentId_decorators, {
      kind: "field",
      name: "genContentId",
      static: false,
      private: false,
      access: {
        has: function (obj) {
          return "genContentId" in obj;
        },
        get: function (obj) {
          return obj.genContentId;
        },
        set: function (obj, value) {
          obj.genContentId = value;
        }
      },
      metadata: _metadata
    }, _genContentId_initializers, _genContentId_extraInitializers);
    __esDecorate(null, null, _userSecret_decorators, {
      kind: "field",
      name: "userSecret",
      static: false,
      private: false,
      access: {
        has: function (obj) {
          return "userSecret" in obj;
        },
        get: function (obj) {
          return obj.userSecret;
        },
        set: function (obj, value) {
          obj.userSecret = value;
        }
      },
      metadata: _metadata
    }, _userSecret_initializers, _userSecret_extraInitializers);
    __esDecorate(null, null, _proxyUrl_decorators, {
      kind: "field",
      name: "proxyUrl",
      static: false,
      private: false,
      access: {
        has: function (obj) {
          return "proxyUrl" in obj;
        },
        get: function (obj) {
          return obj.proxyUrl;
        },
        set: function (obj, value) {
          obj.proxyUrl = value;
        }
      },
      metadata: _metadata
    }, _proxyUrl_initializers, _proxyUrl_extraInitializers);
    __esDecorate(null, _classDescriptor = {
      value: _classThis
    }, _classDecorators, {
      kind: "class",
      name: _classThis.name,
      metadata: _metadata
    }, null, _classExtraInitializers);
    _classThis = _classDescriptor.value;
    if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, {
      enumerable: true,
      configurable: true,
      writable: true,
      value: _metadata
    });
    __runInitializers(_classThis, _classExtraInitializers);
  })();
  return _classThis;
}();

export { CertifiedContentBadge };
//# sourceMappingURL=angular.js.map

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRateLimitStats = exports.registerSmartRateLimit = exports.smartRateLimitHook = void 0;
/**
 * Barrel export para middlewares
 */
var smart_rate_limit_js_1 = require("./smart-rate-limit.js");
Object.defineProperty(exports, "smartRateLimitHook", { enumerable: true, get: function () { return smart_rate_limit_js_1.smartRateLimitHook; } });
Object.defineProperty(exports, "registerSmartRateLimit", { enumerable: true, get: function () { return smart_rate_limit_js_1.registerSmartRateLimit; } });
Object.defineProperty(exports, "getRateLimitStats", { enumerable: true, get: function () { return smart_rate_limit_js_1.getRateLimitStats; } });
//# sourceMappingURL=index.js.map
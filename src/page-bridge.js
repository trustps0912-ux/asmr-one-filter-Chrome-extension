(() => {
  "use strict";
  if (window.__asmrFilterBridgeV250) return;
  window.__asmrFilterBridgeV250 = true;

  function isReviewMutation(method, rawUrl) {
    const verb = String(method || "GET").toUpperCase();
    if (verb === "GET" || verb === "HEAD" || verb === "OPTIONS") return false;
    try {
      const path = new URL(rawUrl, location.href).pathname.toLowerCase();
      return /\\/api\\/(?:review|reviews|rating|ratings|progress|work-progress|user-progress)(?:\\/|$)/.test(path);
    } catch (_) {
      return false;
    }
  }

  function notify(method, url, status) {
    window.postMessage({
      source:"asmr-one-filter-bridge",
      type:"review-mutated",
      method:String(method || "").toUpperCase(),
      status:Number(status) || 0
    }, "*");
  }

  const originalFetch = window.fetch;
  if (typeof originalFetch === "function") {
    window.fetch = function(input, init) {
      const url = typeof input === "string" || input instanceof URL ? String(input) : input?.url || "";
      const method = init?.method || input?.method || "GET";
      const shouldNotify = isReviewMutation(method, url);
      const result = Reflect.apply(originalFetch, this, arguments);
      if (shouldNotify && result?.then) {
        result.then(response => {
          if (response?.ok) notify(method, url, response.status);
        }).catch(() => {});
      }
      return result;
    };
  }

  const xhrOpen = XMLHttpRequest.prototype.open;
  const xhrSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function(method, url) {
    this.__asmrFilterMutation = {method, url, watch:isReviewMutation(method, url)};
    return Reflect.apply(xhrOpen, this, arguments);
  };
  XMLHttpRequest.prototype.send = function() {
    const details = this.__asmrFilterMutation;
    if (details?.watch) {
      this.addEventListener("loadend", () => {
        if (this.status >= 200 && this.status < 300) notify(details.method, details.url, this.status);
      }, {once:true});
    }
    return Reflect.apply(xhrSend, this, arguments);
  };
})();

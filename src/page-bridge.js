(() => {
  "use strict";
  if (window.__asmrFilterBridgeV262) return;
  window.__asmrFilterBridgeV262 = true;

  const MUTATION_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);
  const ALLOWED_FIELDS = new Set([
    "work_id", "workId", "workID", "id", "rating", "user_rating", "userRating",
    "progress", "user_progress", "userProgress", "source_id", "sourceId", "sourceID",
    "source_type", "sourceType", "source_url", "sourceUrl", "rj", "work", "review", "data", "result",
    "playlistID", "playlistId", "works", "work_ids", "workIds"
  ]);

  function isReviewMutation(method, rawUrl) {
    const verb = String(method || "GET").toUpperCase();
    if (!MUTATION_METHODS.has(verb)) return false;
    try {
      const url = new URL(rawUrl, location.href);
      const allowedApiHosts = new Set(["api.asmr.one", "api.asmr-100.com", "api.asmr-200.com", "api.asmr-300.com"]);
      const reviewPath = /(?:^|\/)(?:reviews?|ratings?|progress)(?:\/|$)/i.test(url.pathname);
      const playlistPath = /(?:^|\/)playlist\/(?:add-works-to-playlist|remove-works-from-playlist)\/?$/i.test(url.pathname);
      return (reviewPath || playlistPath) &&
        (url.hostname === location.hostname || allowedApiHosts.has(url.hostname.toLowerCase()));
    } catch (_) { return false; }
  }

  function pickFields(value, depth = 0) {
    if (!value || typeof value !== "object" || depth > 4) return null;
    if (Array.isArray(value)) return value.slice(0, 3).map(item => pickFields(item, depth + 1)).filter(Boolean);
    const result = {};
    for (const [key, item] of Object.entries(value)) {
      if (!ALLOWED_FIELDS.has(key)) continue;
      if (["work", "review", "data", "result"].includes(key) && item && typeof item === "object") {
        result[key] = pickFields(item, depth + 1);
      } else if (["works", "work_ids", "workIds"].includes(key) && Array.isArray(item)) {
        result[key] = item.slice(0, 100).map(value => {
          if (typeof value === "string" || typeof value === "number") return value;
          if (value && typeof value === "object") return pickFields(value, depth + 1);
          return null;
        }).filter(value => value !== null);
      } else if (["work_id", "workId", "workID", "id", "playlistID", "playlistId", "rating", "user_rating", "userRating", "progress", "user_progress", "userProgress", "source_id", "sourceId", "sourceID", "source_type", "sourceType", "source_url", "sourceUrl", "rj"].includes(key)) {
        if (typeof item === "string" || typeof item === "number" || item === null) result[key] = item;
      }
    }
    return Object.keys(result).length ? result : null;
  }

  function fieldsFromParams(params) {
    const object = {};
    for (const [key, value] of params.entries()) {
      if (Object.prototype.hasOwnProperty.call(object, key)) {
        if (!Array.isArray(object[key])) object[key] = [object[key]];
        object[key].push(value);
      } else object[key] = value;
    }
    return pickFields(object);
  }

  function parseBody(raw) {
    if (raw == null || typeof raw !== "string" || !raw || raw.length > 20000) return null;
    try { return pickFields(JSON.parse(raw)); } catch (_) {}
    try { return fieldsFromParams(new URLSearchParams(raw)); } catch (_) { return null; }
  }

  async function bodyFromFetch(input, init) {
    const raw = init?.body;
    if (typeof raw === "string") return parseBody(raw);
    if (raw && typeof URLSearchParams !== "undefined" && raw instanceof URLSearchParams) {
      return fieldsFromParams(raw);
    }
    if (raw && typeof FormData !== "undefined" && raw instanceof FormData) {
      const object = {};
      for (const [key, value] of raw.entries()) {
        if (Object.prototype.hasOwnProperty.call(object, key)) {
          if (!Array.isArray(object[key])) object[key] = [object[key]];
          object[key].push(value);
        } else object[key] = value;
      }
      return pickFields(object);
    }
    if (typeof Request !== "undefined" && input instanceof Request) {
      try { return parseBody(await input.clone().text()); } catch (_) {}
    }
    return null;
  }

  function notify(method, status, rawUrl, requestBody, responseBody) {
    let path = "";
    try { path = new URL(rawUrl, location.href).pathname; } catch (_) {}
    window.postMessage({
      source: "asmr-one-filter-bridge",
      type: /\/playlist\/(?:add-works-to-playlist|remove-works-from-playlist)\/?$/i.test(path)
        ? "playlist-mutated" : "review-mutated",
      method: String(method || "").toUpperCase(),
      status: Number(status) || 0,
      path,
      pageHref: location.href,
      requestBody: requestBody || null,
      responseBody: responseBody || null,
      body: requestBody || responseBody || null
    }, location.origin);
  }

  const originalFetch = window.fetch;
  if (typeof originalFetch === "function") {
    window.fetch = function(input, init) {
      const url = typeof input === "string" || input instanceof URL ? String(input) : input?.url || "";
      const method = init?.method || input?.method || "GET";
      if (!isReviewMutation(method, url)) return Reflect.apply(originalFetch, this, arguments);
      const bodyPromise = bodyFromFetch(input, init);
      const result = Reflect.apply(originalFetch, this, arguments);
      if (result?.then) {
        result.then(async response => {
          if (!response?.ok) return;
          let responseBody = null;
          try { responseBody = pickFields(await response.clone().json()); } catch (_) {}
          notify(method, response.status, url, await bodyPromise, responseBody);
        }).catch(() => {});
      }
      return result;
    };
  }

  const xhrOpen = XMLHttpRequest.prototype.open;
  const xhrSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function(method, url) {
    this.__asmrFilterMutation = {method, url, watch: isReviewMutation(method, url)};
    return Reflect.apply(xhrOpen, this, arguments);
  };
  XMLHttpRequest.prototype.send = function(body) {
    const details = this.__asmrFilterMutation;
    if (details?.watch) this.addEventListener("loadend", () => {
      if (this.status < 200 || this.status >= 300) return;
      let responseBody = null;
      try { responseBody = pickFields(JSON.parse(this.responseText)); } catch (_) {}
      let requestBody = null;
      if (typeof body === "string") requestBody = parseBody(body);
      else if (typeof URLSearchParams !== "undefined" && body instanceof URLSearchParams) requestBody = fieldsFromParams(body);
      else if (typeof FormData !== "undefined" && body instanceof FormData) {
        const object = {};
        for (const [key, value] of body.entries()) {
          if (Object.prototype.hasOwnProperty.call(object, key)) {
            if (!Array.isArray(object[key])) object[key] = [object[key]];
            object[key].push(value);
          } else object[key] = value;
        }
        requestBody = pickFields(object);
      }
      notify(details.method, this.status, details.url, requestBody, responseBody);
    }, {once: true});
    return Reflect.apply(xhrSend, this, arguments);
  };
})();
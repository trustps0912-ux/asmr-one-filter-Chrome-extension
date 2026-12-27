// MV3 service worker: cross-origin ASMR API requests belong here, not in a page content script.
const ALLOWED_API_HOSTS = new Set([
  "api.asmr.one", "api.asmr-100.com", "api.asmr-200.com", "api.asmr-300.com"
]);
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

function isAllowedHost(host) { return ALLOWED_API_HOSTS.has(host); }

async function fetchJson(host, path, token) {
  if (!isAllowedHost(host)) throw new Error(`不允许的 API 主机：${host}`);
  if (!path.startsWith('/api/') || path.includes('..')) throw new Error('非法 API 路径');

  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 25000);
      let response;
      try {
        response = await fetch(`https://${host}${path}`, {
          method: 'GET',
          headers: { 'Accept': 'application/json', 'Authorization': `Bearer ${token}` },
          credentials: 'include',
          cache: 'no-store',
          signal: controller.signal
        });
      } finally { clearTimeout(timeout); }

      if (response.status === 429 || response.status >= 500) {
        const retryHeader = Number(response.headers.get('Retry-After') || 0);
        const delay = retryHeader ? Math.min(retryHeader * 1000, 12000) : 500 * (2 ** attempt);
        lastError = new Error(`HTTP ${response.status} @ ${host}`);
        if (attempt < 2) { await sleep(delay); continue; }
        throw lastError;
      }

      const body = await response.text();
      if (!response.ok) {
        const message = `HTTP ${response.status} @ ${host}${body ? `：${body.slice(0, 180)}` : ''}`;
        const error = new Error(message);
        error.status = response.status;
        if ([400, 401, 403, 404].includes(response.status)) throw error;
        lastError = error;
        if (attempt < 2) { await sleep(350 * (attempt + 1)); continue; }
        throw error;
      }

      try { return {ok: true, data: body ? JSON.parse(body) : null, host}; }
      catch { throw new Error(`API 返回的不是 JSON @ ${host}`); }
    } catch (error) {
      lastError = error;
      if ([400, 401, 403, 404].includes(error?.status)) throw error;
      if (attempt < 2 && !String(error?.message || error).startsWith('HTTP 429')) {
        await sleep(350 * (attempt + 1));
      }
    }
  }
  throw lastError || new Error('API 请求失败');
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type !== 'ASMRO_FILTER_API_GET') return false;
  (async () => {
    const host = String(message.host || '');
    const path = String(message.path || '');
    const token = String(message.token || '');
    if (!token || token.length > 8192) throw new Error('没有有效的登录令牌，请先登录 ASMR.one。');
    return await fetchJson(host, path, token);
  })().then(sendResponse).catch(error => sendResponse({ok:false, error:String(error?.message || error)}));
  return true;
});

// Explicit user-triggered write: export review/progress buckets into a dedicated playlist.
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type !== 'ASMRO_FILTER_API_POST') return false;
  (async () => {
    const host = String(message.host || '');
    const path = String(message.path || '');
    const token = String(message.token || '');
    const body = message.body;
    if (!ALLOWED_API_HOSTS.has(host)) throw new Error(`不允许的 API 主机：${host}`);
    if (path !== '/api/review/export-review-works-to-playlist') throw new Error('拒绝未授权的写入路径');
    if (!token || token.length > 8192) throw new Error('没有有效的登录令牌');
    if (!body || !['rated','marked','listening','listened','replay','postponed'].includes(body.type) || !/^[a-zA-Z0-9-]{12,}$/.test(String(body.playlistID || ''))) {
      throw new Error('导出参数不合法');
    }
    const response = await fetch(`https://${host}${path}`, {
      method: 'POST',
      headers: { 'Accept':'application/json', 'Content-Type':'application/json', 'Authorization':`Bearer ${token}` },
      credentials: 'include',
      cache: 'no-store',
      body: JSON.stringify({type:body.type, playlistID:String(body.playlistID)})
    });
    const raw = await response.text();
    if (!response.ok) throw new Error(`导出 ${body.type} 失败：HTTP ${response.status}${raw ? ' — '+raw.slice(0,160) : ''}`);
    let data = null;
    try { data = raw ? JSON.parse(raw) : null; } catch (_) { data = raw; }
    return {ok:true, data, host};
  })().then(sendResponse).catch(error => sendResponse({ok:false, error:String(error?.message || error)}));
  return true;
});


// Native browser keyboard shortcuts are configured by the user in the browser's
// extension-shortcuts page. Route the selected command to the active site tab.
chrome.commands.onCommand.addListener((command) => {
  const action = command === 'force-refresh-filter-list' ? 'refresh'
    : command === 'toggle-same-rj' ? 'toggleSameRj' : '';
  if (!action) return;

  chrome.tabs.query({active:true,lastFocusedWindow:true}, (tabs) => {
    const activeTab = (tabs || []).find(tab => tab.active);
    const send = (tabId) => {
      if (!tabId) return;
      chrome.tabs.sendMessage(tabId, {type:'asmrf24:shortcut', action}, () => {
        // A non-ASMR tab simply has no receiver; do not surface an error.
        void chrome.runtime.lastError;
      });
    };
    if (activeTab?.id && isSiteUrl(activeTab.url || '')) {
      send(activeTab.id);
      return;
    }
    chrome.tabs.query({url:[
      'https://asmr.one/*','https://www.asmr.one/*',
      'https://asmr-100.com/*','https://www.asmr-100.com/*',
      'https://asmr-200.com/*','https://www.asmr-200.com/*',
      'https://asmr-300.com/*','https://www.asmr-300.com/*'
    ]}, (matches) => {
      const target = (matches || []).sort((a,b) => (Number(b.lastAccessed)||0) - (Number(a.lastAccessed)||0))[0];
      send(target?.id);
    });
  });
});

function isSiteUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && [
      'asmr.one','www.asmr.one','asmr-100.com','www.asmr-100.com',
      'asmr-200.com','www.asmr-200.com','asmr-300.com'
    ].includes(url.hostname.toLowerCase());
  } catch (_) { return false; }
}

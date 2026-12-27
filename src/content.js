(() => {
  "use strict";
  if (window.__asmrFilterV261Installed) return;
  window.__asmrFilterV261Installed = true;

  const VERSION = "2.6.2";
  const CACHE_KEY = "asmrFilterV24Cache";
  const STATUS_KEY = "asmrFilterV24Status";
  const PLAYLISTS_KEY = "asmrFilterBlockPlaylistsV1";
  const HIDDEN_ATTR = "data-asmrf-v24-hidden";
  const TTL_MS = 60 * 1000;
  const PROGRESS_FILTERS = globalThis.ASMRFilterProgressFilters;
  const PAGE_SIZE_CANDIDATES = [100, 50, 20, 10];
  const WORK_LINK_SELECTOR = 'a[href*="/work/"]';
  const DEFAULTS = {hideRated:true, hideMarked:true, hideListening:true, hideListened:true, hideReplay:true, hidePostponed:true, hideSameRj:true, hidePlaylistWorks:true, uiLanguage:"auto", filterMode:"realtime"};

  let settings = {...DEFAULTS};
  let apiHost = getApiHostForCurrentSite();
  let blockedIds = new Set();
  let blockedRjs = new Set();
  let blockPlaylists = [];
  let defaultMarkTargetId = "";
  let activeAccountKey = "";
  let uiLanguage = "en";
  let currentCache = null;
  let refreshPromise = null;
  let refreshRequested = false;
  let pendingReviewMutations = [];
  let pendingPlaylistMutations = [];
  let settingsReady = false;
  let recentPollTimer = 0;
  let recentPollBusy = false;
  let lastRecentPollAt = 0;
  const DELTA_POLL_MS = 2200;
  let lastRefreshAttemptAt = 0;
  let scanTimer = 0;
  let observer = null;
  let finishLoadingAfterScan = false;
  let pageLoadingActive = false;
  let pageLoadingTimer = 0;
  let pageLoadingHost = null;
  let pageLoadingRefs = null;
  let pageLoadingState = {title:tr("loadingTitle"), detail:tr("loadingDetail"), progress:null};
  const API_MAX_CONCURRENT = 4;
  let apiActiveRequests = 0;
  const apiRequestQueue = [];
  let stats = {accountWorks:0, rated:0, marked:0, listening:0, listened:0, replay:0, postponed:0, playlistWorks:0, playlistName:"", scanned:0, hidden:0, rjCount:0};
  let status = {message:"启动中…", error:"", stats, updatedAt:0};

  const log = (...args) => console.debug(`[ASMR Filter v${VERSION}]`, ...args);

  function getApiHostForCurrentSite() {
    const host = location.hostname.replace(/^www\./i, '').toLowerCase();
    if (host === 'asmr.one' || host === 'asmr-100.com' || host === 'asmr-200.com' || host === 'asmr-300.com') return `api.${host}`;
    return 'api.asmr.one';
  }

  function getToken() {
    const candidateKeys = ['jwt-token', 'token', 'access-token', 'accessToken'];
    for (const key of candidateKeys) {
      try {
        let raw = localStorage.getItem(key);
        if (!raw) continue;
        if (raw.startsWith('__q_strn|')) raw = raw.slice('__q_strn|'.length);
        if (raw.startsWith('"') && raw.endsWith('"')) { try { raw = JSON.parse(raw); } catch (_) {} }
        if (typeof raw === 'string' && raw.split('.').length === 3) return raw;
      } catch (_) {}
    }
    return null;
  }

  function fastHash(value) {
    let h = 2166136261;
    for (let i=0; i<value.length; i++) { h ^= value.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(16);
  }

  function accountKey(token) {
    try {
      const part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      const json = JSON.parse(atob(part.padEnd(Math.ceil(part.length/4)*4, '=')));
      const id = json.sub ?? json.user_id ?? json.userId ?? json.uid ?? json.id;
      if (id !== undefined && id !== null) return String(id);
    } catch (_) {}
    return fastHash(token);
  }

  async function withApiLimit(task) {
    await new Promise(resolve => {
      const enter = () => { apiActiveRequests++; resolve(); };
      if (apiActiveRequests < API_MAX_CONCURRENT && apiRequestQueue.length === 0) enter();
      else apiRequestQueue.push(enter);
    });
    try { return await task(); }
    finally {
      apiActiveRequests--;
      const next = apiRequestQueue.shift();
      if (next) next();
    }
  }

  function renderPageLoading() {
    if (!pageLoadingRefs) return;
    const {title, detail, fill} = pageLoadingRefs;
    title.textContent = pageLoadingState.title;
    detail.textContent = pageLoadingState.detail;
    const progress = Number.isFinite(pageLoadingState.progress)
      ? Math.max(0, Math.min(1, pageLoadingState.progress)) : null;
    fill.classList.toggle("indeterminate", progress === null);
    fill.style.width = progress === null ? "38%" : `${Math.round(progress * 100)}%`;
  }

  function mountPageLoading() {
    if (pageLoadingHost) return;
    if (!document.documentElement) {
      if (!pageLoadingTimer) {
        pageLoadingTimer = window.setTimeout(() => {
          pageLoadingTimer = 0;
          if (pageLoadingActive) mountPageLoading();
        }, 80);
      }
      return;
    }
    const host = document.createElement("div");
    host.setAttribute("data-asmr-one-filter-loading", "1");
    host.setAttribute("role", "status");
    host.setAttribute("aria-live", "polite");
    const shadow = host.attachShadow({mode:"closed"});
    const style = document.createElement("style");
    style.textContent = `
      :host{all:initial!important;position:fixed!important;top:max(10px,env(safe-area-inset-top))!important;left:50%!important;transform:translateX(-50%)!important;z-index:2147483647!important;display:block!important;width:min(520px,calc(100vw - 24px))!important;pointer-events:none!important;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif!important;color:#f8fafc!important}
      .panel{box-sizing:border-box;width:100%;padding:13px 16px 11px;border:1px solid rgba(148,163,184,.42);border-radius:14px;background:rgba(15,23,42,.97);box-shadow:0 12px 38px rgba(0,0,0,.34);backdrop-filter:blur(12px)}
      .heading{display:flex;align-items:center;gap:10px;font-size:13px;font-weight:750;line-height:1.4;letter-spacing:.01em}
      .spinner{width:16px;height:16px;flex:0 0 16px;border:2px solid rgba(191,219,254,.28);border-top-color:#93c5fd;border-radius:50%;animation:spin .8s linear infinite}
      .detail{margin:7px 0 9px 26px;color:#dbeafe;font-size:11px;line-height:1.5;overflow-wrap:anywhere}
      .track{height:5px;margin-left:26px;overflow:hidden;border-radius:99px;background:rgba(148,163,184,.22)}
      .fill{height:100%;border-radius:99px;background:linear-gradient(90deg,#60a5fa,#a78bfa);transition:width .18s ease}
      .fill.indeterminate{animation:loadbar 1.25s ease-in-out infinite}
      @keyframes spin{to{transform:rotate(360deg)}}
      @keyframes loadbar{0%{transform:translateX(-110%)}100%{transform:translateX(280%)}}
      @media(max-width:520px){.panel{padding:12px 13px 10px}.heading{font-size:12px}.detail{font-size:10px}}
      @media(prefers-reduced-motion:reduce){.spinner,.fill.indeterminate{animation:none}.fill.indeterminate{width:70%!important}}
    `;
    const panel = document.createElement("div");
    panel.className = "panel";
    const heading = document.createElement("div");
    heading.className = "heading";
    const spinner = document.createElement("span");
    spinner.className = "spinner";
    spinner.setAttribute("aria-hidden", "true");
    const title = document.createElement("span");
    heading.append(spinner, title);
    const detail = document.createElement("div");
    detail.className = "detail";
    const track = document.createElement("div");
    track.className = "track";
    const fill = document.createElement("div");
    fill.className = "fill indeterminate";
    track.append(fill);
    panel.append(heading, detail, track);
    shadow.append(style, panel);
    document.documentElement.appendChild(host);
    pageLoadingHost = host;
    pageLoadingRefs = {title, detail, fill};
    renderPageLoading();
  }

  function updatePageLoading(title, detail, progress = null) {
    pageLoadingState = {title, detail, progress};
    if (!pageLoadingActive) return;
    status.message = detail ? `${title}：${detail}` : title;
    publishStatus();
    if (pageLoadingRefs) renderPageLoading();
    else if (!pageLoadingTimer) {
      pageLoadingTimer = window.setTimeout(() => {
        pageLoadingTimer = 0;
        if (pageLoadingActive) mountPageLoading();
      }, 180);
    }
  }

  function startPageLoading(title, detail) {
    pageLoadingActive = true;
    updatePageLoading(title, detail, null);
  }

  function finishPageLoading() {
    pageLoadingActive = false;
    if (pageLoadingTimer) window.clearTimeout(pageLoadingTimer);
    pageLoadingTimer = 0;
    if (pageLoadingHost) pageLoadingHost.remove();
    pageLoadingHost = null;
    pageLoadingRefs = null;
  }

  async function apiGet(path) {
    const token = getToken();
    if (!token) throw new Error(tr("statusNoToken"));
    return withApiLimit(async () => {
      const result = await chrome.runtime.sendMessage({type:'ASMRO_FILTER_API_GET', host:apiHost, path, token});
      if (!result?.ok) throw new Error(result?.error || '后台 API 请求失败');
      return result.data;
    });
  }

  function normalizePlaylistId(input) {
    return globalThis.ASMRFilterPlaylists?.normalizePlaylistId(input) || "";
  }

  async function loadPlaylistConfig(legacyId = "") {
    const stored = await chrome.storage.local.get(PLAYLISTS_KEY);
    const exists = Array.isArray(stored?.[PLAYLISTS_KEY]);
    if (exists) {
      blockPlaylists = globalThis.ASMRFilterPlaylists?.normalizePlaylists(stored[PLAYLISTS_KEY]) || [];
    } else {
      const oldId = normalizePlaylistId(legacyId);
      blockPlaylists = oldId ? [{id:oldId,name:""}] : [];
      await chrome.storage.local.set({[PLAYLISTS_KEY]:blockPlaylists});
    }
    if (legacyId) await chrome.storage.sync.remove("blockPlaylistId");
  }

  async function apiPost(path, body) {
    const token = getToken();
    if (!token) throw new Error(tr("statusNoToken"));
    return withApiLimit(async () => {
      const result = await chrome.runtime.sendMessage({type:'ASMRO_FILTER_API_POST', host:apiHost, path, token, body});
      if (!result?.ok) throw new Error(result?.error || '后台 API 写入失败');
      return result.data;
    });
  }

  function unwrap(payload) {
    let value = payload;
    for (let i=0; i<5; i++) {
      if (value?.data && !Array.isArray(value.data) && typeof value.data === 'object') value = value.data;
      else if (value?.result && typeof value.result === 'object') value = value.result;
      else break;
    }
    return value || {};
  }

  function getWorks(payload) {
    const roots = [payload, payload?.data, payload?.result, payload?.data?.result];
    for (const root of roots) {
      if (Array.isArray(root)) return root;
      if (!root || typeof root !== 'object') continue;
      for (const key of ['works', 'reviews', 'items', 'rows', 'list']) {
        if (Array.isArray(root[key])) return root[key];
        if (root[key] && typeof root[key] === 'object') {
          for (const nestedKey of ['works', 'reviews', 'items', 'rows', 'list']) {
            if (Array.isArray(root[key][nestedKey])) return root[key][nestedKey];
          }
        }
      }
    }
    return [];
  }
  function getPagination(payload) {
    const roots = [payload, payload?.data, payload?.result, payload?.data?.result];
    for (const root of roots) if (root?.pagination) return root.pagination;
    if (payload?.works?.pagination) return payload.works.pagination;
    return {};
  }

  function numericId(value) {
    if (value === null || value === undefined || value === '') return null;
    const text = String(value).trim();
    return /^\d+$/.test(text) ? String(Number(text)) : null;
  }

  function normalizeRj(prefix, digits) {
    const n = Number(digits);
    if (!Number.isSafeInteger(n) || n <= 0) return null;
    const width = n < 1000000 ? 6 : n <= 100000000 ? 8 : String(n).length;
    return `${prefix.toUpperCase()}${String(n).padStart(width, '0')}`;
  }

  function parseRj(value) {
    if (value === null || value === undefined) return null;
    const match = String(value).toUpperCase().match(/(?:^|[^A-Z0-9])(RJ|VJ|BJ)[\s*_ -]?(\d{4,})(?!\d)/);
    return match ? normalizeRj(match[1], match[2]) : null;
  }

  function rjNumericId(code) {
    const match = String(code || '').match(/^(?:RJ|VJ|BJ)(\d+)$/);
    return match ? numericId(match[1]) : null;
  }

  function unwrapReviewWork(item) {
    let value = item;
    for (let i=0; i<4; i++) {
      if (value?.work && typeof value.work === 'object') value = value.work;
      else if (value?.review && typeof value.review === 'object') value = value.review;
      else break;
    }
    return value || {};
  }

  function getWorkId(item) {
    const work = unwrapReviewWork(item);
    const raw = work?.id ?? work?.work_id ?? work?.workId ?? item?.work_id ?? item?.workId;
    return numericId(raw);
  }


  function getSourceRj(item) {
    const work = unwrapReviewWork(item);
    const raw = work?.source_id ?? work?.sourceId ?? work?.sourceID ??
      item?.source_id ?? item?.sourceId ?? item?.sourceID;
    const fromValue = parseRj(raw) || parseRj(
      work?.source_url ?? work?.sourceUrl ?? item?.source_url ?? item?.sourceUrl
    );
    if (fromValue) return fromValue;
    const type = String(
      work?.source_type ?? work?.sourceType ?? item?.source_type ?? item?.sourceType ?? ''
    ).toUpperCase();
    if (raw !== null && raw !== undefined && /^\d+$/.test(String(raw)) && ['RJ','VJ','BJ'].includes(type)) {
      return normalizeRj(type, raw);
    }
    return parseRj(work?.title ?? work?.name ?? item?.title ?? item?.name);
  }

  function reviewProgress(item) {
    const work = unwrapReviewWork(item);
    return String(work?.progress ?? item?.progress ?? item?.user_progress ?? '').toLowerCase();
  }

  function reviewRating(item) {
    const work = unwrapReviewWork(item);
    const raw = work?.user_rating ?? work?.userRating ?? item?.user_rating ?? item?.userRating ?? item?.rating;
    return raw === null || raw === undefined ? 0 : Number(raw) || 0;
  }
  async function requestReviewPage(filter, page, pageSize, sort = "asc") {
    const query = new URLSearchParams({order:'id', sort, page:String(page), pageSize:String(pageSize)});
    if (filter) query.set('filter', filter);
    return apiGet(`/api/review?${query.toString()}`);
  }

  async function fetchAllReviewsForFilter(filter, pageSize) {
    const firstPayload = await requestReviewPage(filter, 1, pageSize);
    const firstRows = getWorks(firstPayload);
    const all = [...firstRows];
    const pagination = getPagination(firstPayload);
    const totalCount = Number(pagination.totalCount ?? pagination.total_count ?? pagination.total ?? 0);
    const actualPageSize = Number(pagination.pageSize ?? pagination.page_size ?? pageSize) || pageSize;
    const totalPages = totalCount > 0 && actualPageSize > 0
      ? Math.min(500, Math.ceil(totalCount / actualPageSize)) : 0;
    if (!firstRows.length || (totalPages && totalPages <= 1) || (!totalPages && firstRows.length < pageSize)) return all;

    let nextPage = 2;
    let finished = false;
    while (nextPage <= (totalPages || 500) && !finished) {
      const endPage = Math.min(nextPage + API_MAX_CONCURRENT - 1, totalPages || 500);
      const batch = await Promise.all(
        Array.from({length:endPage-nextPage+1}, (_,i)=>nextPage+i).map(async page => ({
          page, rows:getWorks(await requestReviewPage(filter, page, pageSize))
        }))
      );
      for (const result of batch) {
        if (!result.rows.length) { finished = true; break; }
        all.push(...result.rows);
        if (!totalPages && result.rows.length < pageSize) { finished = true; break; }
      }
      nextPage = endPage + 1;
    }
    return all;
  }

  async function fetchFilterWithPageSizeFallback(filter) {
    let lastError;
    for (const size of PAGE_SIZE_CANDIDATES) {
      try { return await fetchAllReviewsForFilter(filter, size); }
      catch (error) {
        lastError = error;
        if (!String(error?.message || error).includes('HTTP 400')) throw error;
      }
    }
    throw lastError || new Error(`无法读取 ${filter || 'all'} 名单`);
  }

  async function fetchPlaylistRowsPaged(playlistId, pageSizes, label) {
    let lastError;
    for (const size of pageSizes) {
      try {
        const firstPayload = await apiGet(`/api/playlist/get-playlist-works?${new URLSearchParams({id:playlistId,page:"1",pageSize:String(size)}).toString()}`);
        const firstRows = getWorks(firstPayload);
        const rows = [...firstRows];
        const pagination = getPagination(firstPayload);
        const totalCount = Number(pagination.totalCount ?? pagination.total_count ?? pagination.total ?? 0);
        const actualPageSize = Number(pagination.pageSize ?? pagination.page_size ?? size) || size;
        const totalPages = totalCount > 0 && actualPageSize > 0
          ? Math.min(500, Math.ceil(totalCount / actualPageSize)) : 0;
        let completedPages = 1;
        let nextPage = 2;
        let finished = !firstRows.length || (!totalPages && firstRows.length < size);

        updatePageLoading(tr("playlistLoadingTitle"), tr("playlistProgress").replace("{loaded}", String(rows.length)).replace("{total}", totalCount ? String(totalCount) : "?"), totalPages ? completedPages / totalPages : null);
        while (!finished && nextPage <= (totalPages || 500)) {
          const endPage = Math.min(nextPage + API_MAX_CONCURRENT - 1, totalPages || 500);
          const batch = await Promise.all(
            Array.from({length:endPage-nextPage+1}, (_,i)=>nextPage+i).map(async page => ({
              page, rows:getWorks(await apiGet(`/api/playlist/get-playlist-works?${new URLSearchParams({id:playlistId,page:String(page),pageSize:String(size)}).toString()}`))
            }))
          );
          for (const result of batch) {
            completedPages = result.page;
            if (!result.rows.length) { finished = true; break; }
            rows.push(...result.rows);
            if (!totalPages && result.rows.length < size) { finished = true; break; }
          }
          updatePageLoading(tr("playlistLoadingTitle"), tr("playlistProgressPage").replace("{loaded}", String(rows.length)).replace("{page}", String(completedPages)), totalPages ? Math.min(1, completedPages / totalPages) : null);
          nextPage = endPage + 1;
        }
        updatePageLoading(tr("playlistDone").replace("{count}", String(rows.length)), tr("loadingApplying"), 1);
        return rows;
      } catch (error) {
        lastError = error;
        if (!String(error?.message || error).includes('HTTP 400')) throw error;
      }
    }
    throw lastError || new Error(`${label}读取失败`);
  }
  function collectRows(rows) {
    const ids = new Set();
    const rjs = new Set();
    const workMap = {};
    for (const row of rows || []) {
      const id = getWorkId(row);
      const rj = getSourceRj(row);
      if (id) ids.add(id);
      if (id && rj) workMap[id] = rj;
      if (rj) rjs.add(rj);
    }
    const mappedRjs = new Set(Object.values(workMap));
    const rjOrphans = [...rjs].filter(code => !mappedRjs.has(code));
    return {ids:[...ids], rjs:[...rjs], workMap, rjOrphans, count:ids.size};
  }

  function mergeCollectedBuckets(buckets) {
    const ids = new Set();
    const workMap = {};
    const rjOrphans = new Set();
    for (const bucket of Object.values(buckets || {})) {
      for (const id of bucket?.ids || []) ids.add(String(id));
      Object.assign(workMap, bucket?.workMap || {});
      for (const rj of bucket?.rjOrphans || []) if (rj) rjOrphans.add(rj);
    }
    const rjs = [...new Set([...Object.values(workMap).filter(Boolean), ...rjOrphans])];
    return {ids:[...ids], rjs, workMap, rjOrphans:[...rjOrphans], count:ids.size};
  }

  async function loadDefaultMarkTargetId() {
    const configuredSystemList = blockPlaylists.find(item => item.name === "__SYS_PLAYLIST_MARKED");
    if (configuredSystemList?.id) defaultMarkTargetId = configuredSystemList.id;
    try {
      const payload = unwrap(await apiGet('/api/playlist/get-default-mark-target-playlist'));
      const candidate = payload?.id ?? payload?.playlistID ?? payload?.playlistId ?? payload?.playlist?.id;
      const id = normalizePlaylistId(candidate);
      if (id) defaultMarkTargetId = id;
    } catch (error) {
      log('could not resolve default mark target playlist', error?.message || error);
    }
    return defaultMarkTargetId;
  }

  async function fetchPlaylistWorks(playlistId) {
    const normalized = normalizePlaylistId(playlistId);
    if (!normalized) throw new Error('播放列表 URL/ID 格式不正确');
    const metadataPromise = apiGet('/api/playlist/get-playlist-metadata?id=' + encodeURIComponent(normalized))
      .then(unwrap).catch(() => null);
    const rows = await fetchPlaylistRowsPaged(normalized, [50,20,10], "自定义屏蔽歌单");
    const metadata = await metadataPromise;
    return {rows, playlistId:normalized, name:metadata?.name || '', privacy:metadata?.privacy ?? null};
  }

  async function exportAllReviewStatesToPlaylist(playlistId) {
    const id = normalizePlaylistId(playlistId);
    if (!id) throw new Error('请先填写有效的播放列表链接或 ID');
    const sources = ['rated','marked','listening','listened','replay','postponed'];
    const completed = [];
    for (const source of sources) {
      await apiPost('/api/review/export-review-works-to-playlist', {type:source, playlistID:id});
      completed.push(source);
      await new Promise(resolve => setTimeout(resolve, 180));
    }
    return {playlistId:id, completed};
  }

  function rebuildBlockedSets() {
    const filters = currentCache?.filters;
    const ids = new Set();
    const rjs = new Set();
    const enabled = [
      ["rated", settings.hideRated],
      ["marked", settings.hideMarked],
      ["listening", settings.hideListening],
      ["listened", settings.hideListened],
      ["replay", settings.hideReplay],
      ["postponed", settings.hidePostponed],
      ["playlist", settings.hidePlaylistWorks]
    ];
    for (const [name, isEnabled] of enabled) {
      if (!isEnabled || !filters?.[name]) continue;
      for (const id of filters[name].ids || []) ids.add(numericId(id));
      if (settings.hideSameRj) {
        for (const rj of filters[name].rjs || []) rjs.add(parseRj(rj));
      }
    }
    blockedIds = new Set([...ids].filter(Boolean));
    blockedRjs = new Set([...rjs].filter(Boolean));
    stats.rjCount = blockedRjs.size;
  }

  async function loadCompleteAccountLists() {
    const errors = [];
    const configuredPlaylists = blockPlaylists.map(item => item.id);
    updatePageLoading(
      tr("loadingRecordsTitle"),
      configuredPlaylists.length ? tr("loadingRecordsPlaylist") : tr("loadingRecords"),
      null
    );

    const allPromise = fetchFilterWithPageSizeFallback(null)
      .then(rows => ({rows})).catch(error => ({error}));
    const progressPromise = Promise.all(PROGRESS_FILTERS.map(async progress => {
      try {
        return {progress, rows:await fetchFilterWithPageSizeFallback(progress)};
      } catch (error) {
        errors.push(progress + ' 状态读取失败：' + error.message);
        return {progress, error};
      }
    }));
    const playlistsPromise = Promise.all(configuredPlaylists.map(async id => {
      try { return {id, info:await fetchPlaylistWorks(id)}; }
      catch (error) { return {id, error}; }
    }));

    const [allResult, progressResults, playlistResults] = await Promise.all([
      allPromise, progressPromise, playlistsPromise
    ]);
    const filters = {};
    const allRows = allResult.rows || [];
    if (allResult.error) errors.push('账号评分记录读取失败：' + allResult.error.message);
    const ratedRows = allRows.filter(row => reviewRating(row) > 0);
    filters.rated = collectRows(ratedRows);

    for (const result of progressResults) {
      filters[result.progress] = collectRows(result.rows || []);
    }

    const playlistBuckets = {};
    const playlistNames = [];
    for (const id of configuredPlaylists) {
      const previous = currentCache?.playlistBuckets?.[id];
      playlistBuckets[id] = previous ? JSON.parse(JSON.stringify(previous)) : collectRows([]);
    }
    for (const result of playlistResults) {
      if (result.info) {
        playlistBuckets[result.id] = collectRows(result.info.rows);
        playlistNames.push(result.info.name || result.id);
      } else {
        errors.push('播放列表 ' + result.id + ' 读取失败：' + (result.error?.message || '未知错误'));
      }
    }
    filters.playlist = mergeCollectedBuckets(playlistBuckets);

    const accountIds = new Set();
    for (const name of ['rated', ...PROGRESS_FILTERS]) {
      for (const id of filters[name].ids) accountIds.add(id);
    }
    const counts = {
      all:allRows.length,
      accountWorks:accountIds.size,
      rated:filters.rated.count,
      marked:filters.marked.count,
      listening:filters.listening.count,
      listened:filters.listened.count,
      replay:filters.replay.count,
      postponed:filters.postponed.count,
      playlistWorks:filters.playlist.count,
      playlistName:playlistNames.join("、"),
      playlistIds:configuredPlaylists
    };
    const complete = !allResult.error &&
      progressResults.every(result => Array.isArray(result.rows)) &&
      playlistResults.every(result => !!result.info);

    updatePageLoading(
      errors.length ? tr("loadingPartial") : tr("loadingDone"),
      tr("loadingApplying"),
      1
    );
    return {filters, counts, errors, complete, playlistBuckets};
  }

  function createCache(data, token) {
    return {
      version:12,
      account:accountKey(token),
      timestamp:Date.now(),
      filters:data.filters,
      playlistBuckets:data.playlistBuckets || {},
      counts:data.counts,
      total:data.counts.accountWorks + data.counts.playlistWorks,
      sourceErrors:data.errors,
      complete:!!data.complete,
      playlistId:data.counts.playlistId || '',
      playlistWorks:data.counts.playlistWorks || 0,
      playlistName:data.counts.playlistName || '',
      playlistPrivacy:data.counts.playlistPrivacy ?? null,
      playlistIds:data.counts.playlistIds || []
    };
  }

  function applyCache(cache) {
    const token = getToken();
    const required = ['rated','marked','listening','listened','replay','postponed','playlist'];
    const configuredPlaylistIds = blockPlaylists.map(item => item.id);
    if (!cache || cache.version !== 12 || !Array.isArray(cache.playlistIds) ||
        cache.playlistIds.length !== configuredPlaylistIds.length ||
        cache.playlistIds.some((id,index) => id !== configuredPlaylistIds[index]) ||
        !cache.filters || !cache.playlistBuckets || typeof cache.playlistBuckets !== "object" ||
        !configuredPlaylistIds.every(id => !!cache.playlistBuckets[id]) ||
        !required.every(key => Array.isArray(cache.filters[key]?.ids) &&
          Array.isArray(cache.filters[key]?.rjs) &&
          cache.filters[key]?.workMap && typeof cache.filters[key].workMap === "object" &&
          Array.isArray(cache.filters[key]?.rjOrphans)) ||
        !token || cache.account !== accountKey(token)) return false;

    currentCache = cache;
    stats = {
      ...stats,
      accountWorks:cache.counts?.accountWorks ?? 0,
      rated:cache.counts?.rated ?? 0,
      marked:cache.counts?.marked ?? 0,
      listening:cache.counts?.listening ?? 0,
      listened:cache.counts?.listened ?? 0,
      replay:cache.counts?.replay ?? 0,
      postponed:cache.counts?.postponed ?? 0,
      playlistWorks:cache.playlistWorks ?? cache.counts?.playlistWorks ?? 0,
      playlistName:cache.playlistName || cache.counts?.playlistName || '',
      playlistPrivacy:cache.playlistPrivacy ?? cache.counts?.playlistPrivacy ?? null,
      playlistName:cache.counts?.playlistName || ""
    };
    rebuildBlockedSets();
    status.message = '已应用本地名单：账号记录 ' + stats.accountWorks + ' 部；当前启用过滤 ' + blockedIds.size + ' 个作品 ID';
    status.error = (cache.sourceErrors || []).join('\n');
    if (!cache.complete) {
      status.error = [status.error, '部分账号记录来源尚未完整读取；当前已取得的数据仍会过滤，并在冷却后重试。'].filter(Boolean).join('\n');
    }
    status.updatedAt = cache.timestamp;
    publishStatus();
    queueScan();
    return true;
  }
  function publishStatus() {
    status.stats = {
      ...stats,
      rjCount:blockedRjs.size,
      cacheAgeMinutes:currentCache ? Math.floor((Date.now()-currentCache.timestamp)/60000) : null,
      apiHost,
      playlistWorks:stats.playlistWorks ?? currentCache?.playlistWorks ?? 0,
      playlistName:stats.playlistName ?? currentCache?.playlistName ?? '',
      playlistPrivacy:stats.playlistPrivacy ?? currentCache?.playlistPrivacy ?? null
    };
    chrome.storage.local.set({[STATUS_KEY]:status});
  }

  function routeInfo(anchor) {
    const href = anchor?.getAttribute('href') || '';
    const match = href.match(/\/work\/((?:RJ|VJ|BJ)[\s*_ -]?\d{4,}|\d+)(?:[/?#]|$)/i);
    if (!match) return null;
    const code = parseRj(match[1]);
    // RJ/VJ/BJ codes are source identifiers, never ordinary work IDs.
    return {id:code ? null : numericId(match[1]), rj:code};
  }

  function getWorkLinks(element) {
    const anchors = [];
    if (element?.matches?.(WORK_LINK_SELECTOR)) anchors.push(element);
    anchors.push(...(element?.querySelectorAll?.(WORK_LINK_SELECTOR) || []));
    return anchors;
  }

  function findInnerCard(anchor) {
    return anchor.closest(
      '.work-card-intersection, .q-card, article, li, [class*="work-card"], [class*="WorkCard"], [class*="work-item"], [class*="WorkItem"]'
    ) || anchor.parentElement?.parentElement || anchor.parentElement || anchor;
  }

  let linkCountCache = null;
  function directWorkLinkCount(element) {
    if (linkCountCache?.has(element)) return linkCountCache.get(element);
    const keys = new Set();
    if (element?.matches?.(WORK_LINK_SELECTOR)) {
      const route = routeInfo(element);
      if (route) keys.add(route.id || route.rj || element.getAttribute("href"));
    }
    for (const anchor of element?.querySelectorAll?.(WORK_LINK_SELECTOR) || []) {
      const route = routeInfo(anchor);
      if (route) keys.add(route.id || route.rj || anchor.getAttribute("href"));
    }
    const count = keys.size;
    if (linkCountCache) linkCountCache.set(element, count);
    return count;
  }

  function isSafeFilterCell(element) {
    if (!element || element === document.body || element === document.documentElement) return false;
    if (element.matches?.("main,header,nav,aside,#app,#q-app,.q-layout,.q-page-container,.q-header,.q-drawer,[role='banner']")) return false;
    if (element.querySelector?.(".q-header,.q-drawer,[role='banner'],nav,aside")) return false;
    return directWorkLinkCount(element) === 1;
  }

  function isQuasarColumn(element) {
    const className = typeof element?.className === 'string' ? element.className : '';
    return /(?:^|\s)col(?:-(?:xs|sm|md|lg|xl)-(?:\d+|auto))?(?:\s|$)/.test(className);
  }

  // v1.8 layout strategy: select the outer Quasar column/grid cell, not the inner card.
  function findLayoutCell(anchor) {
    const inner = findInnerCard(anchor);
    let node = inner;
    let best = inner;
    for (let depth = 0; node && node !== document.body && depth < 12; depth++, node = node.parentElement) {
      const linkCount = directWorkLinkCount(node);
      if (linkCount === 0 || linkCount > 8) continue;
      if (isQuasarColumn(node) && isSafeFilterCell(node)) return node;
      const parent = node.parentElement;
      if (!parent) continue;
      const siblings = [...parent.children].filter(child => directWorkLinkCount(child) > 0 && directWorkLinkCount(child) <= 8);
      if (siblings.length >= 3 && siblings.includes(node)) {
        const counts = siblings.map(directWorkLinkCount);
        const average = counts.reduce((a,b)=>a+b,0) / counts.length;
        if (Math.max(...counts) <= 8 && average <= 6 && isSafeFilterCell(node)) best = node;
      }
    }
    const grid = inner.closest('.q-row, .row, .q-col-gutter-md, .q-col-gutter-sm, [class*="grid"], [class*="masonry"]');
    if (grid) {
      let child = inner;
      while (child.parentElement && child.parentElement !== grid) child = child.parentElement;
      if (child.parentElement === grid && isSafeFilterCell(child)) return child;
    }
    return (best && isSafeFilterCell(best)) ? best : (isSafeFilterCell(inner) ? inner : anchor);
  }


  function codesFromCard(anchor, route) {
    if (route?.rj) return [route.rj];
    const text = (anchor?.getAttribute('href') || '') + ' ' + (anchor?.textContent || '');
    const matches = text.match(/(?:^|[^A-Z0-9])(?:RJ|VJ|BJ)[\s*_ -]?\d{4,}(?!\d)/gi) || [];
    const codes = new Set(matches.map(parseRj).filter(Boolean));
    // Ambiguous cards are intentionally ignored to avoid cross-work false positives.
    return codes.size === 1 ? [...codes] : [];
  }

  function tr(key) {
    return globalThis.ASMRFilterI18n?.t(key, uiLanguage) || key;
  }

  function isFilterableWorksPage() {
    return !!globalThis.ASMRFilterRoutes?.isFilterableWorksPage(location);
  }

  function restoreHiddenCards() {
    document.querySelectorAll('[data-asmrf-v24-hidden="1"],[data-asmrf-v23-hidden="1"],[data-asmrf-v21-hidden="1"]').forEach(node => {
      node.removeAttribute("data-asmrf-v24-hidden");
      node.removeAttribute("data-asmrf-v23-hidden");
      node.removeAttribute("data-asmrf-v21-hidden");
    });
  }

  function removeObsoleteManualControls() {
    document.querySelectorAll('[data-asmrf-manual-host="1"]').forEach(host => {
      const cell = host.parentElement;
      host.remove();
      if (cell?.dataset.asmrfManualPosition === "1") {
        cell.style.removeProperty("position");
        delete cell.dataset.asmrfManualPosition;
      }
    });
  }

  function scan() {
    linkCountCache = new WeakMap();
    restoreHiddenCards();
    removeObsoleteManualControls();

    if (!isFilterableWorksPage()) {
      stats.scanned = 0;
      stats.hidden = 0;
      status.message = tr("statusOtherPage");
      publishStatus();
      finishLoadingAfterScan = false;
      if (pageLoadingActive) finishPageLoading();
      linkCountCache = null;
      return;
    }

    const anchors = [...document.querySelectorAll(WORK_LINK_SELECTOR)];
    const seen = new Set();
    const hidden = new Set();
    let scanned = 0;
    try {
      for (const anchor of anchors) {
        const route = routeInfo(anchor);
        if (!route) continue;
        const cell = findLayoutCell(anchor);
        if (!cell || seen.has(cell)) continue;
        seen.add(cell);
        scanned++;
        const codes = codesFromCard(anchor, route);
        const cardWorkId = getCardWorkId(anchor);
        const idMatch = (!!route.id && blockedIds.has(route.id)) || (!!cardWorkId && blockedIds.has(cardWorkId));
        const rjMatch = settings.hideSameRj && codes.some(code => blockedRjs.has(code));
        if (idMatch || rjMatch) {
          cell.setAttribute(HIDDEN_ATTR, "1");
          hidden.add(cell);
        }
      }
    } finally {
      linkCountCache = null;
    }

    stats.scanned = scanned;
    stats.hidden = hidden.size;
    status.message = tr("statusScan")
      .replace("{scanned}", String(scanned))
      .replace("{hidden}", String(hidden.size))
      .replace("{ids}", String(blockedIds.size))
      .replace("{rj}", String(blockedRjs.size));
    publishStatus();
    if (finishLoadingAfterScan) {
      finishLoadingAfterScan = false;
      finishPageLoading();
    }
  }

  function queueScan() {
    clearTimeout(scanTimer);
    const delay = settings.filterMode === "realtime" ? 42 : 105;
    scanTimer = setTimeout(scan, delay);
  }

  function flushPendingReviewMutations() {
    if (!settingsReady || refreshPromise ||
        (!pendingReviewMutations.length && !pendingPlaylistMutations.length)) return;
    const queuedReview = pendingReviewMutations.splice(0);
    const queuedPlaylists = pendingPlaylistMutations.splice(0);
    window.setTimeout(() => {
      for (const eventData of queuedReview) {
        handleReviewMutation(eventData).catch(error => log("queued review update failed", error));
      }
      for (const eventData of queuedPlaylists) {
        handlePlaylistMutation(eventData).catch(error => log("queued playlist update failed", error));
      }
    }, 0);
  }

  async function refreshNow(force=true, silent=false) {
    if (refreshPromise) {
      if (force) refreshRequested = true;
      return refreshPromise;
    }
    const token = getToken();
    if (!token) {
      status.message=tr("statusNoToken");
      status.error=tr("statusNoToken");
      publishStatus();
      return;
    }
    if (!force && currentCache && Date.now()-currentCache.timestamp < TTL_MS) return;
    if (!force && lastRefreshAttemptAt && Date.now()-lastRefreshAttemptAt < 60 * 1000) return;

    lastRefreshAttemptAt = Date.now();
    const showPageProgress = isFilterableWorksPage() && !silent;
    refreshPromise = (async()=>{
      status.error='';
      if (showPageProgress) startPageLoading(tr("loadingTitle"), tr("loadingDetail"));
      try {
        const data = await loadCompleteAccountLists();
        const cache = createCache(data, token);
        await chrome.storage.local.set({[CACHE_KEY]:cache});
        finishLoadingAfterScan = showPageProgress;
        applyCache(cache);
        status.message = tr("statusUpdated").replace("{count}", String(cache.total));
        if (data.errors.length) status.error = data.errors.join('\n');
        if (!cache.complete) status.error = [status.error, '部分记录源未成功读取；已取得的数据仍会依所选条件过滤。'].filter(Boolean).join('\n');
        updatePageLoading(
          data.errors.length ? tr("loadingPartial") : tr("loadingDone"),
          tr("loadingApplying"),
          1
        );
        publishStatus();
      } catch (error) {
        status.error = String(error?.message || error);
        status.message = blockedIds.size ? '网络更新失败，继续使用上次缓存' : '账号名单读取失败';
        finishLoadingAfterScan = showPageProgress;
        if (showPageProgress) {
          updatePageLoading(tr("loadingFailed"), tr("loadingFailedDetail"), 1);
        }
        queueScan();
        publishStatus();
        log('refresh failed', error);
      }
    })().finally(()=>{
      refreshPromise = null;
      flushPendingReviewMutations();
      if (refreshRequested) {
        refreshRequested = false;
        window.setTimeout(() => refreshNow(true, true), 50);
      }
    });
    return refreshPromise;
  }

  async function loadCacheAndMaybeRefresh() {
    const stored = await chrome.storage.local.get(CACHE_KEY);
    const cache = stored?.[CACHE_KEY];
    const cacheApplied = applyCache(cache);
    if (isFilterableWorksPage()) {
      // A real document reload always performs one forced full refresh. The previous
      // cache is applied first so filtering remains active while the new baseline loads.
      refreshNow(true, false);
      return;
    }
    if (!cacheApplied || !cache.complete || Date.now() - Number(cache.timestamp || 0) >= TTL_MS) {
      refreshNow(!cacheApplied, true);
    }
  }

  function pageRouteRj() {
    return parseRj(location.pathname);
  }

  function resolveMutationRj(mutation, workId) {
    const direct = parseRj(mutation?.rj || mutation?.source_url || mutation?.sourceUrl);
    if (direct) return direct;
    const sourceId = mutation?.source_id ?? mutation?.sourceId;
    const sourceType = String(mutation?.source_type ?? mutation?.sourceType ?? "").toUpperCase();
    if (sourceId !== undefined && sourceId !== null && /^\d+$/.test(String(sourceId)) &&
        ["RJ","VJ","BJ"].includes(sourceType)) return normalizeRj(sourceType, sourceId);

    // A work that already exists in the account cache has an exact work-ID → RJ mapping.
    for (const bucket of Object.values(currentCache?.filters || {})) {
      const cachedRj = bucket?.workMap?.[String(workId)];
      if (cachedRj) return parseRj(cachedRj);
    }

    const fromPage = pageRouteRj();
    if (fromPage) return fromPage;
    for (const anchor of document.querySelectorAll(WORK_LINK_SELECTOR)) {
      const route = routeInfo(anchor);
      if (route?.id === workId && route.rj) return route.rj;
      const parent = anchor.closest("[data-work-id],[data-workid],[data-id]");
      const cardId = numericId(parent?.getAttribute("data-work-id") || parent?.getAttribute("data-workid") || parent?.getAttribute("data-id"));
      if (cardId === workId) return codesFromCard(anchor, route)[0] || null;
    }
    return null;
  }

  function getCardWorkId(anchor) {
    const node = anchor?.closest?.('[data-work-id],[data-workid],[data-id]');
    if (!node) return null;
    return numericId(node.getAttribute('data-work-id') || node.getAttribute('data-workid') || node.getAttribute('data-id'));
  }

  function scanAffectedWork(workId, rj) {
    if (!isFilterableWorksPage()) return;
    linkCountCache = new WeakMap();
    const seen = new Set();
    for (const anchor of document.querySelectorAll(WORK_LINK_SELECTOR)) {
      const route = routeInfo(anchor);
      const cardCodes = codesFromCard(anchor, route);
      const matchesTarget = (workId && (route?.id === workId || getCardWorkId(anchor) === workId)) ||
        (rj && (route?.rj === rj || cardCodes.includes(rj)));
      if (!matchesTarget) continue;
      const cell = findLayoutCell(anchor);
      if (!cell || seen.has(cell)) continue;
      seen.add(cell);
      const cardWorkId = getCardWorkId(anchor);
      const idMatch = (!!route?.id && blockedIds.has(route.id)) || (!!cardWorkId && blockedIds.has(cardWorkId));
      const rjMatch = settings.hideSameRj && cardCodes.some(code => blockedRjs.has(code));
      if (idMatch || rjMatch) cell.setAttribute(HIDDEN_ATTR, "1");
      else cell.removeAttribute(HIDDEN_ATTR);
    }
    linkCountCache = null;
    stats.hidden = document.querySelectorAll(`[${HIDDEN_ATTR}="1"]`).length;
    stats.rjCount = blockedRjs.size;
    publishStatus();
  }

  function updateStatsFromCache(cache) {
    stats.accountWorks = cache.counts?.accountWorks ?? stats.accountWorks;
    stats.rated = cache.counts?.rated ?? stats.rated;
    stats.marked = cache.counts?.marked ?? stats.marked;
    stats.listening = cache.counts?.listening ?? stats.listening;
    stats.listened = cache.counts?.listened ?? stats.listened;
    stats.replay = cache.counts?.replay ?? stats.replay;
    stats.postponed = cache.counts?.postponed ?? stats.postponed;
    stats.playlistWorks = cache.counts?.playlistWorks ?? stats.playlistWorks;
  }

  async function persistAndApplyMutations(mutations) {
    if (!mutations?.length || !currentCache?.complete) return [];
    const normalized = [];
    const seen = new Set();
    for (const item of mutations) {
      const workId = numericId(item?.workId);
      if (!workId || seen.has(workId) || (!item.hasRating && !item.hasProgress)) continue;
      seen.add(workId);
      const rj = resolveMutationRj(item, workId);
      normalized.push({...item, workId, rj:parseRj(item.rj || rj)});
    }
    if (!normalized.length) return [];
    const next = globalThis.ASMRFilterRealtimeReview?.applyMutationsToCache(currentCache, normalized);
    if (!next) return [];
    currentCache = next;
    updateStatsFromCache(next);
    rebuildBlockedSets();
    for (const item of normalized) scanAffectedWork(item.workId, item.rj);
    await chrome.storage.local.set({[CACHE_KEY]:next});
    return normalized;
  }

  async function persistAndApplyPlaylistMutation(mutation, isDefaultMarkTarget = false) {
    if (!currentCache?.complete) return [];
    const next = globalThis.ASMRFilterRealtimeReview?.applyPlaylistMutationToCache(
      currentCache, mutation, isDefaultMarkTarget
    );
    if (!next) return [];
    currentCache = next;
    updateStatsFromCache(next);
    rebuildBlockedSets();
    for (const item of mutation.works || []) scanAffectedWork(item.workId, item.rj || resolveMutationRj(item, item.workId));
    await chrome.storage.local.set({[CACHE_KEY]:next});
    return mutation.works || [];
  }

  async function resolveWorkRj(workId) {
    try {
      const payload = await apiGet(`/api/work/${encodeURIComponent(workId)}`);
      return getSourceRj(payload) || globalThis.ASMRFilterRealtimeReview?.normalizeWorkSnapshot(payload, workId)?.rj || null;
    } catch (error) {
      log('work source lookup failed', workId, error?.message || error);
      return null;
    }
  }

  async function handlePlaylistMutation(eventData) {
    if (settings.filterMode !== "realtime") return;
    if (!settingsReady || refreshPromise || !currentCache?.complete) {
      pendingPlaylistMutations.push(eventData);
      if (settingsReady && !refreshPromise && !currentCache?.complete) refreshNow(true, true);
      return;
    }
    const mutation = globalThis.ASMRFilterRealtimeReview?.normalizePlaylistMutation(eventData);
    if (!mutation?.playlistId || !mutation.works?.length) {
      refreshNow(true, true);
      return;
    }

    const isDefaultMarkTarget = mutation.playlistId === defaultMarkTargetId;
    const isConfiguredBlockPlaylist = !!currentCache.playlistBuckets?.[mutation.playlistId];
    if (!isDefaultMarkTarget && !isConfiguredBlockPlaylist) return;

    const workItems = mutation.works.map(item => ({
      ...item,
      rj:parseRj(item.rj || resolveMutationRj(item, item.workId))
    }));
    const updatedMutation = {...mutation, works:workItems};

    if (isDefaultMarkTarget || isConfiguredBlockPlaylist) {
      const applied = await persistAndApplyPlaylistMutation(updatedMutation, isDefaultMarkTarget);
      if (!applied.length) refreshNow(true, true);
    }

    // Some card layouts use RJ links instead of numeric work IDs. Resolve the source
    // code asynchronously after the ID has already been applied for an instant result.
    for (const item of workItems) {
      if (item.rj) continue;
      resolveWorkRj(item.workId).then(async rj => {
        if (!rj || !currentCache?.complete) return;
        const enriched = {...item, rj};
        if (isDefaultMarkTarget) {
          await persistAndApplyMutations([{
            workId:item.workId, hasRating:false, hasProgress:true,
            progress:mutation.action === "add" ? "marked" : null, rj
          }]);
        }
        if (isConfiguredBlockPlaylist) {
          await persistAndApplyPlaylistMutation({...updatedMutation, works:workItems.map(value => value.workId === item.workId ? enriched : value)}, false);
        }
      }).catch(error => log('playlist work source update failed', error));
    }
  }

  function getReviewMutationFromRow(row) {
    const workId = getWorkId(row);
    if (!workId) return null;
    const work = unwrapReviewWork(row);
    const hasRating = ["user_rating","userRating","rating"].some(key => Object.prototype.hasOwnProperty.call(work || {}, key) || Object.prototype.hasOwnProperty.call(row || {}, key));
    const hasProgress = ["progress","user_progress","userProgress"].some(key => Object.prototype.hasOwnProperty.call(work || {}, key) || Object.prototype.hasOwnProperty.call(row || {}, key));
    if (!hasRating && !hasProgress) return null;
    const rawRating = work?.user_rating ?? work?.userRating ?? work?.rating ?? row?.user_rating ?? row?.userRating ?? row?.rating;
    const rawProgress = work?.progress ?? work?.user_progress ?? work?.userProgress ?? row?.progress ?? row?.user_progress ?? row?.userProgress;
    const progress = rawProgress === null || rawProgress === undefined || rawProgress === "" ? null : String(rawProgress).toLowerCase();
    if (progress !== null && !PROGRESS_FILTERS.includes(progress)) return null;
    const rating = rawRating === null || rawRating === undefined || rawRating === "" ? null : Number(rawRating);
    if (rating !== null && (!Number.isFinite(rating) || rating < 0)) return null;
    return {workId,hasRating,rating,hasProgress,progress,rj:getSourceRj(row)};
  }

  function cacheDiffersFromMutation(mutation) {
    const id = String(mutation.workId);
    const filters = currentCache?.filters;
    if (!filters) return true;
    if (mutation.hasRating && filters.rated?.ids?.map(String).includes(id) !== (Number(mutation.rating) > 0)) return true;
    if (mutation.hasProgress) {
      for (const stateName of PROGRESS_FILTERS) {
        const has = filters[stateName]?.ids?.map(String).includes(id) || false;
        if (has !== (stateName === mutation.progress)) return true;
      }
    }
    return false;
  }

  async function pollRecentReviewHead() {
    if (recentPollBusy || refreshPromise || settings.filterMode !== "realtime" || !settingsReady ||
        !currentCache?.complete || !isFilterableWorksPage() || document.visibilityState === "hidden") return;
    const now = Date.now();
    if (now - lastRecentPollAt < DELTA_POLL_MS - 100) return;
    recentPollBusy = true;
    lastRecentPollAt = now;
    try {
      // One small newest-first page, rather than re-reading every account list and playlist.
      const payload = await requestReviewPage(null, 1, 50, "desc");
      const rows = getWorks(payload);
      const mutations = [];
      for (const row of rows) {
        const mutation = getReviewMutationFromRow(row);
        if (!mutation || !cacheDiffersFromMutation(mutation)) continue;
        mutations.push(mutation);
      }
      if (mutations.length) {
        const applied = await persistAndApplyMutations(mutations);
        if (applied.length) log("recent review delta applied", applied.length);
      }
    } catch (error) {
      // The full refresh remains the recovery path; a delta poll never blocks page filtering.
      log("recent review check unavailable", error?.message || error);
    } finally {
      recentPollBusy = false;
    }
  }

  async function probeWorkDetail(workId, attempts = 3, expected = null) {
    const id = numericId(workId);
    if (!id || !currentCache?.complete) return false;
    for (let attempt = 0; attempt < attempts; attempt++) {
      try {
        const payload = await apiGet(`/api/work/${encodeURIComponent(id)}`);
        const snapshot = globalThis.ASMRFilterRealtimeReview?.normalizeWorkSnapshot(payload, id);
        if (snapshot) {
          const rj = snapshot.rj || getSourceRj(payload) || resolveMutationRj(snapshot, id);
          if (rj) snapshot.rj = rj;
          const ratingMatches = !expected?.hasRating || !snapshot.hasRating || snapshot.rating === expected.rating;
          const progressMatches = !expected?.hasProgress || !snapshot.hasProgress || snapshot.progress === expected.progress;
          if (ratingMatches && progressMatches) {
            const applied = await persistAndApplyMutations([snapshot]);
            if (applied.length) return true;
          }
        }
      } catch (error) {
        if (attempt === attempts - 1) log("targeted work verification failed", error?.message || error);
      }
      if (attempt + 1 < attempts) await new Promise(resolve => setTimeout(resolve, 320));
    }
    return false;
  }

  async function handleReviewMutation(eventData) {
    if (settings.filterMode !== "realtime") return;
    if (!settingsReady || refreshPromise) {
      pendingReviewMutations.push(eventData);
      if (settingsReady && !refreshPromise && !currentCache?.complete) refreshNow(true, true);
      return;
    }
    if (!currentCache?.complete) {
      pendingReviewMutations.push(eventData);
      refreshNow(true, true);
      return;
    }
    const mutation = globalThis.ASMRFilterRealtimeReview?.normalizeMutation(eventData);
    if (!mutation?.workId) {
      // We still retain the old rules and do a quiet recovery if the bridge had no usable ID.
      refreshNow(true, true);
      return;
    }
    const rj = resolveMutationRj(mutation, mutation.workId);
    if (rj) mutation.rj = rj;
    if (mutation.hasRating || mutation.hasProgress) {
      const applied = await persistAndApplyMutations([mutation]);
      if (!applied.length) refreshNow(true, true);
    }
    // Verify the resulting account state for this one work only. This also resolves RJ → work ID
    // card matching on layouts where the visible link uses an RJ code rather than a numeric ID.
    probeWorkDetail(mutation.workId, 3, mutation).then(verified => {
      if (!verified) refreshNow(true, true);
    }).catch(error => {
      log("work verification error", error);
      refreshNow(true, true);
    });
  }

  window.addEventListener("message", event => {
    if (event.origin !== location.origin || event.data?.source !== "asmr-one-filter-bridge" ||
        Number(event.data?.status) < 200 || Number(event.data?.status) >= 300) return;
    if (event.data?.type === "review-mutated") {
      handleReviewMutation(event.data).catch(error => log("review mutation handler failed", error));
    } else if (event.data?.type === "playlist-mutated") {
      handlePlaylistMutation(event.data).catch(error => log("playlist mutation handler failed", error));
    }
  }, true);

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse)=>{
    if (message?.type==='asmrf24:status') { sendResponse(status); return false; }
    if (message?.type==='asmrf24:refresh') { refreshNow(true, false).then(()=>sendResponse(status)); return true; }
    if (message?.type==='asmrf24:shortcut') {
      if (message.action === 'refresh') {
        refreshNow(true, false).then(() => sendResponse({ok:true, status}));
        return true;
      }
      if (message.action === 'toggleSameRj') {
        chrome.storage.sync.get({hideSameRj:true}, values => {
          const nextValue = !values.hideSameRj;
          chrome.storage.sync.set({hideSameRj:nextValue}, () => sendResponse({ok:true, hideSameRj:nextValue}));
        });
        return true;
      }
      sendResponse({ok:false});
      return false;
    }
    if (message?.type==='asmrf24:scan') { queueScan(); sendResponse({ok:true}); return false; }
    if (message?.type==='asmrf24:exportPlaylist') {
      const id = normalizePlaylistId(message.playlistId);
      if (!id) { sendResponse({ok:false,error:tr("enterPlaylist")}); return false; }
      (async()=>{
        const result = await exportAllReviewStatesToPlaylist(id);
        await refreshNow(true, false);
        return {ok:true, completed:result.completed, status};
      })().then(sendResponse).catch(error=>sendResponse({ok:false,error:String(error?.message || error)}));
      return true;
    }
    return false;
  });

  // Immediately remove stale hide markers left by older builds, before any async storage/API work.
  restoreHiddenCards();
  removeObsoleteManualControls();

  chrome.storage.sync.get(null, async stored=>{
    const legacyEnabled = stored.hideAccountWorks !== false;
    if (stored.settingsSchemaVersion !== 2) {
      settings = {
        ...DEFAULTS,
        ...stored,
        hideRated:typeof stored.hideRated === 'boolean' ? stored.hideRated : legacyEnabled,
        hideListening:typeof stored.hideListening === 'boolean' ? stored.hideListening : legacyEnabled,
        hideListened:typeof stored.hideListened === 'boolean' ? stored.hideListened : legacyEnabled,
        hideReplay:typeof stored.hideReplay === 'boolean' ? stored.hideReplay : legacyEnabled,
        hidePostponed:typeof stored.hidePostponed === 'boolean' ? stored.hidePostponed : legacyEnabled,
        hideSameRj:typeof stored.hideSameRj === 'boolean' ? stored.hideSameRj : true,
        hidePlaylistWorks:typeof stored.hidePlaylistWorks === 'boolean' ? stored.hidePlaylistWorks : legacyEnabled,
        filterMode:stored.filterMode === "refresh" ? "refresh" : "realtime",
        settingsSchemaVersion:2
      };
      await chrome.storage.sync.set(settings);
      await chrome.storage.sync.remove('hideAccountWorks');
    } else {
      settings = {...DEFAULTS,...stored};
      settings.filterMode = settings.filterMode === "refresh" ? "refresh" : "realtime";
    }
    settings.filterMode = settings.filterMode === "refresh" ? "refresh" : "realtime";
    await loadPlaylistConfig(stored.blockPlaylistId);

    const languagePreference = await chrome.storage.sync.get({uiLanguage:"auto"});
    uiLanguage = globalThis.ASMRFilterI18n?.resolveLanguage(languagePreference.uiLanguage) || "en";
    activeAccountKey = getToken() ? accountKey(getToken()) : "guest";
    await loadDefaultMarkTargetId();
    settingsReady = true;
    await loadCacheAndMaybeRefresh();
    flushPendingReviewMutations();

    observer = new MutationObserver(mutations => {
      let changed = false;
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node.nodeType === 1 && !node.hasAttribute?.("data-asmr-one-filter-loading")) {
            changed = true;
            break;
          }
        }
        if (changed) break;
      }
      if (changed) queueScan();
    });
    observer.observe(document.documentElement,{childList:true,subtree:true});

    let previousAddress = location.href;
    window.setInterval(() => {
      if (location.href !== previousAddress) {
        previousAddress = location.href;
        restoreHiddenCards();
        queueScan();
        if (isFilterableWorksPage()) refreshNow(true, true);
      }
      const token = getToken();
      const account = token ? accountKey(token) : "guest";
      if (account !== activeAccountKey) {
        activeAccountKey = account;
        currentCache = null;
        rebuildBlockedSets();
        queueScan();
        refreshNow(true, false);
      }
    }, 700);

    chrome.storage.onChanged.addListener((changes,area) => {
      if (area === "local" && changes[PLAYLISTS_KEY]) {
        blockPlaylists = globalThis.ASMRFilterPlaylists?.normalizePlaylists(changes[PLAYLISTS_KEY].newValue) || [];
        loadDefaultMarkTargetId().finally(() => refreshNow(true, false));
        return;
      }
      if (area !== "sync") return;
      if (changes.uiLanguage) {
        uiLanguage = globalThis.ASMRFilterI18n?.resolveLanguage(changes.uiLanguage.newValue) || "en";
        queueScan();
      }
      let changed = false;
      for (const key of Object.keys(DEFAULTS)) {
        if (!changes[key]) continue;
        settings[key] = changes[key].newValue;
        changed = true;
      }
      if (changed) {
        rebuildBlockedSets();
        queueScan();
      }
    });
    if (!recentPollTimer) {
      recentPollTimer = window.setInterval(() => {
        pollRecentReviewHead().catch(error => log("delta poll error", error));
      }, DELTA_POLL_MS);
    }
    queueScan();
  });
})();
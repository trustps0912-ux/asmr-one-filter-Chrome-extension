(() => {
  "use strict";

  const PROGRESS = Object.freeze(["marked", "listening", "listened", "replay", "postponed"]);
  const own = (value, key) => Object.prototype.hasOwnProperty.call(value || {}, key);

  function numericId(value) {
    if (value === null || value === undefined || value === "") return null;
    const text = String(value).trim();
    return /^\d+$/.test(text) ? String(Number(text)) : null;
  }

  function parseRj(value) {
    const match = String(value || "").toUpperCase().match(/(?:^|[^A-Z0-9])(RJ|VJ|BJ)[\s*_ -]?(\d{4,})(?!\d)/);
    if (!match) return null;
    const number = Number(match[2]);
    if (!Number.isSafeInteger(number) || number <= 0) return null;
    const width = number < 1000000 ? 6 : number <= 100000000 ? 8 : String(number).length;
    return `${match[1]}${String(number).padStart(width, "0")}`;
  }

  function recordsFrom(eventData) {
    return [eventData?.requestBody, eventData?.body, eventData?.responseBody, eventData?.response]
      .filter(value => value && typeof value === "object");
  }

  function candidatesFrom(record) {
    const values = [record, record?.work, record?.review, record?.data, record?.result,
      record?.data?.work, record?.data?.review, record?.result?.work, record?.result?.review];
    return values.filter(value => value && typeof value === "object");
  }

  function findValue(records, keys) {
    for (const record of records) {
      for (const candidate of candidatesFrom(record)) {
        for (const key of keys) if (own(candidate, key)) return {found: true, value: candidate[key]};
      }
    }
    return {found: false, value: undefined};
  }

  function extractWorkId(eventData, records) {
    const candidates = [];
    for (const record of records) {
      for (const candidate of candidatesFrom(record)) {
        candidates.push(candidate.work_id, candidate.workId, candidate.workID,
          candidate.work?.id, candidate.review?.work_id, candidate.review?.workId);
      }
    }
    for (const value of candidates) {
      const id = numericId(value);
      if (id) return id;
    }
    const pathMatch = String(eventData?.path || "").match(/\/(?:reviews?)(?:\/|\?)(\d+)(?:\/|$)/i);
    return pathMatch ? numericId(pathMatch[1]) : null;
  }

  function normalizeMutation(eventData) {
    if (!eventData || typeof eventData !== "object") return null;
    const records = recordsFrom(eventData);
    const workId = extractWorkId(eventData, records);
    if (!workId) return null;

    const ratingField = findValue(records, ["rating", "user_rating", "userRating"]);
    const progressField = findValue(records, ["progress", "user_progress", "userProgress"]);
    const rating = !ratingField.found || ratingField.value === null || ratingField.value === ""
      ? (ratingField.found ? null : undefined) : Number(ratingField.value);
    const progress = !progressField.found || progressField.value === null || progressField.value === ""
      ? (progressField.found ? null : undefined) : String(progressField.value).toLowerCase();
    if (ratingField.found && rating !== null && (!Number.isFinite(rating) || rating < 0)) return null;
    if (progressField.found && progress !== null && !PROGRESS.includes(progress)) return null;

    const sourceId = findValue(records, ["source_id", "sourceId", "sourceID"]);
    const sourceType = findValue(records, ["source_type", "sourceType"]);
    const sourceUrl = findValue(records, ["rj", "source_url", "sourceUrl"]);
    let rj = parseRj(sourceUrl.value);
    if (!rj && sourceId.found && sourceType.found && /^\d+$/.test(String(sourceId.value)) && ["RJ", "VJ", "BJ"].includes(String(sourceType.value).toUpperCase())) {
      const number = Number(sourceId.value);
      if (Number.isSafeInteger(number) && number > 0) {
        const width = number < 1000000 ? 6 : number <= 100000000 ? 8 : String(number).length;
        rj = `${String(sourceType.value).toUpperCase()}${String(number).padStart(width, "0")}`;
      }
    }
    if (!rj) {
      try { rj = parseRj(new URL(String(eventData.pageHref || ""), "https://asmr.one").pathname); } catch (_) {}
    }
    return {
      workId,
      hasRating: ratingField.found,
      rating,
      hasProgress: progressField.found,
      progress,
      rj
    };
  }

  function normalizePlaylistMutation(eventData) {
    if (!eventData || typeof eventData !== "object") return null;
    const path = String(eventData.path || "").toLowerCase();
    const action = /remove-works-from-playlist/.test(path) ? "remove"
      : /add-works-to-playlist/.test(path) ? "add" : null;
    if (!action) return null;
    const records = recordsFrom(eventData);
    const playlistField = findValue(records, ["id", "playlistID", "playlistId"]);
    const playlistId = String(playlistField.value || "").trim();
    if (!/^[a-zA-Z0-9-]{12,}$/.test(playlistId)) return null;

    const workItems = [];
    for (const record of records) {
      for (const candidate of candidatesFrom(record)) {
        const values = candidate.works ?? candidate.work_ids ?? candidate.workIds;
        if (Array.isArray(values)) {
          for (const value of values.slice(0, 100)) {
            const source = value && typeof value === "object" ? value : {workId:value};
            const workId = numericId(source.work_id ?? source.workId ?? source.workID ?? source.id);
            if (!workId) continue;
            const rjValue = source.rj ?? source.source_url ?? source.sourceUrl;
            workItems.push({workId, rj:parseRj(rjValue)});
          }
        }
        const single = numericId(candidate.work_id ?? candidate.workId ?? candidate.workID);
        if (single) workItems.push({workId:single, rj:parseRj(candidate.rj ?? candidate.source_url ?? candidate.sourceUrl)});
      }
    }
    const unique = new Map();
    for (const item of workItems) if (!unique.has(item.workId)) unique.set(item.workId, item);
    if (!unique.size) return null;
    return {playlistId, action, works:[...unique.values()]};
  }

  function mergePlaylistBuckets(buckets) {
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

  function applyPlaylistMutationToCache(cache, mutation, isDefaultMarkTarget = false) {
    if (!cache || cache.version !== 12 || !cache.filters || !cache.playlistBuckets ||
        !mutation || !Array.isArray(mutation.works)) return null;
    const next = JSON.parse(JSON.stringify(cache));
    const playlistBucket = next.playlistBuckets[mutation.playlistId];
    const shouldUpdatePlaylist = !!playlistBucket;
    const shouldUpdateMarked = !!isDefaultMarkTarget;
    if (!shouldUpdatePlaylist && !shouldUpdateMarked) return null;

    for (const item of mutation.works) {
      const id = numericId(item?.workId);
      if (!id) continue;
      const include = mutation.action === "add";
      const rj = parseRj(item.rj);
      if (shouldUpdatePlaylist) updateBucket(playlistBucket, id, include, rj);
      if (shouldUpdateMarked) updateBucket(next.filters.marked, id, include, rj);
    }

    if (shouldUpdatePlaylist) next.filters.playlist = mergePlaylistBuckets(next.playlistBuckets);
    const accountIds = new Set();
    for (const name of ["rated", ...PROGRESS]) {
      const bucket = next.filters[name];
      bucket.count = bucket.ids.length;
      for (const id of bucket.ids) accountIds.add(String(id));
    }
    next.counts ||= {};
    next.counts.accountWorks = accountIds.size;
    next.counts.rated = next.filters.rated.count;
    for (const state of PROGRESS) next.counts[state] = next.filters[state].count;
    next.counts.playlistWorks = next.filters.playlist?.count ?? next.counts.playlistWorks ?? 0;
    next.playlistWorks = next.counts.playlistWorks;
    next.total = next.counts.accountWorks + next.counts.playlistWorks;
    next.timestamp = Date.now();
    return next;
  }

  function normalizeWorkSnapshot(payload, workId) {
    if (!payload || typeof payload !== "object") return null;
    const records = [payload, payload?.data, payload?.result, payload?.work,
      payload?.data?.work, payload?.result?.work].filter(value => value && typeof value === "object");
    const ratingField = findValue(records, ["userRating", "user_rating", "rating"]);
    const progressField = findValue(records, ["progress", "user_progress", "userProgress"]);
    if (!ratingField.found && !progressField.found) return null;
    const rating = !ratingField.found || ratingField.value === null || ratingField.value === ""
      ? (ratingField.found ? null : undefined) : Number(ratingField.value);
    const progress = !progressField.found || progressField.value === null || progressField.value === ""
      ? (progressField.found ? null : undefined) : String(progressField.value).toLowerCase();
    if (ratingField.found && rating !== null && (!Number.isFinite(rating) || rating < 0)) return null;
    if (progressField.found && progress !== null && !PROGRESS.includes(progress)) return null;
    const sourceId = findValue(records, ["source_id", "sourceId", "sourceID"]);
    const sourceType = findValue(records, ["source_type", "sourceType"]);
    const sourceUrl = findValue(records, ["rj", "source_url", "sourceUrl"]);
    let rj = parseRj(sourceUrl.value);
    if (!rj && sourceId.found && sourceType.found && /^\d+$/.test(String(sourceId.value)) && ["RJ", "VJ", "BJ"].includes(String(sourceType.value).toUpperCase())) {
      const number = Number(sourceId.value);
      if (Number.isSafeInteger(number) && number > 0) {
        const width = number < 1000000 ? 6 : number <= 100000000 ? 8 : String(number).length;
        rj = `${String(sourceType.value).toUpperCase()}${String(number).padStart(width, "0")}`;
      }
    }
    return {
      workId: numericId(workId), hasRating: ratingField.found, rating,
      hasProgress: progressField.found, progress, rj
    };
  }

  function updateBucket(bucket, workId, include, rj) {
    const ids = new Set((bucket.ids || []).map(String));
    if (include) ids.add(workId);
    else ids.delete(workId);
    bucket.ids = [...ids];
    bucket.count = bucket.ids.length;
    const workMap = {...(bucket.workMap || {})};
    if (include && rj) workMap[workId] = rj;
    else if (!include) delete workMap[workId];
    bucket.workMap = workMap;
    bucket.rjs = [...new Set([...Object.values(workMap).filter(Boolean), ...(bucket.rjOrphans || [])])];
  }

  function applyMutationsToCache(cache, mutations) {
    if (!cache || cache.version !== 12 || !cache.filters || !Array.isArray(mutations)) return null;
    const next = JSON.parse(JSON.stringify(cache));
    const idSet = new Set();
    for (const mutation of mutations) {
      const id = numericId(mutation?.workId);
      if (!id || (!mutation.hasRating && !mutation.hasProgress)) continue;
      idSet.add(id);
      const names = ["rated", ...PROGRESS];
      for (const name of names) {
        const bucket = next.filters[name];
        if (!bucket || !Array.isArray(bucket.ids)) return null;
        bucket.workMap ||= {};
        bucket.rjOrphans ||= [];
        bucket.rjs ||= [];
      }
      if (mutation.hasRating) updateBucket(next.filters.rated, id, Number(mutation.rating) > 0, mutation.rj);
      if (mutation.hasProgress) {
        for (const state of PROGRESS) updateBucket(next.filters[state], id, state === mutation.progress, mutation.rj);
      }
    }
    if (!idSet.size) return null;
    const names = ["rated", ...PROGRESS];
    const accountIds = new Set();
    for (const name of names) {
      const bucket = next.filters[name];
      bucket.count = bucket.ids.length;
      for (const id of bucket.ids) accountIds.add(String(id));
    }
    next.counts ||= {};
    next.counts.accountWorks = accountIds.size;
    next.counts.rated = next.filters.rated.count;
    for (const state of PROGRESS) next.counts[state] = next.filters[state].count;
    next.counts.playlistWorks = next.filters.playlist?.count ?? next.counts.playlistWorks ?? 0;
    next.total = next.counts.accountWorks + next.counts.playlistWorks;
    next.timestamp = Date.now();
    return next;
  }

  function applyToCache(cache, mutation) {
    return applyMutationsToCache(cache, [mutation]);
  }

  globalThis.ASMRFilterRealtimeReview = Object.freeze({
    PROGRESS, numericId, parseRj, normalizeMutation, normalizePlaylistMutation,
    normalizeWorkSnapshot, mergePlaylistBuckets, applyPlaylistMutationToCache,
    applyToCache, applyMutationsToCache
  });
})();
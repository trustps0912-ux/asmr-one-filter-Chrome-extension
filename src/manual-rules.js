(() => {
  "use strict";
  function toSet(values) {
    return values instanceof Set ? new Set(values) : new Set(values || []);
  }
  function effectiveBlockedIds(automaticIds, manualBlockedIds, manualAllowedIds, enabled) {
    const result = toSet(automaticIds);
    if (enabled) {
      for (const id of manualBlockedIds || []) result.add(id);
      for (const id of manualAllowedIds || []) result.delete(id);
    }
    return result;
  }
  function cardState({id, automaticBlocked, manualBlockedIds, manualAllowedIds, enabled}) {
    if (!enabled) return "disabled";
    if (manualAllowedIds?.has(id)) return "allowed";
    if (manualBlockedIds?.has(id) || automaticBlocked) return "blocked";
    return "visible";
  }
  function toggle({id, automaticBlocked, manualBlockedIds, manualAllowedIds}) {
    const blocked = toSet(manualBlockedIds);
    const allowed = toSet(manualAllowedIds);
    if (allowed.has(id)) allowed.delete(id);
    else if (blocked.has(id)) {
      blocked.delete(id);
      if (automaticBlocked) allowed.add(id);
    } else if (automaticBlocked) allowed.add(id);
    else blocked.add(id);
    return {manualBlockedIds:blocked, manualAllowedIds:allowed};
  }

  function accountRules(accounts, accountId) {
    const saved = accounts?.[accountId] || {};
    return {
      blocked:toSet(saved.blocked),
      allowed:toSet(saved.allowed)
    };
  }

  function updateAccountRules(accounts, accountId, manualBlockedIds, manualAllowedIds, updatedAt = Date.now()) {
    return {
      ...(accounts || {}),
      [accountId]: {
        blocked:[...manualBlockedIds],
        allowed:[...manualAllowedIds],
        updatedAt
      }
    };
  }
  globalThis.ASMRFilterRules = Object.freeze({effectiveBlockedIds, cardState, toggle, accountRules, updateAccountRules});
})();

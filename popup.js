"use strict";

const I18N = globalThis.ASMRFilterI18n;
const PlaylistTools = globalThis.ASMRFilterPlaylists;
const PLAYLISTS_KEY = "asmrFilterBlockPlaylistsV1";
const DEFAULTS = {
  hideRated:true, hideMarked:true, hideListening:true, hideListened:true, hideReplay:true, hidePostponed:true,
  hideSameRj:true, hidePlaylistWorks:true, uiLanguage:"auto"
};
const CHECKBOX_KEYS = [
  "hideRated","hideMarked","hideListening","hideListened","hideReplay","hidePostponed",
  "hideSameRj","hidePlaylistWorks"
];
const SITE_PATTERNS = [
  "https://asmr.one/*","https://www.asmr.one/*",
  "https://asmr-100.com/*","https://www.asmr-100.com/*",
  "https://asmr-200.com/*","https://www.asmr-200.com/*",
  "https://asmr-300.com/*","https://www.asmr-300.com/*"
];
const $ = id => document.getElementById(id);
let language = "en";
let statusSnapshot = null;
let playlistEntries = [];

function t(key) { return I18N.t(key, language); }

function isAsmrUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" &&
      ["asmr.one","www.asmr.one","asmr-100.com","www.asmr-100.com","asmr-200.com","www.asmr-200.com","asmr-300.com","www.asmr-300.com"].includes(url.hostname.toLowerCase());
  } catch (_) { return false; }
}

function sendToTab(tab, type, payload, callback) {
  if (!tab?.id) { callback?.({error:t("statusNotOnSite")}); return; }
  chrome.tabs.sendMessage(tab.id, {type, ...payload}, response => {
    if (chrome.runtime.lastError) {
      callback?.({error:t("noContentScript")});
      return;
    }
    callback?.(response || {});
  });
}

function send(type, payload = {}, callback) {
  chrome.tabs.query({active:true,lastFocusedWindow:true}, tabs => {
    const active = (tabs || []).find(tab => tab.active);
    if (active && isAsmrUrl(active.url || "")) {
      sendToTab(active,type,payload,callback);
      return;
    }
    // The popup can be opened while another tab is active. Reuse an existing ASMR.one tab
    // rather than incorrectly claiming the site is not open.
    chrome.tabs.query({url:SITE_PATTERNS}, matches => {
      const siteTabs = (matches || []).filter(tab => isAsmrUrl(tab.url || ""));
      siteTabs.sort((a,b) => (Number(b.lastAccessed)||0) - (Number(a.lastAccessed)||0));
      const target = siteTabs.find(tab => tab.active) || siteTabs[0];
      if (!target) {
        callback?.({error:t("statusNotOnSite")});
        return;
      }
      sendToTab(target,type,payload,callback);
    });
  });
}

function applyLanguage(preference) {
  language = I18N.resolveLanguage(preference);
  document.documentElement.lang = language;
  document.title = t("appTitle");
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = t(element.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    element.placeholder = t(element.getAttribute("data-i18n-placeholder"));
  });
  $("languagePreference").setAttribute("aria-label",t("language"));
}

function renderStatus(data) {
  if (!data) return;
  statusSnapshot = data;
  const stats = data.stats || {};
  $("message").textContent = data.message || t("statusWaiting");
  $("works").textContent = stats.accountWorks ?? "—";
  $("rated").textContent = stats.rated ?? "—";
  $("playlistWorks").textContent = stats.playlistWorks ?? "—";
  $("hidden").textContent = stats.hidden ?? "—";
  $("progress").textContent =
    t("statusCounts").replace("{marked}",String(stats.marked ?? "—")).replace("{listening}",String(stats.listening ?? "—")).replace("{listened}",String(stats.listened ?? "—")).replace("{replay}",String(stats.replay ?? "—")).replace("{postponed}",String(stats.postponed ?? "—"));
  $("source").textContent = stats.playlistName ? t("sourceLabel") + stats.playlistName : "";
  $("error").textContent = data.error || "";
  $("message").classList.toggle("loading", /loading|reading|fetching|updating|正在|読み込み|읽는 중/i.test($("message").textContent));
}

function renderPlaylistEntries(entries) {
  playlistEntries = PlaylistTools.normalizePlaylists(entries);
  const host = $("playlistList");
  const select = $("exportPlaylistTarget");
  host.replaceChildren();
  select.replaceChildren();

  if (!playlistEntries.length) {
    const empty = document.createElement("div");
    empty.className = "playlist-empty";
    empty.textContent = t("playlistEmpty");
    host.appendChild(empty);
    const option = document.createElement("option");
    option.value = "";
    option.textContent = t("playlistEmpty");
    select.appendChild(option);
    select.disabled = true;
    $("exportPlaylist").disabled = true;
    return;
  }

  select.disabled = false;
  $("exportPlaylist").disabled = false;
  for (const item of playlistEntries) {
    const row = document.createElement("div");
    row.className = "playlist-row";

    const label = document.createElement("span");
    label.className = "playlist-id";
    label.textContent = item.name || item.id;
    label.title = item.id;

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-playlist";
    remove.dataset.removeId = item.id;
    remove.textContent = "×";
    remove.title = t("playlistRemove");
    remove.setAttribute("aria-label",t("playlistRemove"));

    row.append(label,remove);
    host.appendChild(row);

    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = item.name || item.id;
    select.appendChild(option);
  }
}

function loadPlaylists() {
  chrome.storage.local.get(PLAYLISTS_KEY, stored => {
    renderPlaylistEntries(stored?.[PLAYLISTS_KEY] || []);
  });
}

function savePlaylistEntries(entries, feedbackKey) {
  const normalized = PlaylistTools.normalizePlaylists(entries);
  chrome.storage.local.set({[PLAYLISTS_KEY]:normalized}, () => {
    renderPlaylistEntries(normalized);
    $("playlistStatus").textContent = feedbackKey ? t(feedbackKey) : "";
  });
}

function addPlaylist() {
  const result = PlaylistTools.addPlaylist(playlistEntries,$("playlistInput").value);
  if (!result.ok) {
    $("playlistStatus").textContent = t(result.reason === "duplicate" ? "playlistDuplicate" : "playlistInvalid");
    return;
  }
  savePlaylistEntries(result.playlists,"playlistSaved");
  $("playlistInput").value = "";
  $("playlistInput").focus();
}

function applySettings() {
  chrome.storage.sync.get(DEFAULTS, values => {
    CHECKBOX_KEYS.forEach(key => {
      $(key).checked = !!values[key];
      $(key).addEventListener("change", () => {
        chrome.storage.sync.set({[key]:$(key).checked}, () => send("asmrf24:scan",{},renderStatus));
      });
    });
    $("languagePreference").value = values.uiLanguage || "auto";
    applyLanguage(values.uiLanguage || "auto");
    send("asmrf24:status",{},response => {
      renderStatus(response);
      if (response?.error) $("error").textContent = response.error;
    });
  });
}

$("languagePreference").addEventListener("change", () => {
  const preference = $("languagePreference").value;
  chrome.storage.sync.set({uiLanguage:preference},() => {
    applyLanguage(preference);
    if (statusSnapshot) renderStatus(statusSnapshot);
    send("asmrf24:scan");
  });
});

$("addPlaylist").addEventListener("click",addPlaylist);
$("playlistInput").addEventListener("keydown",event => {
  if (event.key === "Enter") { event.preventDefault(); addPlaylist(); }
});
$("playlistList").addEventListener("click",event => {
  const button = event.target.closest("[data-remove-id]");
  if (!button) return;
  const updated = PlaylistTools.removePlaylist(playlistEntries,button.dataset.removeId);
  savePlaylistEntries(updated,"playlistRemoved");
});

$("exportPlaylist").addEventListener("click",() => {
  const id = $("exportPlaylistTarget").value;
  if (!id) {
    $("playlistStatus").textContent = t("playlistEmpty");
    return;
  }
  if (!confirm(t("exportConfirm"))) return;
  $("playlistStatus").textContent = t("exportRunning");
  send("asmrf24:exportPlaylist",{playlistId:id},response => {
    $("playlistStatus").textContent = response.error || t("exportDone");
    if (response.status) renderStatus(response.status);
  });
});

$("refresh").addEventListener("click",() => {
  $("message").textContent = t("loadingTitle");
  send("asmrf24:refresh",{},renderStatus);
});
$("scan").addEventListener("click",() => send("asmrf24:scan",{},renderStatus));

chrome.storage.onChanged.addListener((changes,area) => {
  if (area === "local" && changes.asmrFilterV24Status) renderStatus(changes.asmrFilterV24Status.newValue);
  if (area === "local" && changes[PLAYLISTS_KEY]) renderPlaylistEntries(changes[PLAYLISTS_KEY].newValue || []);
  if (area === "sync" && changes.uiLanguage) {
    $("languagePreference").value = changes.uiLanguage.newValue || "auto";
    applyLanguage(changes.uiLanguage.newValue || "auto");
    if (statusSnapshot) renderStatus(statusSnapshot);
  }
});

applySettings();
loadPlaylists();

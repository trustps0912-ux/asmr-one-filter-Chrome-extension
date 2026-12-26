"use strict";

const I18N = globalThis.ASMRFilterI18n;
const DEFAULTS = {
  hideRated:true, hideListening:true, hideListened:true, hideReplay:true, hidePostponed:true,
  hideSameRj:false, enableManualRules:true, hidePlaylistWorks:true, blockPlaylistId:"", uiLanguage:"auto"
};
const CHECKBOX_KEYS = [
  "hideRated","hideListening","hideListened","hideReplay","hidePostponed",
  "hideSameRj","enableManualRules","hidePlaylistWorks"
];
const $ = id => document.getElementById(id);
let language = "en";
let statusSnapshot = null;

function t(key) {
  return I18N.t(key, language);
}

function send(type, payload = {}, callback) {
  chrome.tabs.query({active:true,currentWindow:true}, tabs => {
    const tab = tabs[0];
    if (!tab?.id || !/^https?:\/\/(?:www\.)?(?:asmr\.one|asmr-(?:100|200|300)\.com)(?:\/|$)/i.test(tab.url || "")) {
      callback?.({error:t("statusNotOnSite")});
      return;
    }
    chrome.tabs.sendMessage(tab.id, {type, ...payload}, response => {
      if (chrome.runtime.lastError) {
        callback?.({error:t("noContentScript")});
        return;
      }
      callback?.(response || {});
    });
  });
}

function applyLanguage(preference) {
  language = I18N.resolveLanguage(preference);
  document.documentElement.lang = language;
  document.title = t("appTitle");
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.getAttribute("data-i18n");
    element.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    element.placeholder = t(element.getAttribute("data-i18n-placeholder"));
  });
  $("languagePreference").setAttribute("aria-label", t("language"));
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
  $("manualBlockedCount").textContent = stats.manualBlockCount ?? 0;
  $("manualAllowedCount").textContent = stats.manualAllowCount ?? 0;
  $("progress").textContent =
    `Listening ${stats.listening ?? "—"} · Listened ${stats.listened ?? "—"} · Replay ${stats.replay ?? "—"} · Postponed ${stats.postponed ?? "—"}`;
  $("source").textContent = stats.playlistName ? t("sourceLabel") + stats.playlistName : "";
  $("error").textContent = data.error || "";
  $("message").classList.toggle("loading", /loading|reading|fetching|updating|正在|読み込み|읽는 중/i.test($("message").textContent));
}

function loadSettings() {
  chrome.storage.sync.get(DEFAULTS, values => {
    CHECKBOX_KEYS.forEach(key => {
      $(key).checked = !!values[key];
      $(key).addEventListener("change", () => {
        chrome.storage.sync.set({[key]:$(key).checked}, () => {
          send("asmrf24:scan", {}, renderStatus);
        });
      });
    });
    $("playlistId").value = values.blockPlaylistId || "";
    $("languagePreference").value = values.uiLanguage || "auto";
    applyLanguage(values.uiLanguage || "auto");
    send("asmrf24:status", {}, response => {
      renderStatus(response);
      if (response?.error) $("error").textContent = response.error;
    });
  });
}

$("languagePreference").addEventListener("change", () => {
  const preference = $("languagePreference").value;
  chrome.storage.sync.set({uiLanguage:preference}, () => {
    applyLanguage(preference);
    if (statusSnapshot) renderStatus(statusSnapshot);
    send("asmrf24:scan");
  });
});

$("savePlaylist").addEventListener("click", () => {
  $("playlistStatus").textContent = t("loadingDetail");
  send("asmrf24:setPlaylist", {playlistId:$("playlistId").value}, response => {
    $("playlistStatus").textContent = response.error || t("playlistSaved");
    if (response.status) renderStatus(response.status);
  });
});

$("exportPlaylist").addEventListener("click", () => {
  const id = $("playlistId").value.trim();
  if (!id) {
    $("playlistStatus").textContent = t("enterPlaylist");
    return;
  }
  if (!confirm(t("exportConfirm"))) return;
  $("playlistStatus").textContent = t("exportRunning");
  send("asmrf24:exportPlaylist", {playlistId:id}, response => {
    $("playlistStatus").textContent = response.error || t("exportDone");
    if (response.status) renderStatus(response.status);
  });
});

$("clearManualRules").addEventListener("click", () => {
  if (!confirm(t("clearConfirm"))) return;
  send("asmrf24:clearManualRules", {}, response => {
    $("playlistStatus").textContent = response.error || t("clearDone");
    if (response.status) renderStatus(response.status);
    else send("asmrf24:status", {}, renderStatus);
  });
});

$("refresh").addEventListener("click", () => {
  $("message").textContent = t("loadingTitle");
  send("asmrf24:refresh", {}, renderStatus);
});
$("scan").addEventListener("click", () => send("asmrf24:scan", {}, renderStatus));

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.asmrFilterV24Status) {
    renderStatus(changes.asmrFilterV24Status.newValue);
  }
  if (area === "sync" && changes.uiLanguage) {
    $("languagePreference").value = changes.uiLanguage.newValue || "auto";
    applyLanguage(changes.uiLanguage.newValue || "auto");
    if (statusSnapshot) renderStatus(statusSnapshot);
  }
});

loadSettings();

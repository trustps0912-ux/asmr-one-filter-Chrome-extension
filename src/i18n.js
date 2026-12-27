(() => {
  "use strict";

  const MESSAGES = {
    en: {
      appTitle:"ASMR.one Work Filter", language:"Language", languageAuto:"Automatic (browser language)",
      languageZh:"简体中文", languageZhTraditional:"繁體中文", languageEn:"English", languageJa:"日本語", languageKo:"한국어",
      filtersTitle:"Account-history filters", filtersHint:"Choose the records that should be hidden on normal Works pages.",
      hideRated:"Rated · Rated", hideListening:"Listening · In progress", hideListened:"Listened · Finished",
      hideReplay:"Replay · Replaying", hidePostponed:"Postponed · On hold",
      hideSameRj:"One-click show/hide", hideMarked:"Want to listen · Marked", statusCounts:"Want to listen {marked} · Listening {listening} · Listened {listened} · Replay {replay} · Postponed {postponed}",
      playlistTitle:"Custom playlists", hidePlaylistWorks:"Hide works from saved playlists",
      playlistHint:"Add one or more playlist URLs or IDs. Saved playlists are kept and combined for filtering.",
      playlistAdd:"＋ Add", playlistInvalid:"Enter a valid ASMR.one playlist URL or ID.", playlistDuplicate:"This playlist is already in the list.", playlistEmpty:"No custom playlists have been added yet.", playlistRemove:"Remove playlist", playlistTarget:"Export target playlist",
      statusOtherPage:"Automatic filtering runs only on the Works list. This page is left unchanged.",
      playlistPlaceholder:"https://asmr.one/playlist/…", savePlaylist:"Save and read playlist",
      exportPlaylist:"Export account records", enterPlaylist:"Enter a valid playlist URL or ID first.",
      exportConfirm:"This writes Rated, Marked, Listening, Listened, Replay, and Postponed records into the selected playlist. Continue?",
      exportRunning:"Exporting account records…", exportDone:"Export completed.", playlistSaved:"Playlist added and saved.", playlistRemoved:"Playlist removed.",
      statusTitle:"Status", statusWaiting:"Waiting for the ASMR.one page…", statusNotOnSite:"Open an ASMR.one tab to use page controls.",
      accountWorks:"Account records", ratedWorks:"Rated", playlistWorks:"Playlist works", hiddenWorks:"Hidden",
      progressStatus:"Listening · Listened · Replay · Postponed", sourceLabel:"Playlists: ",
      refresh:"Force refresh", rescan:"Rescan page", exportNote:"Export is a write operation. Use a dedicated playlist and verify its contents first.",
      noContentScript:"Refresh the ASMR.one page once, then reopen the extension.",
      shortcutSettings:"Set shortcut", loadingFailedDetail:"Could not refresh the lists. Continuing with the last saved rules.",
      statusScan:"Scanned {scanned} cards · Hidden {hidden} · ID rules {ids} · RJ rules {rj}",
      loadingTitle:"Loading your ASMR.one filter lists…",
      loadingDetail:"Reading account ratings, listening progress, and your custom blacklist playlist.",
      loadingRecordsTitle:"Reading account records",
      loadingRecords:"Loading ratings and listening states in parallel.",
      loadingRecordsPlaylist:"Loading account records and all saved playlists in parallel.",
      playlistLoadingTitle:"Reading blacklist playlist",
      playlistProgress:"Loaded {loaded} of {total} works so far.",
      playlistProgressPage:"Loaded {loaded} works through page {page}.",
      playlistDone:"Playlist loaded: {count} works.",
      loadingPartial:"Some account sources could not be loaded",
      loadingDone:"All filter lists loaded",
      loadingApplying:"Applying the selected filters…",
      loadingFailed:"Could not fully load the filter lists",
      statusNoToken:"No active ASMR.one sign-in was found. Sign in and refresh the page.",
      statusUpdated:"Updated {count} records. Applying the selected filters."
    },
    "zh-CN": {
      appTitle:"ASMR.one 作品过滤器", language:"界面语言", languageAuto:"自动检测浏览器语言",
      languageZh:"简体中文", languageZhTraditional:"繁體中文", languageEn:"English", languageJa:"日本語", languageKo:"한국어",
      filtersTitle:"账号记录过滤", filtersHint:"选择在普通 Works 作品列表中需要隐藏的记录。",
      hideRated:"Rated · 已评分", hideListening:"Listening · 正在收听", hideListened:"Listened · 已收听",
      hideReplay:"Replay · 重听", hidePostponed:"Postponed · 已搁置",
      hideSameRj:"一键显示/隐藏", hideMarked:"想听 · Marked", statusCounts:"想听 {marked} · 正在收听 {listening} · 已收听 {listened} · 重听 {replay} · 已搁置 {postponed}",
      playlistTitle:"自定义播放列表", hidePlaylistWorks:"隐藏已保存播放列表中的作品",
      playlistHint:"添加一个或多个 ASMR.one 播放列表链接或 ID。已保存的列表会长期保留，并一起参与过滤。",
      playlistAdd:"＋ 添加", playlistInvalid:"请输入有效的 ASMR.one 播放列表链接或 ID。", playlistDuplicate:"这个播放列表已经添加。", playlistEmpty:"还没有添加自定义播放列表。", playlistRemove:"移除此播放列表", playlistTarget:"导出目标播放列表",
      statusOtherPage:"自动过滤只在 Works 作品列表运行。当前页面保持原样。",
      playlistPlaceholder:"https://asmr.one/playlist/…", savePlaylist:"保存并读取歌单",
      exportPlaylist:"导出账号记录", enterPlaylist:"请先填写有效的播放列表链接或 ID。",
      exportConfirm:"此操作会将 Rated、Marked、Listening、Listened、Replay、Postponed 记录写入所选歌单。是否继续？",
      exportRunning:"正在导出账号记录…", exportDone:"导出完成。", playlistSaved:"播放列表已添加并保存。", playlistRemoved:"已移除播放列表。",
      statusTitle:"运行状态", statusWaiting:"正在等待 ASMR.one 页面…", statusNotOnSite:"请先打开 ASMR.one 网页，才能使用页面操作。",
      accountWorks:"账号记录", ratedWorks:"已评分", playlistWorks:"歌单作品", hiddenWorks:"已隐藏",
      progressStatus:"Listening · Listened · Replay · Postponed", sourceLabel:"播放列表：",
      refresh:"强制更新名单", rescan:"重新扫描页面", exportNote:"导出属于写入操作。请使用专用歌单，并先确认目标内容。",
      noContentScript:"请刷新一次 ASMR.one 页面，然后重新打开扩展。",
      shortcutSettings:"设置快捷键", loadingFailedDetail:"名单更新失败，继续使用上次保存的规则。",
      statusScan:"扫描 {scanned} 张卡片 · 隐藏 {hidden} 张 · ID 规则 {ids} 项 · RJ 规则 {rj} 项",
      loadingTitle:"正在加载 ASMR.one 过滤名单…",
      loadingDetail:"正在读取账号评分、收听进度和自定义屏蔽歌单。",
      loadingRecordsTitle:"正在读取账号记录",
      loadingRecords:"正在并行读取评分和收听状态。",
      loadingRecordsPlaylist:"正在并行读取账号记录和所有已保存的播放列表。",
      playlistLoadingTitle:"正在读取屏蔽歌单",
      playlistProgress:"已读取 {loaded} / {total} 部作品。",
      playlistProgressPage:"已读取 {loaded} 部作品，已检查第 {page} 页。",
      playlistDone:"屏蔽歌单读取完成，共 {count} 部作品。",
      loadingPartial:"部分账号记录来源读取失败",
      loadingDone:"过滤名单读取完成",
      loadingApplying:"正在应用所选过滤条件…",
      loadingFailed:"未能完整读取过滤名单",
      statusNoToken:"未检测到有效的 ASMR.one 登录状态。请登录后刷新页面。",
      statusUpdated:"已更新 {count} 条记录，正在应用所选过滤条件。"
    },
    "zh-TW": {
      appTitle:"ASMR.one 作品篩選器", language:"介面語言", languageAuto:"自動偵測瀏覽器語言",
      languageZh:"简体中文", languageZhTraditional:"繁體中文", languageEn:"English", languageJa:"日本語", languageKo:"한국어",
      filtersTitle:"帳號記錄篩選", filtersHint:"選擇要在一般 Works 作品列表中隱藏的記錄。",
      hideRated:"Rated · 已評分", hideListening:"Listening · 正在收聽", hideListened:"Listened · 已收聽",
      hideReplay:"Replay · 重聽", hidePostponed:"Postponed · 已擱置",
      hideSameRj:"一鍵顯示／隱藏", hideMarked:"想聽 · Marked", statusCounts:"想聽 {marked} · 正在收聽 {listening} · 已收聽 {listened} · 重聽 {replay} · 已擱置 {postponed}",
      playlistTitle:"自訂播放清單", hidePlaylistWorks:"隱藏已儲存播放清單中的作品",
      playlistHint:"新增一個或多個 ASMR.one 播放清單連結或 ID。已儲存的清單會長期保留，並一併參與篩選。",
      playlistAdd:"＋ 新增", playlistInvalid:"請輸入有效的 ASMR.one 播放清單連結或 ID。", playlistDuplicate:"這個播放清單已經新增。", playlistEmpty:"尚未新增自訂播放清單。", playlistRemove:"移除此播放清單", playlistTarget:"匯出的目標播放清單",
      statusOtherPage:"自動篩選只會在 Works 作品列表中執行。目前頁面保持原樣。",
      playlistPlaceholder:"https://asmr.one/playlist/…",
      exportPlaylist:"匯出帳號記錄", enterPlaylist:"請先輸入有效的播放清單連結或 ID。",
      exportConfirm:"此操作會將 Rated、Marked、Listening、Listened、Replay、Postponed 記錄寫入所選播放清單。是否繼續？",
      exportRunning:"正在匯出帳號記錄…", exportDone:"匯出完成。", playlistSaved:"播放清單已新增並儲存。", playlistRemoved:"已移除播放清單。",
      statusTitle:"執行狀態", statusWaiting:"正在等待 ASMR.one 頁面…", statusNotOnSite:"請先開啟 ASMR.one 網頁，才能使用頁面操作。",
      accountWorks:"帳號記錄", ratedWorks:"已評分", playlistWorks:"播放清單作品", hiddenWorks:"已隱藏",
      progressStatus:"Listening · Listened · Replay · Postponed", sourceLabel:"播放清單：",
      refresh:"強制更新名單", rescan:"重新掃描頁面", exportNote:"匯出屬於寫入操作。請使用專用播放清單，並先確認目標內容。",
      noContentScript:"請重新整理一次 ASMR.one 頁面，再重新開啟擴充功能。",
      shortcutSettings:"設定快速鍵", loadingFailedDetail:"名單更新失敗，繼續使用上次儲存的規則。",
      statusScan:"已掃描 {scanned} 張卡片 · 已隱藏 {hidden} 張 · ID 規則 {ids} 項 · RJ 規則 {rj} 項",
      loadingTitle:"正在載入 ASMR.one 篩選名單…",
      loadingDetail:"正在讀取帳號評分、收聽進度和自訂播放清單。",
      loadingRecordsTitle:"正在讀取帳號記錄",
      loadingRecords:"正在平行讀取評分和收聽狀態。",
      loadingRecordsPlaylist:"正在平行讀取帳號記錄和所有已儲存的播放清單。",
      playlistLoadingTitle:"正在讀取播放清單",
      playlistProgress:"已讀取 {loaded} / {total} 部作品。",
      playlistProgressPage:"已讀取 {loaded} 部作品，已檢查第 {page} 頁。",
      playlistDone:"播放清單讀取完成，共 {count} 部作品。",
      loadingPartial:"部分帳號記錄來源讀取失敗",
      loadingDone:"篩選名單讀取完成",
      loadingApplying:"正在套用所選篩選條件…",
      loadingFailed:"未能完整讀取篩選名單",
      statusNoToken:"未偵測到有效的 ASMR.one 登入狀態。請登入後重新整理頁面。",
      statusUpdated:"已更新 {count} 筆記錄，正在套用所選篩選條件。"
    },
    ja: {
      appTitle:"ASMR.one 作品フィルター", language:"表示言語", languageAuto:"ブラウザー言語に自動設定",
      languageZh:"简体中文", languageZhTraditional:"繁體中文", languageEn:"English", languageJa:"日本語", languageKo:"한국어",
      filtersTitle:"アカウント記録フィルター", filtersHint:"通常の Works 一覧で非表示にする記録を選択します。",
      hideRated:"Rated · 評価済み", hideListening:"Listening · 再生中", hideListened:"Listened · 再生済み",
      hideReplay:"Replay · リピート", hidePostponed:"Postponed · 保留",
      hideSameRj:"ワンクリック表示／非表示", hideMarked:"聴きたい · Marked", statusCounts:"聴きたい {marked} · 再生中 {listening} · 再生済み {listened} · リピート {replay} · 保留 {postponed}",
      playlistTitle:"カスタムプレイリスト", hidePlaylistWorks:"保存済みプレイリストの作品を非表示",
      playlistHint:"ASMR.one のプレイリスト URL または ID を 1 つ以上追加します。保存したリストは保持され、すべてフィルターに使われます。",
      playlistAdd:"＋ 追加", playlistInvalid:"有効な ASMR.one プレイリスト URL または ID を入力してください。", playlistDuplicate:"このプレイリストはすでに追加されています。", playlistEmpty:"カスタムプレイリストはまだありません。", playlistRemove:"プレイリストを削除", playlistTarget:"エクスポート先プレイリスト",
      statusOtherPage:"自動フィルターは Works 一覧でのみ実行されます。このページは変更しません。",
      playlistPlaceholder:"https://asmr.one/playlist/…", savePlaylist:"保存して読み込む",
      exportPlaylist:"記録をエクスポート", enterPlaylist:"有効なプレイリスト URL または ID を入力してください。",
      exportConfirm:"Rated、Marked、Listening、Listened、Replay、Postponed の記録を選択したプレイリストに書き込みます。続行しますか？",
      exportRunning:"アカウント記録をエクスポート中…", exportDone:"エクスポートが完了しました。", playlistSaved:"プレイリストを追加して保存しました。", playlistRemoved:"プレイリストを削除しました。",
      statusTitle:"動作状態", statusWaiting:"ASMR.one のページを待機中…", statusNotOnSite:"ページ操作には ASMR.one のタブを開いてください。",
      accountWorks:"アカウント記録", ratedWorks:"評価済み", playlistWorks:"リスト内作品", hiddenWorks:"非表示",
      progressStatus:"Listening · Listened · Replay · Postponed", sourceLabel:"プレイリスト：",
      refresh:"リストを強制更新", rescan:"ページを再スキャン", exportNote:"エクスポートは書き込み操作です。専用リストを使い、対象を確認してください。",
      noContentScript:"ASMR.one のページを一度更新してから、拡張機能を開き直してください。",
      shortcutSettings:"ショートカットを設定", loadingFailedDetail:"リストを更新できませんでした。前回保存したルールを引き続き使用します。",
      statusScan:"{scanned} 件をスキャン · {hidden} 件を非表示 · ID {ids} 件 · RJ {rj} 件",
      loadingTitle:"ASMR.one フィルターリストを読み込み中…",
      loadingDetail:"評価、再生進捗、カスタムブロックリストを読み込んでいます。",
      loadingRecordsTitle:"アカウント記録を読み込み中",
      loadingRecords:"評価と再生状態を並行して読み込んでいます。",
      loadingRecordsPlaylist:"アカウント記録と保存済みプレイリストをすべて並行して読み込んでいます。",
      playlistLoadingTitle:"ブロックリストを読み込み中",
      playlistProgress:"{total} 件中 {loaded} 件を読み込みました。",
      playlistProgressPage:"{page} ページまで {loaded} 件を読み込みました。",
      playlistDone:"プレイリストを読み込みました：{count} 件。",
      loadingPartial:"一部のアカウント記録を読み込めませんでした",
      loadingDone:"フィルターリストの読み込み完了",
      loadingApplying:"選択したフィルターを適用中…",
      loadingFailed:"フィルターリストを完全に読み込めませんでした",
      statusNoToken:"ASMR.one のログイン状態を確認できません。ログインしてページを更新してください。",
      statusUpdated:"{count} 件の記録を更新しました。フィルターを適用しています。"
    },
    ko: {
      appTitle:"ASMR.one 작품 필터", language:"표시 언어", languageAuto:"브라우저 언어 자동 감지",
      languageZh:"简体中文", languageZhTraditional:"繁體中文", languageEn:"English", languageJa:"日本語", languageKo:"한국어",
      filtersTitle:"계정 기록 필터", filtersHint:"일반 Works 목록에서 숨길 기록을 선택하세요.",
      hideRated:"Rated · 평가 완료", hideListening:"Listening · 재생 중", hideListened:"Listened · 감상 완료",
      hideReplay:"Replay · 다시 듣기", hidePostponed:"Postponed · 보류",
      hideSameRj:"한 번에 표시/숨기기", hideMarked:"듣고 싶음 · Marked", statusCounts:"듣고 싶음 {marked} · 재생 중 {listening} · 감상 완료 {listened} · 다시 듣기 {replay} · 보류 {postponed}",
      playlistTitle:"사용자 지정 재생목록", hidePlaylistWorks:"저장된 재생목록의 작품 숨기기",
      playlistHint:"ASMR.one 재생목록 URL 또는 ID를 하나 이상 추가하세요. 저장한 목록은 계속 유지되며 모두 필터링에 사용됩니다.",
      playlistAdd:"＋ 추가", playlistInvalid:"올바른 ASMR.one 재생목록 URL 또는 ID를 입력하세요.", playlistDuplicate:"이미 추가된 재생목록입니다.", playlistEmpty:"추가된 사용자 지정 재생목록이 없습니다.", playlistRemove:"재생목록 삭제", playlistTarget:"내보낼 재생목록",
      statusOtherPage:"자동 필터링은 Works 목록에서만 실행됩니다. 현재 페이지는 그대로 둡니다.",
      playlistPlaceholder:"https://asmr.one/playlist/…", savePlaylist:"저장 후 재생목록 읽기",
      exportPlaylist:"계정 기록 내보내기", enterPlaylist:"올바른 재생목록 URL 또는 ID를 입력하세요.",
      exportConfirm:"Rated, Marked, Listening, Listened, Replay, Postponed 기록을 선택한 재생목록에 씁니다. 계속할까요?",
      exportRunning:"계정 기록 내보내는 중…", exportDone:"내보내기가 완료되었습니다.", playlistSaved:"재생목록을 추가하고 저장했습니다.", playlistRemoved:"재생목록을 삭제했습니다.",
      statusTitle:"작동 상태", statusWaiting:"ASMR.one 페이지 대기 중…", statusNotOnSite:"페이지 기능을 사용하려면 ASMR.one 탭을 여세요.",
      accountWorks:"계정 기록", ratedWorks:"평가", playlistWorks:"재생목록 작품", hiddenWorks:"숨김",
      progressStatus:"Listening · Listened · Replay · Postponed", sourceLabel:"재생목록: ",
      refresh:"목록 강제 새로고침", rescan:"페이지 다시 스캔", exportNote:"내보내기는 쓰기 작업입니다. 전용 재생목록을 사용하고 대상을 먼저 확인하세요.",
      noContentScript:"ASMR.one 페이지를 한 번 새로고침한 뒤 확장 프로그램을 다시 여세요.",
      shortcutSettings:"단축키 설정", loadingFailedDetail:"목록을 새로고침하지 못했습니다. 마지막으로 저장된 규칙을 계속 사용합니다.",
      statusScan:"카드 {scanned}개 검사 · {hidden}개 숨김 · ID 규칙 {ids}개 · RJ 규칙 {rj}개",
      loadingTitle:"ASMR.one 필터 목록을 읽는 중…",
      loadingDetail:"평가, 재생 진행 기록 및 사용자 지정 차단 목록을 읽고 있습니다.",
      loadingRecordsTitle:"계정 기록 읽는 중",
      loadingRecords:"평가와 재생 상태를 동시에 읽고 있습니다.",
      loadingRecordsPlaylist:"계정 기록과 저장된 모든 재생목록을 동시에 읽고 있습니다.",
      playlistLoadingTitle:"차단 재생목록 읽는 중",
      playlistProgress:"전체 {total}개 중 {loaded}개를 읽었습니다.",
      playlistProgressPage:"{page}페이지까지 {loaded}개를 읽었습니다.",
      playlistDone:"재생목록을 읽었습니다: {count}개.",
      loadingPartial:"일부 계정 기록을 읽지 못했습니다",
      loadingDone:"필터 목록 읽기 완료",
      loadingApplying:"선택한 필터를 적용하는 중…",
      loadingFailed:"필터 목록을 모두 읽지 못했습니다",
      statusNoToken:"ASMR.one 로그인 상태를 찾을 수 없습니다. 로그인한 뒤 페이지를 새로고침하세요.",
      statusUpdated:"기록 {count}개를 업데이트했습니다. 선택한 필터를 적용합니다."
    }
  };

  function normalizeLanguage(value) {
    const raw = String(value || "").replace(/_/g, "-").toLowerCase();
    if (raw === "zh" || raw.startsWith("zh-hant") || raw.startsWith("zh-tw") ||
        raw.startsWith("zh-hk") || raw.startsWith("zh-mo")) return "zh-TW";
    if (raw.startsWith("zh")) return "zh-CN";
    if (raw.startsWith("ja")) return "ja";
    if (raw.startsWith("ko")) return "ko";
    return "en";
  }

  function resolveLanguage(preference = "auto") {
    if (preference && preference !== "auto") return normalizeLanguage(preference);
    let browserLanguage = "en";
    try { browserLanguage = chrome.i18n.getUILanguage(); }
    catch (_) {
      try { browserLanguage = navigator.language || "en"; } catch (_) {}
    }
    return normalizeLanguage(browserLanguage);
  }

  function t(key, language) {
    const lang = MESSAGES[language] ? language : "en";
    return MESSAGES[lang][key] ?? MESSAGES.en[key] ?? key;
  }

  globalThis.ASMRFilterI18n = Object.freeze({MESSAGES, normalizeLanguage, resolveLanguage, t});
})();

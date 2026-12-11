(() => {
  "use strict";

  // 文字比對作為備援, 特別是沒有固定 ID 的 "WEB" 分頁
  const labelsByOption = {
    hideAi: ["ai模式", "aimode", "copilot", "copilotsearch"],
    hideWeb: ["web", "網頁", "网页"],
    hideVideos: ["影片", "視頻", "视频", "video", "videos"],
    hideMaps: ["地圖", "地图", "map", "maps"],
    hideNews: ["新聞", "新闻", "news"]
  };

  function updateSearchNav(hiddenLabels, moveTools) {
    const navLists = document.querySelectorAll("#b-scopeList, nav.b_scopebar > ul");

    for (const list of navLists) {
      for (const item of list.children) {
        if (item.tagName !== "LI") continue;

        const link = item.querySelector(":scope > a, :scope > button");
        const label = link?.textContent.replace(/\s+/g, "").toLowerCase() ?? "";

        if (hiddenLabels.has(label)) {
          item.style.setProperty("display", "none", "important");
        }
      }

      if (!moveTools) continue;

      const menu = list.querySelector(":scope > #b-scopeListItem-menu");
      const tools = menu?.querySelector("#scope_tools_wrapper");
      if (tools) {
        // 搬移原有節點, 保留 Bing 綁定的點擊事件
        const images = list.querySelector(":scope > #b-scopeListItem-images");
        list.insertBefore(tools, images ? images.nextElementSibling : menu);
      }
    }
  }

  async function start() {
    const settings = await chrome.storage.local.get(defaultSettings).catch(() => defaultSettings);
    if (!settings.enabled) return;

    const disabledOptions = Object.keys(defaultSettings).filter(option => !settings[option]);
    document.documentElement.setAttribute("data-bb-disabled-options", disabledOptions.join(" "));

    const hiddenLabels = new Set(
      Object.entries(labelsByOption).flatMap(([option, labels]) => settings[option] ? labels : [])
    );
    let scheduled = false;

    // Bing 若重新產生導覽列, 也再次套用規則
    const observer = new MutationObserver(() => {
      if (scheduled) return;
      scheduled = true;

      requestAnimationFrame(() => {
        scheduled = false;
        updateSearchNav(hiddenLabels, settings.moveTools);
      });
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });

    updateSearchNav(hiddenLabels, settings.moveTools);
  }

  if (document.documentElement) {
    start();
  } else {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  }
})();

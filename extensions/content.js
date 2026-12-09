(() => {
  "use strict";

  // 隱藏搜尋導覽列上指定的分頁
  const hiddenIds = new Set([
    "b-scopeListItem-copilotsearch",
    "b-scopeListItem-conv",
    "b-scopeListItem-video",
    "b-scopeListItem-local",
    "b-scopeListItem-news"
  ]);

  // 文字比對作為備援, 特別是沒有固定 ID 的 "WEB" 分頁
  const hiddenLabels = new Set([
    "ai模式", "aimode", "copilot", "copilotsearch",
    "web", "網頁", "网页",
    "影片", "視頻", "视频", "video", "videos",
    "地圖", "地图", "map", "maps",
    "新聞", "新闻", "news"
  ]);

  function updateSearchNav() {
    const navLists = document.querySelectorAll("#b-scopeList, nav.b_scopebar > ul");

    for (const list of navLists) {
      for (const item of list.children) {
        if (item.tagName !== "LI") continue;

        const link = item.querySelector(":scope > a, :scope > button");
        const label = link?.textContent.replace(/\s+/g, "").toLowerCase() ?? "";

        if (hiddenIds.has(item.id) || hiddenLabels.has(label)) {
          item.style.setProperty("display", "none", "important");
        }
      }

      const menu = list.querySelector(":scope > #b-scopeListItem-menu");
      const tools = menu?.querySelector("#scope_tools_wrapper");
      if (tools) {
        // 搬移原有節點, 保留 Bing 綁定的點擊事件
        const images = list.querySelector(":scope > #b-scopeListItem-images");
        list.insertBefore(tools, images ? images.nextElementSibling : menu);
      }
    }
  }

  function start() {
    let scheduled = false;

    // Bing 若重新產生導覽列, 也再次套用規則
    const observer = new MutationObserver(() => {
      if (scheduled) return;
      scheduled = true;

      requestAnimationFrame(() => {
        scheduled = false;
        updateSearchNav();
      });
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });

    updateSearchNav();
  }

  if (document.documentElement) {
    start();
  } else {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  }
})();

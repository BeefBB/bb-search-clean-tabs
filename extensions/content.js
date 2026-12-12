(() => {
  "use strict";

  // 文字比對作為備援
  const labelsByOption = {
    hideAi: ["ai模式", "aimode", "copilot", "copilotsearch"],
    hideWeb: ["web", "網頁", "网页", "webmode", "網頁模式", "网页模式"],
    hideImages: ["圖片", "图片", "image", "images"],
    hideVideos: ["影片", "視頻", "视频", "video", "videos"],
    hideMaps: ["地圖", "地图", "map", "maps"],
    hideNews: ["新聞", "新闻", "news"],
    hideShopping: ["購物", "购物", "shopping"],
    hideFlights: ["航班", "flight", "flights"],
    hideTools: ["工具", "tools"]
  };

  function updateSearchNav(hiddenLabels, settings) {
    const navLists = document.querySelectorAll("#b-scopeList, nav.b_scopebar > ul");

    for (const list of navLists) {
      const menu = list.querySelector(":scope > #b-scopeListItem-menu");
      const links = list.querySelectorAll(":scope > li > :is(a, button), :scope > #b-scopeListItem-menu :is(a, button)");

      for (const link of links) {
        const label = link.textContent.replace(/\s+/g, "").toLowerCase();
        if (!hiddenLabels.has(label)) continue;

        const item = link.closest("li");
        // "全部" 有時也會顯示為 "Web"
        if (item?.id === "b-scopeListItem-web") continue;

        const target = item && item !== menu ? item : link;
        target.style.setProperty("display", "none", "important");
      }

      if (!menu) continue;

      // 搬移原有節點, 保留 Bing 綁定的點擊事件
      const tools = settings.moveTools && menu.querySelector("#scope_tools_wrapper");
      if (tools) {
        const images = list.querySelector(":scope > #b-scopeListItem-images");
        list.insertBefore(tools, images ? images.nextElementSibling : menu);
      }

      const shopping = settings.moveShopping && !settings.hideShopping && menu.querySelector("#b-scopeListItem-shop");
      if (shopping) list.insertBefore(shopping, list.querySelector(":scope > #b-scopeListItem-flights") ?? menu);

      const flights = settings.moveFlights && !settings.hideFlights && menu.querySelector("#b-scopeListItem-flights");
      if (flights) list.insertBefore(flights, menu);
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
        updateSearchNav(hiddenLabels, settings);
      });
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });

    updateSearchNav(hiddenLabels, settings);
  }

  if (document.documentElement) {
    start();
  } else {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  }
})();

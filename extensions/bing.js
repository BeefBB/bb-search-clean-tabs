(() => {
  "use strict";

  const tabById = {
    "b-scopeListItem-copilotsearch": "ai",
    "b-scopeListItem-conv": "ai",
    "b-scopeListItem-webscope": "web",
    "b-scopeListItem-images": "images",
    "b-scopeListItem-video": "videos",
    "b-scopeListItem-local": "maps",
    "b-scopeListItem-news": "news",
    "b-scopeListItem-shop": "shopping",
    "b-scopeListItem-flights": "flights",
    "scope_tools_wrapper": "tools"
  };

  function getTab(item) {
    // "全部" 有時也會顯示為 "Web"
    if (item.id === "b-scopeListItem-web") return { item };
    const link = item.querySelector("a, button") ?? item;
    const key = tabById[item.id] ?? tabByLabel.get(normalizeLabel(link.textContent));
    return { key, item };
  }

  startSearchNav(["class", "hidden"], settings => {
    for (const list of document.querySelectorAll("#b-scopeList, nav.b_scopebar > ul")) {
      const more = list.querySelector(":scope > #b-scopeListItem-menu");
      const menu = more?.querySelector("ul");
      const mainTabs = Array.from(list.querySelectorAll(":scope > li:not(#b-scopeListItem-menu, .b_hide, [hidden])"), getTab);
      const menuTabs = menu && Array.from(menu.querySelectorAll(":scope > li:not(.b_hide)"), getTab);
      applyTabs(settings, more, mainTabs, menuTabs);
    }
  });
})();

(() => {
  "use strict";

  const tabByUdm = {
    2: "images", 7: "videos", 14: "web", 18: "forums", 28: "shopping", 36: "books", 39: "shortVideos", 50: "ai",
    vids: "videos", short_vids: "shortVideos", web: "web", forums: "forums", books: "books"
  };
  const tabByTbm = {
    isch: "images", vid: "videos", shop: "shopping", nws: "news", bks: "books", flm: "flights"
  };

  function getKey(link) {
    if (link?.hasAttribute("href")) {
      if (link.pathname === "/maps") return "maps";
      if (link.pathname === "/travel/flights") return "flights";
      const params = new URLSearchParams(link.search);
      const key = tabByUdm[params.get("udm")] ?? tabByTbm[params.get("tbm")];
      if (key) return key;
    }

    // 目前選取的分頁沒有 href
    if (link) return tabByLabel.get(normalizeLabel(link.textContent));
  }

  startSearchNav(["href", "aria-controls", "hidden"], settings => {
    const tools = document.getElementById("hdtb-tls");
    tools?.toggleAttribute("data-bb-hidden", settings.tools === "hide");

    const nav = tools?.closest('[role="navigation"], nav, #hdtb') ?? document.getElementById("hdtb");
    const list = nav?.querySelector('[role="list"]') ??
      document.querySelector('[role="navigation"] [role="list"]:has(> [role="listitem"] > [role="button"][aria-controls])');
    if (!list) return;

    // 展開時 Google 會把選單移到導覽列外
    const button = list.querySelector(':scope > [role="listitem"] > [role="button"][aria-controls]');
    const more = button?.parentElement;
    const menu = button && document.getElementById(button.getAttribute("aria-controls"));
    const mainTabs = Array.from(list.children)
      .filter(item => item !== more)
      .map(item => ({ key: getKey(item.querySelector("a")), item }));
    const menuTabs = menu && Array.from(menu.children).flatMap(row => {
      const link = row.querySelector('a, button, [role="menuitem"]');
      if (!link) return [];
      // 只移動最內層的分頁, 讓選單的間距和圖示留在原處
      const tab = link.closest('[role="listitem"]');
      const item = row.contains(tab) ? tab : row;
      return { key: getKey(link), item, row };
    });
    applyTabs(settings, more, mainTabs, menuTabs);
  });
})();

"use strict";

function normalizeLabel(label) {
  return label.replace(/\s+/g, "").toLowerCase();
}

const tabByLabel = new Map();
for (const [key, { label, aliases }] of Object.entries(tabOptions)) {
  for (const name of [label, ...aliases]) {
    tabByLabel.set(normalizeLabel(name), key);
  }
}

function applyTabs(settings, more, mainTabs, menuTabs) {
  const outside = new Map();
  for (const { key, item } of mainTabs) {
    item.toggleAttribute("data-bb-hidden", settings[key] === "hide");
    if (key) outside.set(key, item);
  }

  if (!more || !menuTabs) return;

  const moving = new Map();
  let empty = true;
  for (const { key, item, row = item } of menuTabs) {
    if (row.hidden) continue;
    const mode = settings[key];
    const hidden = mode === "hide" || mode === "move";
    row.toggleAttribute("data-bb-hidden", hidden);
    if (!hidden) empty = false;
    if (mode === "move" && !outside.has(key)) moving.set(key, item);
  }

  // 保留主列原有順序, 分批載入的分頁依設定順序插入
  let next = more;
  for (const key of Object.keys(tabOptions).reverse()) {
    if (settings[key] !== "move") continue;
    const item = moving.get(key) ?? outside.get(key);
    if (moving.has(key)) {
      item.removeAttribute("data-bb-hidden");
      next.before(item);
    }
    if (item?.nextElementSibling === next) next = item;
  }
  more.toggleAttribute("data-bb-hidden", empty);
}

async function startSearchNav(attributeFilter, update) {
  let settings;
  try {
    settings = await chrome.storage.local.get(defaultSettings);
  } catch {
    return;
  }
  if (!settings.enabled) return;

  let scheduled = false;
  const observer = new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      update(settings);
    });
  });

  observer.observe(document, {
    childList: true,
    subtree: true,
    attributeFilter
  });
  update(settings);
}

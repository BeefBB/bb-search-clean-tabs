(() => {
  "use strict";

  const form = document.querySelector("form");
  const body = form.querySelector("tbody");
  const status = document.querySelector("#status");
  const modes = { hide: "隱藏", show: "顯示", move: "外移" };

  function showError(message) {
    status.textContent = message;
    status.hidden = false;
  }

  for (const [key, tab] of Object.entries(tabOptions)) {
    const row = body.insertRow();
    const title = document.createElement("th");
    title.scope = "row";
    title.textContent = tab.label;
    row.append(title);

    for (const [mode, name] of Object.entries(modes)) {
      const cell = row.insertCell();
      if (mode === "move" && !tab.movable) continue;

      const label = document.createElement("label");
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = key;
      radio.value = mode;
      radio.setAttribute("aria-label", tab.label + " " + name);
      label.append(radio);
      cell.append(label);
    }
  }

  let settings;
  function displaySetting(key) {
    const control = form.elements.namedItem(key);
    if (key === "enabled") control.checked = settings.enabled;
    else control.value = settings[key];
  }

  chrome.storage.local.get(defaultSettings).then(stored => {
    settings = stored;
    for (const key of Object.keys(defaultSettings)) displaySetting(key);
    form.querySelector("fieldset").disabled = false;
  }).catch(() => showError("無法讀取設定"));

  form.addEventListener("change", async ({ target: option }) => {
    const key = option.name;
    const value = key === "enabled" ? option.checked : option.value;
    const controls = option.closest("tr, label.activation").querySelectorAll("input");
    const hadFocus = document.activeElement === option;
    for (const input of controls) input.disabled = true;
    status.hidden = true;

    try {
      await chrome.storage.local.set({ [key]: value });
      settings[key] = value;
    } catch {
      displaySetting(key);
      showError("無法儲存設定");
    } finally {
      for (const input of controls) input.disabled = false;
      if (hadFocus && document.activeElement === document.body) option.focus();
    }
  });
})();

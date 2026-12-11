(() => {
  "use strict";

  const form = document.querySelector("form");
  const status = document.querySelector("#status");

  function showError(message) {
    status.textContent = message;
    status.hidden = false;
  }

  function flipVisibility(name, value) {
    return name.startsWith("hide") ? !value : value;
  }

  chrome.storage.local.get(defaultSettings).then(settings => {
    for (const [name, checked] of Object.entries(settings)) {
      form.elements.namedItem(name).checked = flipVisibility(name, checked);
    }
    for (const group of form.querySelectorAll("fieldset")) {
      group.disabled = false;
    }
  }).catch(() => showError("無法讀取設定"));

  form.addEventListener("change", async ({ target: option }) => {
    const checked = option.checked;
    const hadFocus = document.activeElement === option;
    option.disabled = true;
    status.hidden = true;

    try {
      await chrome.storage.local.set({ [option.name]: flipVisibility(option.name, checked) });
    } catch {
      option.checked = !checked;
      showError("無法儲存設定");
    } finally {
      option.disabled = false;
      if (hadFocus && document.activeElement === document.body) option.focus();
    }
  });
})();

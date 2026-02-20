const toggle: HTMLInputElement | null = document.getElementById(
  "plainTextCopyToggle",
) as HTMLInputElement;

chrome.storage.local.get("enabled", ({ enabled }: { enabled: boolean }) => {
  toggle.checked = enabled;
});

toggle.addEventListener("change", () => {
  chrome.storage.local.set({ enabled: toggle.checked });
});
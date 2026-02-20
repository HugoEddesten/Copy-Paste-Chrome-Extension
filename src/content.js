document.addEventListener("copy", async (e) => {
  const { enabled } = await chrome.storage.local.get("enabled");
  if (!enabled) return;

  const selection = window.getSelection();
  if (!selection) return;

  const plainText = selection.toString();
  await navigator.clipboard.writeText(plainText)
  console.log(plainText)
  e.preventDefault();
});

export {};

const offlineNote = document.querySelector<HTMLElement>(".offline-note");
let restoreTimer: number | undefined;

function offlineMessage(): string {
  return document.documentElement.lang.toLowerCase().startsWith("ar")
    ? "أنت غير متصل. هذه نسخة محلية؛ الروابط الخارجية تحتاج إلى اتصال."
    : "You're offline. This is a local snapshot; external links need a connection.";
}

function updateNetworkNotice(online: boolean): void {
  if (!offlineNote) return;
  window.clearTimeout(restoreTimer);
  offlineNote.hidden = false;
  offlineNote.textContent = online
    ? (document.documentElement.lang.toLowerCase().startsWith("ar") ? "عاد الاتصال بالشبكة." : "Connection restored.")
    : offlineMessage();
  if (online) restoreTimer = window.setTimeout(() => { offlineNote.hidden = true; }, 2800);
}

if (offlineNote) {
  offlineNote.setAttribute("role", "status");
  offlineNote.setAttribute("aria-live", "polite");
  offlineNote.setAttribute("aria-atomic", "true");
  offlineNote.hidden = navigator.onLine;
  if (!navigator.onLine) updateNetworkNotice(false);
  window.addEventListener("offline", () => updateNetworkNotice(false));
  window.addEventListener("online", () => updateNetworkNotice(true));
}

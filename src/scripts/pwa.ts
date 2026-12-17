type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const status = document.querySelector<HTMLElement>("#network-status");
const statusMessage = status?.querySelector<HTMLElement>("[data-network-message]");
const installButton = document.querySelector<HTMLButtonElement>("#install-app");
let installPrompt: InstallPromptEvent | null = null;
let restoreTimer: number | undefined;

function isArabic(): boolean {
  return document.documentElement.lang.toLowerCase().startsWith("ar");
}

function showNetworkState(online: boolean): void {
  if (!status || !statusMessage) return;
  window.clearTimeout(restoreTimer);
  status.hidden = false;
  status.dataset.state = online ? "online" : "offline";
  statusMessage.textContent = online
    ? (isArabic() ? "عاد الاتصال بالشبكة." : "Connection restored.")
    : (isArabic() ? "أنت غير متصل. نعرض النسخة المحفوظة من VOID حيثما أمكن." : "You're offline. The cached VOID experience is available where possible.");
  if (online) {
    restoreTimer = window.setTimeout(() => { status.hidden = true; }, 2800);
  }
}

window.addEventListener("offline", () => showNetworkState(false));
window.addEventListener("online", () => showNetworkState(true));

if (!navigator.onLine) showNetworkState(false);

if ("serviceWorker" in navigator && window.isSecureContext) {
  const registerWorker = () => {
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
      // The portfolio remains usable online when service workers are unavailable.
    });
  };
  if (document.readyState === "complete") registerWorker();
  else window.addEventListener("load", registerWorker, { once: true });
}

window.addEventListener("beforeinstallprompt", (event: Event) => {
  const promptEvent = event as InstallPromptEvent;
  if (!installButton) return;
  promptEvent.preventDefault();
  installPrompt = promptEvent;
  installButton.hidden = false;
  installButton.textContent = isArabic() ? "تثبيت الموقع" : "INSTALL APP";
});

installButton?.addEventListener("click", async () => {
  if (!installPrompt) return;
  await installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installButton.hidden = true;
});

window.addEventListener("appinstalled", () => {
  installPrompt = null;
  if (installButton) installButton.hidden = true;
});

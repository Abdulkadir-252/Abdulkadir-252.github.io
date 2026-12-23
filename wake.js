// Some live demos run on free hosting that sleeps after 15 minutes without visitors.
// One request to each, sent when this page opens, wakes them before anyone clicks a link.
(() => {
  const asleepAfter = 14 * 60 * 1000;
  let last = 0;
  const wake = () => {
    if (document.visibilityState !== "visible" || Date.now() - last < asleepAfter) return;
    last = Date.now();
    const demos = new Set([...document.querySelectorAll('a[href*=".onrender.com"]')].map((a) => new URL(a.href).origin));
    for (const origin of demos) fetch(origin, { mode: "no-cors", credentials: "omit", cache: "no-store" }).catch(() => {});
  };
  document.addEventListener("visibilitychange", wake); // also when someone comes back to this tab later
  wake();
})();

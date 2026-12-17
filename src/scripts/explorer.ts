// Repository explorer, status evidence, derived metrics and comparison: one public data source.
type Repo = { name: string; html_url: string; homepage: string | null; description: string | null; language: string | null; fork: boolean; archived: boolean; stargazers_count: number; forks_count: number; open_issues_count: number; created_at: string; pushed_at: string; license: { spdx_id: string } | null };
type Snap = { at: number; repos: Repo[] };
const KEY = "senju-explorer-v1", TTL = 600_000;
const URL_ = "https://api.github.com/users/senju-isthebest/repos?per_page=100&sort=pushed";
const words = {
  en: { title: "Repository explorer", search: "Search repositories", recent: "Recently pushed", stars: "Most stars", name: "Name", compare: "Compare two repositories", pick: "Choose a repository", loading: "Loading public repositories…", asof: "Read from GitHub at", stale: "Showing saved data from", limit: "GitHub rate limit reached. Try again later.", fail: "Could not reach GitHub.", retry: "Retry", none: "No repository matches.", archived: "Archived on GitHub", pushed: "Last push", link: "Listed website (not checked)", sum: (n: number, o: number, s: number) => `${n} public repositories, ${o} not forks, ${s} stars in total`, rows: ["Language", "Stars", "Forks", "Open issues and pull requests", "Created", "Last push", "Archived", "License"], yes: "Yes", no: "No", unknown: "Unknown" },
  ar: { title: "مستكشف المستودعات", search: "ابحث في المستودعات", recent: "الأحدث دفعًا", stars: "الأكثر نجومًا", name: "الاسم", compare: "قارن بين مستودعين", pick: "اختر مستودعًا", loading: "جارٍ تحميل المستودعات العامة…", asof: "قُرئت من GitHub في", stale: "تُعرض بيانات محفوظة من", limit: "تم بلوغ حد طلبات GitHub. حاول لاحقًا.", fail: "تعذر الوصول إلى GitHub.", retry: "أعد المحاولة", none: "لا يوجد مستودع مطابق.", archived: "مؤرشف على GitHub", pushed: "آخر دفع", link: "الموقع المدرج (لم يُفحص)", sum: (n: number, o: number, s: number) => `المستودعات العامة: ${n}، غير المتفرعة: ${o}، مجموع النجوم: ${s}`, rows: ["اللغة", "النجوم", "التفرعات", "المشكلات وطلبات الدمج المفتوحة", "تاريخ الإنشاء", "آخر دفع", "مؤرشف", "الرخصة"], yes: "نعم", no: "لا", unknown: "غير معروف" },
};
const host = document.querySelector("#github-intelligence");
if (host) {
  const el = <K extends keyof HTMLElementTagNameMap>(tag: K, text = "") => { const n = document.createElement(tag); n.textContent = text; return n; };
  const lang = () => (document.documentElement.lang === "ar" ? "ar" : "en");
  const day = (v: string | number) => new Date(v).toLocaleDateString(lang() === "ar" ? "ar-JO" : "en-GB", { dateStyle: "medium" });
  const root = el("div"); root.className = "explorer";
  const title = el("h3"), status = el("p"), retry = el("button"), sum = el("p"), search = el("input"), sort = el("select"), list = el("ul"), legend = el("h4"), a = el("select"), b = el("select"), table = el("table");
  status.setAttribute("role", "status"); search.type = "search"; retry.type = "button"; retry.hidden = true;
  root.append(title, status, retry, sum, search, sort, list, legend, a, b, table);
  host.append(root);
  let snap: Snap | null = null, problem: "" | "limit" | "fail" = "", busy = false;

  const read = (): Snap | null => { try { const s = JSON.parse(localStorage.getItem(KEY) ?? "null"); return Array.isArray(s?.repos) ? s : null; } catch { return null; } };
  async function load() {
    if (busy) return;
    busy = true; problem = ""; snap = read(); render();
    if (!snap || Date.now() - snap.at > TTL) {
      try {
        const res = await fetch(URL_, { credentials: "omit", headers: { Accept: "application/vnd.github+json" } });
        if (!res.ok) { problem = res.status === 403 || res.status === 429 ? "limit" : "fail"; throw new Error(); }
        snap = { at: Date.now(), repos: await res.json() };
        try { localStorage.setItem(KEY, JSON.stringify(snap)); } catch { /* storage blocked: keep in memory */ }
      } catch { problem ||= "fail"; }
    }
    busy = false; render();
  }
  function options(select: HTMLSelectElement, items: [string, string][]) {
    const keep = select.value;
    select.replaceChildren(...items.map(([value, text]) => new Option(text, value)));
    if (items.some(([v]) => v === keep)) select.value = keep;
  }
  function render() {
    const t = words[lang()], repos = snap?.repos ?? [];
    title.textContent = t.title; legend.textContent = t.compare; retry.textContent = t.retry;
    search.placeholder = t.search; search.setAttribute("aria-label", t.search); sort.setAttribute("aria-label", t.title);
    const time = snap ? new Date(snap.at).toLocaleString(lang() === "ar" ? "ar-JO" : "en-GB") : "";
    status.textContent = problem ? `${t[problem]}${snap ? ` ${t.stale} ${time}.` : ""}` : busy && !snap ? t.loading : snap ? `${t.asof} ${time}` : "";
    retry.hidden = !problem;
    sum.textContent = snap ? t.sum(repos.length, repos.filter(r => !r.fork).length, repos.reduce((n, r) => n + r.stargazers_count, 0)) : "";
    options(sort, [["recent", t.recent], ["stars", t.stars], ["name", t.name]]);
    for (const s of [a, b]) { s.setAttribute("aria-label", t.pick); options(s, [["", t.pick], ...repos.map(r => [r.name, r.name] as [string, string])]); }
    renderList(); renderTable();
  }
  function renderList() {
    const t = words[lang()], q = search.value.trim().toLowerCase();
    const found = (snap?.repos ?? []).filter(r => `${r.name} ${r.description ?? ""} ${r.language ?? ""}`.toLowerCase().includes(q));
    if (sort.value === "stars") found.sort((x, y) => y.stargazers_count - x.stargazers_count);
    if (sort.value === "name") found.sort((x, y) => x.name.localeCompare(y.name));
    list.replaceChildren(...found.map(r => {
      const li = el("li"), link = el("a", r.name);
      link.href = r.html_url; link.target = "_blank"; link.rel = "noreferrer";
      li.append(link, el("span", `${r.archived ? t.archived + ". " : ""}${t.pushed}: ${day(r.pushed_at)}`));
      if (r.homepage && /^https?:\/\//.test(r.homepage)) { const site = el("a", t.link); site.href = r.homepage; site.target = "_blank"; site.rel = "noreferrer"; li.append(site); }
      return li;
    }));
    if (snap && !found.length) list.append(el("li", t.none));
  }
  function renderTable() {
    const t = words[lang()], pair = [a.value, b.value].map(n => snap?.repos.find(r => r.name === n));
    table.replaceChildren();
    if (!pair[0] || !pair[1]) return;
    const cells = pair.map(r => [r!.language ?? t.unknown, r!.stargazers_count, r!.forks_count, r!.open_issues_count, day(r!.created_at), day(r!.pushed_at), r!.archived ? t.yes : t.no, r!.license?.spdx_id ?? t.unknown]);
    [["", pair[0].name, pair[1].name], ...t.rows.map((label, i) => [label, cells[0][i], cells[1][i]])].forEach(row => {
      const tr = table.insertRow();
      row.forEach(v => tr.append(el(tr.rowIndex === 0 || tr.cells.length === 0 ? "th" : "td", String(v))));
    });
  }
  search.addEventListener("input", renderList); sort.addEventListener("change", renderList);
  a.addEventListener("change", renderTable); b.addEventListener("change", renderTable);
  retry.addEventListener("click", () => void load());
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  render();
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => { if (entries.some(e => e.isIntersecting)) { io.disconnect(); void load(); } });
    io.observe(host);
  } else void load();
}
export {};

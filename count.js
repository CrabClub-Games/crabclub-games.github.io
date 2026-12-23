(() => {
  const TOKEN = "cf133b228b0544c8892bc242a7744681", KEY = "c2_jibun", say = t => {
    const d = document.createElement("div"); d.textContent = t; d.id = "jibun";
    d.style.cssText = "position:fixed;left:12px;right:12px;top:12px;z-index:9999;padding:16px;background:#1f5a44;color:#fff;font:17px/1.6 sans-serif;text-align:center";
    document.body.append(d); setTimeout(() => d.remove(), 8000);
  };
  const mark = () => {
    if (location.hash !== "#jibun" && location.hash !== "#jibun-off") return;
    const on = location.hash === "#jibun";
    try { on ? localStorage.setItem(KEY, "1") : localStorage.removeItem(KEY); say(on ? "この端末からのアクセスは、数えません" : "この端末からのアクセスも、数えます"); }
    catch { say("この画面では設定を保存できません"); }
    history.replaceState(null, "", location.pathname);
  };
  mark(); addEventListener("hashchange", mark);
  let me = false; try { me = !!localStorage.getItem(KEY); } catch {}
  if (!TOKEN || me || location.hostname !== "crabclub-games.github.io") return;
  const s = document.createElement("script"); s.type = "module"; s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.dataset.cfBeacon = JSON.stringify({ token: TOKEN }); document.head.append(s);
})();

// MotoVarsiti static-site behaviours (replaces the original DynLayer-era scripts).
// Absolutely positioned layers don't give their container any height:
// grow the page sheet to fit the lowest layer.
function fitLayoutPage() {
  const page = document.querySelector(".mv-layout .mv-page");
  if (!page) return;
  const top = page.getBoundingClientRect().top;
  let bottom = 0;
  page.querySelectorAll("*").forEach(el => {
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") return;
    const r = el.getBoundingClientRect();
    // fixed-height layers let their text overflow: count scrollHeight too
    bottom = Math.max(bottom, r.bottom - top, r.top + el.scrollHeight - top);
  });
  page.style.minHeight = Math.max(470, Math.ceil(bottom) + 24) + "px";
}
window.addEventListener("load", fitLayoutPage);
window.addEventListener("resize", fitLayoutPage);

document.addEventListener("DOMContentLoaded", () => {
  fitLayoutPage();
  // Home page: hovering a nav picture swaps the centre text for its caption.
  const main = document.getElementById("layTxtMain");
  document.querySelectorAll("[data-caption]").forEach(a => {
    const cap = document.getElementById(a.dataset.caption);
    if (!cap || !main) return;
    const on = () => { cap.style.visibility = "visible"; main.style.visibility = "hidden"; a.parentElement.classList.add("mv-hot"); };
    const off = () => { cap.style.visibility = "hidden"; main.style.visibility = "visible"; a.parentElement.classList.remove("mv-hot"); };
    a.addEventListener("mouseenter", on); a.addEventListener("focus", on);
    a.addEventListener("mouseleave", off); a.addEventListener("blur", off);
  });

  // Signpost: click to slide the menu out / back in.
  document.querySelectorAll(".mv-signpost-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const out = btn.parentElement.classList.toggle("out");
      btn.setAttribute("aria-expanded", out);
    });
  });

  // Links page: category tabs show one panel at a time.
  const tabs = document.querySelectorAll("[data-tab]");
  if (tabs.length) {
    const panels = document.querySelectorAll(".mv-tab");
    const select = id => panels.forEach(p => {
      p.hidden = p.id !== id;
      p.style.visibility = p.id === id ? "visible" : "hidden";
    });
    tabs.forEach(t => t.addEventListener("click", e => { e.preventDefault(); select(t.dataset.tab); fitLayoutPage(); history.replaceState(null, "", "#" + t.dataset.tab); }));
    const initial = location.hash.slice(1);
    select([...panels].some(p => p.id === initial) ? initial : panels[0].id);
  }

  // Bike reviews: open one make at a time (the original menu collapsed the others).
  document.querySelectorAll(".mv-menulist details").forEach(d => {
    d.addEventListener("toggle", () => {
      if (d.open) document.querySelectorAll(".mv-menulist details[open]").forEach(o => { if (o !== d) o.open = false; });
    });
  });
});

// Set the App Store number here on release day; until then the page says "Coming soon".
const STORE = "";
if (STORE) document.querySelectorAll("[data-store]").forEach(a => a.href = "https://apps.apple.com/app/id" + STORE); else document.documentElement.classList.add("nostore");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, $ = s => document.querySelector(s);
// loops play only while they can be seen
const see = new IntersectionObserver(l => l.forEach(e => { const v = e.target; if (e.isIntersecting && !calm) { if (v.dataset.src) { v.src = v.dataset.src; delete v.dataset.src } v.play().catch(() => { }) } else v.pause() }), { rootMargin: "150px" });
document.querySelectorAll("video[data-loop]").forEach(v => see.observe(v));
// water sound, off until someone asks for it
const snd = $("#sound"); let bed, on = false; const one = (f, v = .5) => { if (on) { const a = new Audio("assets/snd/" + f + ".m4a"); a.volume = v; a.play().catch(() => { }) } };
function water(x) { on = x; bed ??= Object.assign(new Audio("assets/snd/bed_tank.m4a"), { loop: true, volume: .35 }); x ? bed.play().catch(() => { }) : bed.pause(); snd.setAttribute("aria-pressed", x); snd.querySelector("span").textContent = x ? "Water sound is on" : "Turn on the water sound" }
snd?.addEventListener("click", () => water(!on));
// feed the fish, right on the page
const w = $(".widget"), fed = $(".fed"), say = $(".count"); let times = 0, busy = false;
$(".feed")?.addEventListener("click", () => { w.classList.add("touched"); if (busy) return; busy = true; times++; if (fed.dataset.src) { fed.src = fed.dataset.src; delete fed.dataset.src } fed.currentTime = 0; fed.play().then(() => w.classList.add("on")).catch(() => { busy = false }); one("feed", .6); setTimeout(() => one("eat", .5), 2600); say.textContent = times === 1 ? "Here they come!" : ["Second helping. They won’t say no.", "They like you.", "Still hungry. Always."][Math.min(times - 2, 2)] });
fed?.addEventListener("ended", () => { w.classList.remove("on"); busy = false; say.textContent = "Full and happy. Feed them again any time." });
// the film
const film = $("#film"), play = $(".film .play"); play?.addEventListener("click", () => { play.hidden = true; play.style.display = "none"; if (on) water(false); film.controls = true; film.muted = false; film.play(); film.focus() });
// animals
document.querySelectorAll(".pick button").forEach(b => b.addEventListener("click", () => { document.querySelectorAll(".pick button").forEach(x => x.setAttribute("aria-pressed", x === b)); document.querySelectorAll(".fish li").forEach(l => l.hidden = b.dataset.g !== "all" && (b.dataset.g === "free" ? l.dataset.free !== "1" : l.dataset.g !== b.dataset.g)); one("bubble") }));
document.querySelectorAll(".fish button").forEach(b => b.addEventListener("click", () => { const o = b.getAttribute("aria-expanded") === "true"; document.querySelectorAll(".fish button").forEach(x => x.setAttribute("aria-expanded", false)); b.setAttribute("aria-expanded", !o); one("bubble") }));

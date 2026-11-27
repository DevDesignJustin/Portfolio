"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type El = HTMLElement;
const q = (s: string, r?: Element | null): El[] => gsap.utils.toArray<El>(s, r ?? undefined);
const q1 = (s: string) => document.querySelector<El>(s);
const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fit a wordmark to its box: measure at 100px, scale to the width. */
function fit(el: El) {
  const cs = getComputedStyle(el);
  const avail = el.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
  el.style.fontSize = "100px";
  let w = 0;
  Array.from(el.children).forEach((c) => (w += c.getBoundingClientRect().width));
  if (w > 0) el.style.fontSize = Math.max(40, Math.floor(((100 * avail) / w) * 0.995)) + "px";
}

const CMS: Record<string, Array<[string, string]>> = {
  board: [["Role", "President"], ["Team", "Chess team · Board"], ["Favourite opening", "Queen’s Gambit"]],
  members: [["Role", "Member"], ["Team", "Chess club"], ["Favourite opening", "French Defense"]],
  alumni: [["Role", "Alumni"], ["Class of", "2026"], ["Favourite opening", "Sicilian Defense"]],
  awards: [["Title", "NJ state champions"], ["Years", "2023–2026"], ["Streak", "Four in a row"]],
};

/**
 * All of the page's behaviour: smooth anchor scrolling, keyboard shortcuts, bento tile hovers,
 * and (with motion allowed) GSAP load/scroll animation, the custom cursor and the sliding project sheets.
 */
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);    const offs: Array<() => void> = [];
    const on = <K extends keyof WindowEventMap>(el: EventTarget | null, ev: K | string, fn: (e: never) => void, o?: AddEventListenerOptions) => {
      if (!el) return;
      el.addEventListener(ev, fn as EventListener, o);
      offs.push(() => el.removeEventListener(ev, fn as EventListener, o));
    };
    const root = q1(".dl");
    if (!root) return;
    const wms = q("[data-wm]");

    // The hero keeps the window height it opened with (640–1000px); only width changes resize it.
    let hvW = 0;
    const setHv = () => {
      if (window.innerWidth === hvW) return;
      hvW = window.innerWidth;
      root.style.setProperty("--hv", Math.max(640, Math.min(window.innerHeight, 1000)) + "px");
    };
    setHv();
    // Odometer columns are as wide as the digit they land on, so 2019 reads as one word.
    const odoFit = () =>
      q(".od").forEach((od) => {
        const st = od.firstElementChild as El;
        const d = Number(st.style.getPropertyValue("--d")) || 10;
        const sp = st.children[d];
        if (sp) od.style.width = sp.getBoundingClientRect().width + "px";
      });
    const fitAll = () => {
      wms.forEach(fit);
      odoFit();
    };
    fitAll();
    document.fonts?.ready.then(() => {
      fitAll();
      ScrollTrigger.refresh();
    });
    let rT: ReturnType<typeof setTimeout>;
    on(window, "resize", () => {
      clearTimeout(rT);
      rT = setTimeout(() => {
        setHv();
        fitAll();
      }, 120);
    });

    // ---- smooth scroll for in-page links and shortcuts (instant with reduced motion)
    let scT: gsap.core.Tween | null = null;
    const glide = (el: El) => {
      let y = el.id === "top" ? 0 : el.getBoundingClientRect().top + window.scrollY;
      y = Math.max(0, Math.min(y, document.documentElement.scrollHeight - window.innerHeight));
      scT?.kill();
      if (reduce()) return window.scrollTo(0, y);
      const o = { y: window.scrollY };
      scT = gsap.to(o, {
        y,
        duration: Math.min(1.8, 0.7 + Math.abs(y - o.y) / 5000),
        ease: "power3.inOut",
        onUpdate: () => window.scrollTo(0, o.y),
        onComplete: () => void (scT = null),
      });
    };
    on(document, "click", (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('.dl a[href^="#"]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const id = a.getAttribute("href")!;
      if (id.length < 2) return;
      const el = document.querySelector<El>(id);
      if (!el) return;
      e.preventDefault();
      history.replaceState(null, "", id);
      glide(el);
    });
    const stopGlide = () => {
      scT?.kill();
      scT = null;
    };
    on(window, "wheel", stopGlide, { passive: true });
    on(window, "touchstart", stopGlide, { passive: true });

    // keyboard shortcuts: S services, W work, I index, C contact
    const keys: Record<string, string> = { s: "#services", w: "#work", i: "#index", c: "#contact" };
    on(window, "keydown", (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as El | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      const sel = keys[(e.key || "").toLowerCase()];
      const el = sel && q1(sel);
      if (el) glide(el);
    });

    // ---- WORK: what each bento tile does on hover (also with reduced motion; only the easing goes)
    q("[data-tog]").forEach((tog) => {
      const tile = tog.closest(".tile");
      const urls = q(".k-urls > span", tile).filter((x) => !x.classList.contains("k-arr"));
      on(tile, "mousemove", (e: MouseEvent) => {
        const r = tog.getBoundingClientRect();
        const s1 = e.clientX > r.left + r.width / 2;
        tog.classList.add("hov");
        tog.classList.toggle("s1", s1);
        urls[0].classList.toggle("on", !s1);
        urls[1].classList.toggle("on", s1);
      });
      on(tile, "mouseleave", () => {
        tog.classList.remove("hov", "s1");
        urls[0].classList.add("on");
        urls[1].classList.remove("on");
      });
    });
    q("[data-news]").forEach((n) => {
      const list = n.querySelector(".k-rows")!;
      const tags = q(".k-tags > span", n);
      tags.forEach((t) =>
        on(t, "mouseenter", () => {
          list.setAttribute("data-f", t.getAttribute("data-f")!);
          tags.forEach((x) => x.classList.toggle("on", x === t));
        }),
      );
      on(n.closest(".tile"), "mouseleave", () => {
        list.setAttribute("data-f", "all");
        tags.forEach((x, i) => x.classList.toggle("on", i === 0));
      });
    });
    q("[data-don]").forEach((d) => {
      const amt = d.querySelector<El>("[data-amt]")!;
      const chips = q("[data-v]", d);
      const pick = (c: El) => {
        if (c.classList.contains("on")) return;
        chips.forEach((x) => x.classList.toggle("on", x === c));
        amt.textContent = "$" + c.getAttribute("data-v");
        if (!reduce()) gsap.fromTo(amt, { yPercent: 45, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: "expo.out", overwrite: true });
      };
      chips.forEach((c) => on(c, "mouseenter", () => pick(c)));
      on(d.closest(".tile"), "mouseleave", () => pick(chips[2]));
    });
    q("[data-live]").forEach((lv) => {
      const all = q("[data-n]", lv);
      all.forEach((el) =>
        on(el, "mouseenter", () => {
          const k = el.getAttribute("data-n");
          all.forEach((x) => x.classList.toggle("hl", x.getAttribute("data-n") === k));
        }),
      );
      on(lv, "mouseleave", () => all.forEach((x) => x.classList.remove("hl")));
    });
    q("[data-search]").forEach((sr) => {
      const qq = sr.querySelector(".c-q")!;
      const chips = q("[data-q]", sr);
      const set = (c: El) => {
        chips.forEach((x) => x.classList.toggle("on", x === c));
        qq.textContent = c.getAttribute("data-q");
      };
      chips.forEach((c) => on(c, "mouseenter", () => set(c)));
      on(sr.closest(".tile"), "mouseleave", () => set(chips[1]));
    });
    q("[data-rd]").forEach((b) => {
      const t = b.closest(".tile");
      on(t, "mouseenter", () => (b.textContent = "Rd 7/7"));
      on(t, "mouseleave", () => (b.textContent = "Rd 3/7"));
    });
    q("[data-cal]").forEach((cl) => {
      const ev = cl.querySelector<El>("[data-ev]")!;
      const grid = cl.querySelector<El>(".l-grid")!;
      const def = ev.textContent;
      q("[data-e]", cl).forEach((d) => {
        on(d, "mouseenter", () => {
          ev.textContent = d.getAttribute("data-e");
          ev.classList.add("on");
        });
        on(d, "mouseleave", () => {
          ev.textContent = def;
          ev.classList.remove("on");
        });
      });
      q(".l-key [data-k]", cl).forEach((k) => {
        on(k, "mouseenter", () => {
          const c = k.getAttribute("data-k")!;
          q("i", grid).forEach((i) => i.classList.toggle("on-f", i.classList.contains(c)));
          grid.setAttribute("data-f", c);
        });
        on(k, "mouseleave", () => grid.removeAttribute("data-f"));
      });
    });
    q("[data-cms]").forEach((cm) => {
      const items = q(".l-side [data-k]", cm);
      const fields = q(".l-f", cm);
      const set = (k: string) => {
        items.forEach((x) => x.classList.toggle("on", x.getAttribute("data-k") === k));
        CMS[k].forEach((v, i) => {
          const f = fields[i];
          if (!f) return;
          f.querySelector("span")!.textContent = v[0];
          f.querySelector("b")!.textContent = v[1];
        });
      };
      set("board");
      items.forEach((it) => on(it, "mouseenter", () => set(it.getAttribute("data-k")!)));
    });
    q("[data-ck]").forEach((ck) => {
      const cells = q("i", ck);
      cells.forEach((c) => on(c, "mouseenter", () => cells.forEach((x) => x.classList.toggle("q", x === c))));
    });

    // ---- motion (only when the visitor allows it)
    const mm = gsap.matchMedia();
    mm.add(
      { motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 901px)", fine: "(hover: hover) and (pointer: fine)" },
      (ctx) => {
        const m = ctx.conditions as { motion: boolean; desktop: boolean; fine: boolean };
        const cleanups: Array<() => void> = [];
        const add = (el: EventTarget, ev: string, fn: EventListener, o?: AddEventListenerOptions) => {
          el.addEventListener(ev, fn, o);
          cleanups.push(() => el.removeEventListener(ev, fn, o));
        };
        if (!m.motion) return;

        // LOAD: header settles, the sentence rises word by word, the name rises out of the floor
        gsap
          .timeline({ delay: 0.2, defaults: { ease: "expo.out" } })
          .fromTo("[data-in]", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.06 }, 0)
          .fromTo("[data-lw]", { yPercent: 115, rotation: 5, transformOrigin: "0% 100%" }, { yPercent: 0, rotation: 0, duration: 1.15, stagger: 0.035 }, 1.0)
          .fromTo(".h-side .btn", { yPercent: 130, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.1, stagger: 0.1 }, 1.45)
          .fromTo(".hero [data-ch]", { yPercent: 105 }, { yPercent: 0, duration: 1.3, stagger: 0.05 }, 0.3);

        // The name gets thinner where the cursor is (variable proximity on Onest's weight axis)
        if (m.fine) {
          const hero = q1("[data-hero]")!;
          const chs = q(".hero [data-ch]");
          let mx = -9999, my = -9999, raf = 0;
          let centres: Array<{ x: number; y: number }> = [];
          const wts = chs.map(() => 800);
          const measure = () =>
            (centres = chs.map((c) => {
              const r = c.getBoundingClientRect();
              return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
            }));
          const loop = () => {
            for (let i = 0; i < chs.length; i++) {
              const p = centres[i];
              if (!p) continue;
              const k = Math.max(0, 1 - Math.hypot(mx - p.x, my - p.y) / 300);
              wts[i] += (800 - 640 * k * k - wts[i]) * 0.14;
              chs[i].style.fontWeight = String(Math.round(wts[i]));
            }
            raf = requestAnimationFrame(loop);
          };
          const leave = () => (mx = my = -9999);
          add(hero, "mousemove", ((e: MouseEvent) => {
            if (!centres.length) measure();
            mx = e.clientX;
            my = e.clientY;
          }) as EventListener);
          add(hero, "mouseleave", leave);
          add(hero, "mouseenter", measure);
          add(window, "scroll", leave, { passive: true });
          raf = requestAnimationFrame(loop);
          cleanups.push(() => {
            cancelAnimationFrame(raf);
            chs.forEach((c) => (c.style.fontWeight = ""));
          });
        }

        // CONTACT: the headline lines rise out of their masks
        gsap.fromTo("[data-ctl]", { yPercent: 105 }, { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: "#contact", start: "top 70%" } });

        // HERO NOTE on load
        gsap
          .timeline({ delay: 1.05, defaults: { ease: "expo.out" } })
          .fromTo(".h-note > .lab", { autoAlpha: 0, x: -18 }, { autoAlpha: 1, x: 0, duration: 0.9 }, 0)
          .fromTo(".h-note-t", { clipPath: "inset(0 0 100% 0)", y: 14 }, { clipPath: "inset(0 0 0% 0)", y: 0, duration: 1.1, clearProps: "clipPath" }, 0.12)
          .fromTo(".h-latest", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.2, ease: "expo.inOut", clearProps: "clipPath" }, 0.3)
          .fromTo(".h-latest > .lab", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 0.7)
          .fromTo("[data-roll] a", { yPercent: 110 }, { yPercent: 0, duration: 0.9 }, 0.8);

        // HERO: the rule draws in; "Latest" rolls through the four projects (pauses on hover)
        gsap.fromTo("[data-hline]", { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "expo.inOut", delay: 0.6 });
        const rollEl = q1("[data-roll]")!;
        const rollA = q("[data-roll] a");
        let rollI = 0, rollHold = false;
        add(rollEl, "mouseenter", () => (rollHold = true));
        add(rollEl, "mouseleave", () => (rollHold = false));
        const rollT = setInterval(() => {
          if (rollHold) return;
          rollI = (rollI + 1) % rollA.length;
          gsap.to(rollA, { yPercent: -100 * rollI, duration: 0.8, ease: "expo.inOut" });
        }, 2600);
        cleanups.push(() => clearInterval(rollT));

        // HERO on scroll: the two lines of the name drift apart and the sentence lifts away (desktop)
        if (m.desktop) {
          const hTrig = { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: 0.8 };
          gsap.to(".hn > .l1", { xPercent: -9, ease: "none", scrollTrigger: { ...hTrig } });
          gsap.to(".hn > .l2", { xPercent: 9, ease: "none", scrollTrigger: { ...hTrig } });
          gsap.fromTo([".h-row", ".h-note"], { y: 0, autoAlpha: 1 }, { y: -70, autoAlpha: 0, ease: "none", immediateRender: false, scrollTrigger: { ...hTrig, end: "55% top" } });
        }

        // ABOUT NUMBERS: digits roll like an odometer (again on hover); the blue rule draws in
        q("[data-odo]").forEach((b) => {
          const strips = q(".od-s", b);
          const card = b.closest<El>(".num")!;
          const roll = () =>
            strips.forEach((st, i) => {
              const d = Number(getComputedStyle(st).getPropertyValue("--d")) || 10;
              gsap.fromTo(st, { y: "0em" }, { y: -d + "em", duration: 1.4 + i * 0.18, ease: "expo.out", overwrite: true });
            });
          gsap.set(strips, { transform: "none" });
          gsap.set(strips, { y: "0em" });
          ScrollTrigger.create({ trigger: b, start: "top 85%", once: true, onEnter: roll });
          gsap.fromTo(card.querySelector(".rule"), { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: b, start: "top 85%", once: true } });
          add(card, "mouseenter", roll);
        });

        // CUSTOM CURSOR: the dot is quick, the ring lags; over anything clickable the ring fills blue
        if (m.fine) {
          const cRing = q1(".cur-ring")!, cDot = q1(".cur-dot")!, cTxt = q1(".cur-t")!;
          root.classList.add("cur-on");
          const rX = gsap.quickTo(cRing, "x", { duration: 0.45, ease: "power3" }), rY = gsap.quickTo(cRing, "y", { duration: 0.45, ease: "power3" });
          const dX = gsap.quickTo(cDot, "x", { duration: 0.08, ease: "power3" }), dY = gsap.quickTo(cDot, "y", { duration: 0.08, ease: "power3" });
          let first = true;
          add(window, "mousemove", ((e: MouseEvent) => {
            if (first) {
              gsap.set([cRing, cDot], { x: e.clientX, y: e.clientY });
              first = false;
            }
            rX(e.clientX); rY(e.clientY); dX(e.clientX); dY(e.clientY);
            cRing.classList.remove("out");
            const t = e.target as Element;
            const tile = t.closest?.("[data-tile]");
            const hit = !tile && t.closest?.("a, button, .irow");
            let label = "";
            if (hit) {
              const href = hit.closest("a")?.getAttribute("href") || "";
              const a = hit.closest("a");
              if (a?.getAttribute("target") === "_blank") label = "Open";
              else if (href.startsWith("#")) label = "Go";
              else if (href.startsWith("mailto:")) label = "Email";
            }
            cRing.classList.toggle("lk", !!hit);
            cRing.classList.toggle("tx", !!label);
            cRing.classList.toggle("tl", !!tile);
            cRing.classList.toggle("inv", !!t.closest?.(".foot"));
            if (cTxt.textContent !== label) cTxt.textContent = label;
          }) as EventListener, { passive: true });
          add(window, "mousedown", () => cRing.classList.add("dn"));
          add(window, "mouseup", () => cRing.classList.remove("dn"));
          add(document, "mouseout", ((e: MouseEvent) => {
            if (!e.relatedTarget) cRing.classList.add("out");
          }) as EventListener);
          cleanups.push(() => root.classList.remove("cur-on"));
        }

        // section reveals
        q("[data-rv]").forEach((el) =>
          gsap.fromTo(el, { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
        );

        // ABOUT: words brighten as you read; photo chips pop open
        gsap.fromTo("[data-aw]", { opacity: 0.16 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: "[data-about]", start: "top 78%", end: "bottom 52%", scrub: 0.6 } });
        gsap.fromTo("[data-about] .chip", { scale: 0 }, { scale: 1, ease: "back.out(1.6)", duration: 0.8, stagger: 0.15, scrollTrigger: { trigger: "[data-about]", start: "top 60%", once: true } });

        // WORK: each bento's tiles rise in; the club numbers count up
        q(".bento").forEach((b) =>
          gsap.fromTo(b.querySelectorAll("[data-tile]"), { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.07, clearProps: "opacity,visibility", scrollTrigger: { trigger: b, start: "top 82%", once: true } }),
        );
        const countUp = (el: El, duration: number, withTrigger: boolean) => {
          const to = Number(el.getAttribute("data-count"));
          const suf = el.getAttribute("data-suf") || "";
          const o = { v: 0 };
          gsap.to(o, {
            v: to,
            duration,
            ease: "power3.out",
            scrollTrigger: withTrigger ? { trigger: el, start: "top 85%", once: true } : undefined,
            onUpdate: () => void (el.textContent = Math.round(o.v) + suf),
            onComplete: () => void (el.textContent = to + suf),
          });
          cleanups.push(() => void (el.textContent = to + suf));
        };
        q("[data-count]").forEach((el) => countUp(el, 1.6, true));

        // WORK: on desktop each project holds at its end while the next slides up over it;
        // the one underneath sinks back and darkens. Each project's name rises in as it arrives.
        const wcases = q("[data-case]");
        root.classList.toggle("sheets-off", !m.desktop);
        wcases.forEach((cs, i) => {
          gsap.fromTo(cs.querySelectorAll(".nc"), { yPercent: 115 }, { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.035, scrollTrigger: { trigger: cs, start: "top 82%", once: true } });
          cs.style.zIndex = String(i + 1);
          const nx = wcases[i + 1];
          if (!m.desktop || !nx) return;
          ScrollTrigger.create({ trigger: cs, start: "bottom bottom", endTrigger: nx, end: "top top", pin: true, pinSpacing: false });
          const sh = cs.querySelector(".sheet")!;
          gsap
            .timeline({ scrollTrigger: { trigger: nx, start: "top bottom", end: "top top", scrub: true } })
            .to(sh, { scale: 0.9, yPercent: -2, ease: "none" }, 0)
            .to(sh.querySelector(".c-shade"), { opacity: 0.55, ease: "none" }, 0);
        });
        cleanups.push(() => {
          root.classList.remove("sheets-off");
          wcases.forEach((c) => (c.style.zIndex = ""));
        });

        // WORK: bubbles get out of the cursor's way; the club numbers recount on hover
        if (m.fine) {
          q("[data-bub]").forEach((bb) => {
            const bs = q("i", bb);
            const tile = bb.closest(".tile")!;
            const qs = bs.map((b) => [gsap.quickTo(b, "x", { duration: 0.9, ease: "power3" }), gsap.quickTo(b, "y", { duration: 0.9, ease: "power3" })]);
            const home = () =>
              bs.map((b) => {
                const r = b.getBoundingClientRect();
                return { x: r.left + r.width / 2 - (Number(gsap.getProperty(b, "x")) || 0), y: r.top + r.height / 2 - (Number(gsap.getProperty(b, "y")) || 0) };
              });
            add(tile, "mousemove", ((e: MouseEvent) => {
              const h = home();
              bs.forEach((_, i) => {
                const dx = h[i].x - e.clientX, dy = h[i].y - e.clientY;
                const d = Math.max(24, Math.hypot(dx, dy));
                const f = Math.max(0, 1 - d / 240) * 70;
                qs[i][0]((dx / d) * f);
                qs[i][1]((dy / d) * f);
              });
            }) as EventListener);
            add(tile, "mouseleave", () => qs.forEach((p) => (p[0](0), p[1](0))));
          });
          q("[data-rec]").forEach((rc) =>
            add(rc.closest(".tile")!, "mouseenter", () => q("[data-count]", rc).forEach((el) => countUp(el, 1.1, false))),
          );
        }

        // WORK + STUDIES: tiles and study shots tilt in 3D toward the cursor and scale up a touch;
        // the content inside a bento tile drifts the other way, so it reads as a layer floating above the panel
        if (m.fine) {
          const tilt = (el: El, o: { deg: number; scale: number; drift: number }) => {
            gsap.set(el, { transformPerspective: 1000, transformOrigin: "50% 50%" });
            const to = (p: string, d = 0.6) => gsap.quickTo(el, p, { duration: d, ease: "power3" });
            const rx = to("rotationX"), ry = to("rotationY"), sc = to("scale", 0.5);
            const layers = o.drift ? Array.from(el.querySelectorAll<El>(":scope > .tc, :scope > .cap, :scope > div, :scope > p")) : [];
            const lx = layers.map((l) => gsap.quickTo(l, "x", { duration: 0.8, ease: "power3" }));
            const ly = layers.map((l) => gsap.quickTo(l, "y", { duration: 0.8, ease: "power3" }));
            add(el, "mousemove", ((e: MouseEvent) => {
              const r = el.getBoundingClientRect();
              const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
              ry(px * o.deg);
              rx(-py * o.deg);
              sc(o.scale);
              lx.forEach((f) => f(-px * o.drift));
              ly.forEach((f) => f(-py * o.drift));
            }) as EventListener);
            add(el, "mouseleave", () => {
              rx(0);
              ry(0);
              sc(1);
              lx.forEach((f) => f(0));
              ly.forEach((f) => f(0));
            });
            cleanups.push(() => gsap.set([el, ...layers], { clearProps: "transform" }));
          };
          q("[data-tile]").forEach((t) => tilt(t, { deg: 9, scale: 1.03, drift: 10 }));
          q("[data-tilt]").forEach((t) => tilt(t, { deg: 12, scale: 1.04, drift: 0 }));
        }

        // INDEX: rows slide in; a preview of the site follows the cursor
        gsap.fromTo("[data-irow]", { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.06, scrollTrigger: { trigger: "[data-ix]", start: "top 82%", once: true } });
        if (m.fine) {
          const ix = q1("[data-ix]")!, pv = q1("[data-ipv]")!, pimg = q1("[data-ipv-img]")!;
          gsap.set(pv, { xPercent: -50, yPercent: -50, scale: 0.85 });
          const xTo = gsap.quickTo(pv, "x", { duration: 0.55, ease: "power3" }), yTo = gsap.quickTo(pv, "y", { duration: 0.55, ease: "power3" });
          const rot = gsap.quickTo(pv, "rotation", { duration: 0.6, ease: "power3" });
          let lastX = 0;
          add(ix, "mousemove", ((e: MouseEvent) => {
            xTo(e.clientX + 40);
            yTo(e.clientY);
            rot(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.4));
            lastX = e.clientX;
          }) as EventListener);
          add(ix, "mouseover", ((e: MouseEvent) => {
            const r = (e.target as Element).closest("[data-irow]");
            if (!r) return;
            const s = r.getAttribute("data-img")!;
            if (pimg.getAttribute("src") !== s) pimg.setAttribute("src", s);
            gsap.to(pv, { autoAlpha: 1, scale: 1, duration: 0.35, ease: "power3.out", overwrite: "auto" });
          }) as EventListener);
          add(ix, "mouseleave", () => gsap.to(pv, { autoAlpha: 0, scale: 0.85, duration: 0.3, ease: "power3.out", overwrite: "auto" }));
        }

        // STACK rows
        q("[data-skrow]").forEach((r) =>
          gsap.fromTo(r.querySelectorAll(".sk"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.05, clearProps: "opacity,visibility", scrollTrigger: { trigger: r, start: "top 86%", once: true } }),
        );

        // FOOTER: the name rises when the footer arrives
        gsap.fromTo("[data-fch]", { yPercent: 105 }, { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.05, scrollTrigger: { trigger: "[data-foot]", start: "top 80%", once: true } });

        ScrollTrigger.sort();
        ScrollTrigger.refresh();
        return () => cleanups.forEach((f) => f());
      },
    );

    return () => {
      clearTimeout(rT);
      scT?.kill();
      mm.revert();
      offs.forEach((f) => f());
    };
  }, []);

  return null;
}

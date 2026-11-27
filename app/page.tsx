import Image from "next/image";
import Cases from "@/app/components/dial/Cases";
import { CopyEmail, NjTime } from "@/app/components/dial/Bits";
import Motion from "@/app/components/dial/Motion";
import { EMAIL, GITHUB, about, builds, lede, numbers, services, stack, studies } from "@/app/content";

const first = "Justin".split("");
const last = "Kim".split("");
const DIGITS = Array.from({ length: 20 }, (_, i) => i % 10);
const pad = (i: number) => String(i).padStart(2, "0");

function Odometer({ value }: { value: string }) {
  return (
    <>
      <b data-odo="" aria-hidden="true">
        {value.split("").map((d, i) => (
          <span className="od" key={i}>
            <span className="od-s" style={{ "--d": 10 + Number(d) }}>
              {DIGITS.map((n, j) => (
                <span key={j}>{n}</span>
              ))}
            </span>
          </span>
        ))}
      </b>
      <span className="sr">{value}</span>
    </>
  );
}

export default function Home() {
  return (
    <div className="dl" data-phase="night" style={{ position: "relative", overflowX: "clip" }}>
      {/* HERO */}
      <section id="top" className="hero" data-hero="">
        <header className="top wrap">
          <a href="#top" className="t-name" data-in="">Justin Kim</a>
          <nav className="t-nav" aria-label="Primary" data-in="">
            <a href="#services">Services<kbd aria-hidden="true">S</kbd></a>
            <a href="#work">Work<kbd aria-hidden="true">W</kbd></a>
            <a href="#index">Index<kbd aria-hidden="true">I</kbd></a>
            <a href="#contact">Contact<kbd aria-hidden="true">C</kbd></a>
          </nav>
          <div className="t-right" data-in="">
            <span className="ed" style={{ cursor: "default" }}>NJ <b><NjTime /></b></span>
            <a className="t-cta" href={`mailto:${EMAIL}`}><span className="dot pulse" aria-hidden="true" />Available for work</a>
          </div>
        </header>

        <p className="hn" aria-hidden="true">
          <span className="l1">{first.map((c, i) => <span className="ch" data-ch="" key={i}>{c}</span>)}</span>
        </p>
        <div className="hn-2">
          <div className="h-note">
            <p className="lab">Full-stack developer · since 2019</p>
            <p className="h-note-t">A high school student in New Jersey, building real sites for clubs, nonprofits and local businesses.</p>
            <p className="h-latest">
              <span className="lab">Latest</span>
              <span className="h-roll" data-roll="">
                <a href="#case-1">KPSAUSA</a><a href="#case-2">ChessMate</a><a href="#case-3">Bin Clean</a><a href="#case-4">LHS Chess Club</a>
              </span>
            </p>
          </div>
          <p className="hn" aria-hidden="true">
            <span className="l2">
              {last.map((c, i) => <span className="ch" data-ch="" key={i}>{c}</span>)}
              <span className="ch wdot" data-ch="">.</span>
            </span>
          </p>
        </div>

        <div className="h-row wrap g12">
          <i className="h-line" data-hline="" aria-hidden="true" />
          <div className="h-intro">
            <h1 className="h-lede">
              <span className="sr">Justin Kim, full-stack web developer in New Jersey. {lede}</span>
              <span aria-hidden="true">
                {lede.split(" ").map((w, i) => <span className="w" key={i}><b data-lw="">{w}</b></span>)}
              </span>
            </h1>
          </div>
          <div className="h-side">
            <div className="h-acts">
              <a className="btn" href="#work">See the work <span aria-hidden="true">↓</span></a>
              <a className="btn btn-o" href={`mailto:${EMAIL}`}>Email me</a>
            </div>
          </div>
        </div>
      </section>

      <main>
        {/* ABOUT */}
        <section id="about" className="sec s-bg2" aria-label="About">
          <div className="wrap g12">
            <p className="ab-text" data-about="">
              {about.map((k, i) =>
                "img" in k ? (
                  <span key={i} data-aw="" className="chip" role="img" aria-label={k.alt} style={{ backgroundImage: `url(${k.img})` }} />
                ) : (
                  <span key={i} data-aw="" className="w2">{k.t}</span>
                ),
              )}
            </p>
            <p className="ab-more" data-rv="">
              Recently: <a href="https://www.kpsausa.org/en" target="_blank" rel="noopener">KPSAUSA</a>,{" "}
              <a href="https://chessmate.pro" target="_blank" rel="noopener">ChessMate</a>,{" "}
              <a href="https://bincleaningfp.com" target="_blank" rel="noopener">Bin Clean</a> and the{" "}
              <a href="https://lhs-chess-website.vercel.app/" target="_blank" rel="noopener">LHS Chess Club</a> site.
            </p>
            <div className="nums">
              {numbers.map((n) => (
                <div className="num" data-rv="" key={n.label}>
                  <Odometer value={n.value} />
                  <i className="rule" aria-hidden="true" />
                  <span className="lab">{n.label}</span>
                  <p>{n.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="sec s-bg" aria-labelledby="sv-h">
          <div className="wrap g12 svc">
            <div className="svc-side">
              <div className="svc-stick">
                <h2 className="h2" id="sv-h">What I do</h2>
                <span className="grow" />
                <p className="note">Need a website? Let’s build it.</p>
                <a className="go" href="#contact">Get started <span aria-hidden="true">→</span></a>
              </div>
            </div>
            <div className="svc-list">
              {services.map((s) => (
                <article className="svc-i" data-rv="" key={s.l}>
                  <span className="svc-l" aria-hidden="true">{s.l}</span>
                  <div>
                    <h3>{s.h}</h3>
                    <ul className="pills">{s.pills.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="work s-inv" aria-labelledby="wk-h">
          <div className="wrap">
            <div className="w-head g12">
              <div>
                <h2 className="h2" id="wk-h" data-rv="">How each one got built.</h2>
              </div>
              <p data-rv="">
                Four builds for real people, told the way they happened: what each site needed, what I made, and the details I care about. Each one is laid out as a set of tiles: the parts I built, redrawn in that project’s own colours.
              </p>
            </div>
          </div>
          {/* the project sheets run edge to edge; their content stays on the page grid */}
          <Cases />
          <div className="wrap">
            <div className="studies" id="studies">
              <div className="st-top">
                <h3>Built to learn.</h3>
                <p>Not client work. Each one is a site I rebuilt or invented to learn a technique, then shipped so I could see it live.</p>
              </div>
              <div className="st-grid">
                {studies.map((d) => (
                  <a className="sd" key={d.name} href={d.url} target="_blank" rel="noopener" aria-label={`${d.name}, ${d.learn} (opens ${d.domain})`}>
                    <span className="sd-shot" data-tilt="">
                      <Image src={d.img} alt={d.alt} fill sizes="(max-width: 900px) 50vw, 25vw" />
                      <span className="sd-cov" aria-hidden="true">
                        <span><span className="sd-dom">{d.domain}</span></span>
                        <span><span className="sd-go">Visit site <i>↗</i></span></span>
                      </span>
                    </span>
                    <span className="sd-nm">{d.name} <i aria-hidden="true">↗</i></span>
                    <span className="sd-ln">{d.learn}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* INDEX */}
        <section id="index" className="sec s-bg" aria-labelledby="ix-h">
          <div className="wrap">
            <div className="ix-head g12">
              <div>
                <h2 className="h2" id="ix-h" data-rv="">Everything, in one list.</h2>
              </div>
              <p data-rv="">Every row opens the live site. Client work first, then the studies I built to learn motion.</p>
            </div>
            <ul className="ix" data-ix="">
              {builds.map((r, i) => (
                <li key={r.name}>
                  <a className="irow" data-irow="" data-img={r.img} href={r.url} target="_blank" rel="noopener">
                    <span className="i-n">{pad(i + 1)}</span>
                    <span className="i-name">{r.name}</span>
                    <span className="i-kind">{r.kind}</span>
                    <span className="i-stack">{r.stack}</span>
                    <span className="i-st">{r.status}</span>
                    <span className="i-go" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="ipv" data-ipv="" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element -- src is swapped on hover */}
            <img data-ipv-img="" src={builds[0].img} alt="" />
          </div>
        </section>

        {/* STACK */}
        <section id="stack" className="sec s-bg2" aria-labelledby="sk-h">
          <div className="wrap">
            <h2 className="h2" id="sk-h" data-rv="">What I build with, and where it’s used.</h2>
            <div className="sk-rows">
              {stack.map((g) => (
                <div className="sk-row g12" data-skrow="" key={g.title}>
                  <p className="lab">{g.title}</p>
                  <ul className="sk-list">
                    {g.tools.map(([n, u]) => (
                      <li className="sk" key={n}><span className="sk-n">{n}</span><span className="sk-u">{u}</span></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="sec s-inv ct" aria-labelledby="ct-h">
          <div className="wrap">
            <div className="ct-top">
              <p className="lab" data-rv="">It’s <NjTime /> in New Jersey</p>
            </div>
            <div className="ct-grid g12">
              <div className="ct-l">
                <h2 className="ct-h" id="ct-h">
                  <span className="ct-ln"><span data-ctl="">Have a site</span></span>
                  <span className="ct-ln"><span data-ctl="">in mind?</span></span>
                </h2>
                <div className="ct-meta" data-rv="">
                  <div className="ct-mailrow">
                    <a className="ct-addr" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                    <CopyEmail />
                    <a className="ct-gh" href={GITHUB} target="_blank" rel="noopener">GitHub ↗</a>
                  </div>
                  <p className="ct-open"><span className="dot pulse" aria-hidden="true" />Taking freelance work · Looking for an internship, summer 2027</p>
                </div>
              </div>
              <div className="ct-r" data-rv="">
                <a className="ct-go" href={`mailto:${EMAIL}?subject=New%20project`}>Start a project<span aria-hidden="true">→</span></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="foot" data-foot="">
        <div className="wrap g12">
          <div><p className="lab">Justin Kim</p><ul><li>Full-stack sites for real people</li><li>New Jersey · <NjTime /></li></ul></div>
          <div><p className="lab">Pages</p><ul><li><a href="#about">About</a></li><li><a href="#work">Work</a></li><li><a href="#index">Index</a></li><li><a href="#contact">Contact</a></li></ul></div>
          <div><p className="lab">Elsewhere</p><ul><li><a href={`mailto:${EMAIL}`}>Email</a></li><li><a href={GITHUB} target="_blank" rel="noopener">GitHub ↗</a></li></ul></div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 14 }}>
            <p className="lab">Made in New Jersey · 2026</p>
            <a className="btn" href="#top">Back to top ↑</a>
          </div>
        </div>
        <p className="wm" data-wm="" aria-hidden="true">
          <span>{first.map((c, i) => <span className="ch" data-fch="" key={i}>{c}</span>)}</span>
          <span className="sp" />
          <span>{last.map((c, i) => <span className="ch" data-fch="" key={i}>{c}</span>)}</span>
        </p>
      </footer>

      <i className="cur-ring" aria-hidden="true"><b /><span className="cur-t" /></i>
      <i className="cur-dot" aria-hidden="true" />
      <Motion />
    </div>
  );
}

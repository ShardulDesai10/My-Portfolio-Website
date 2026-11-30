const { useState } = React;
const html = htm.bind(React.createElement);
const FM = window.Motion || window.FramerMotion || null;
const M = FM && FM.motion ? FM.motion : null;
const AP = FM && FM.AnimatePresence ? FM.AnimatePresence : null;

const {
  nav,
  glance,
  facts,
  skills,
  projects,
  journey,
  exploring
} = window.PORTFOLIO_DATA;

const Reveal = ({ children, delay = 0, as = "div", className, style }) => {
  if (!M) return React.createElement(as, { className, style }, children);
  const C = M[as];
  return html`<${C}
    className=${className}
    style=${style}
    initial=${{ opacity: 0, y: 14 }}
    whileInView=${{ opacity: 1, y: 0 }}
    viewport=${{ once: true, margin: "-40px" }}
    transition=${{ duration: 0.4, delay, ease: "easeOut" }}
  >${children}<//>`;
};

const Hover = ({ children, className }) =>
  M
    ? html`<${M.div}
        className=${className}
        style=${{ height: "100%" }}
        whileHover=${{ y: -3 }}
        transition=${{ duration: 0.18 }}
      >${children}<//>`
    : html`<div className=${className} style=${{ height: "100%" }}>${children}</div>`;

const Btn = ({ href, p, children }) => {
  const cls = "btn" + (p ? " p" : "");
  return M
    ? html`<${M.a}
        href=${href}
        className=${cls}
        whileHover=${{ scale: 1.03 }}
        whileTap=${{ scale: 0.97 }}
        transition=${{ duration: 0.12 }}
      >${children}<//>`
    : html`<a href=${href} className=${cls}>${children}</a>`;
};

const Head = ({ t, d }) =>
  html`<${Reveal}><h2>${t}</h2><p className="lead">${d}</p><//>`;

function App() {
  const [open, setOpen] = useState(false);

  const menu =
    open &&
    html`<div className="mmenu">
      ${nav.map(
        ([l, id]) =>
          html`<a key=${id} href=${"#" + id} onClick=${() => setOpen(false)}>${l}</a>`
      )}
    </div>`;

  const anim =
    AP && M
      ? html`<${AP}>
          ${open &&
          html`<${M.div}
            key="m"
            className="mmenu"
            initial=${{ height: 0, opacity: 0 }}
            animate=${{ height: "auto", opacity: 1 }}
            exit=${{ height: 0, opacity: 0 }}
            transition=${{ duration: 0.2 }}
          >
            ${nav.map(
              ([l, id]) =>
                html`<a key=${id} href=${"#" + id} onClick=${() => setOpen(false)}>${l}</a>`
            )}
          <//>`}
        <//>`
      : menu;

  return html`<div>
    <nav>
      <div className="wrap nav">
        <a href="#top" className="logo">Shardul Desai</a>
        <div className="links">
          ${nav.map(([l, id]) => html`<a key=${id} href=${"#" + id}>${l}</a>`)}
        </div>
        <button className="burger" aria-label="Menu" onClick=${() => setOpen(!open)}>
          ${open ? "✕" : "☰"}
        </button>
      </div>
      ${anim}
    </nav>

    <header id="top" className="hero">
      <div className="wrap hgrid">
        <div>
          <${Reveal}><p className="eyebrow">Hello, I’m Shardul Desai.</p><//>
          <${Reveal} delay=${0.06} as="h1">Building thoughtful digital experiences.<//>
          <${Reveal} delay=${0.12} as="p" className="d">
            I’m a Computer Engineering student who enjoys turning ideas into clean, reliable web software. I care about clear interfaces, well-structured code and continuous learning.
          <//>
          <${Reveal} delay=${0.18} className="cta">
            <${Btn} p=${true} href="#projects">View Projects<//>
            <${Btn} href="#contact">Contact Me<//>
          <//>
          <${Reveal} delay=${0.24} className="loc">
            <span className="dot"></span>Pune, India
          <//>
        </div>

        <${Reveal} delay=${0.15}>
          <div className="glance">
            <div className="gh">
              <span>At a glance</span>
              <span className="av"><span className="dot"></span>Open to internships</span>
            </div>
            ${glance.map(
              ([a, b]) =>
                html`<div className="gr" key=${a}><span>${a}</span><b>${b}</b></div>`
            )}
            <div className="gl">
              <a href="https://github.com/" target="_blank" rel="noopener">GitHub</a>
              <a href="https://linkedin.com/" target="_blank" rel="noopener">LinkedIn</a>
              <a href="#contact">Email</a>
            </div>
          </div>
        <//>
      </div>
    </header>

    <section id="about" className="alt">
      <div className="wrap">
        <${Head} t="About Me" d="A little background and what drives my work." />
        <div className="agrid">
          <${Reveal}>
            <p>
              I’m an ambitious Computer Engineering student preparing to enter the software industry. I enjoy the full path from problem to product: understanding requirements, designing the solution and shipping something people can use.
            </p>
            <p>
              Outside coursework, I build side projects, read about software architecture and look for ways to improve how I write and review code.
            </p>
          <//>
          <${Reveal} delay=${0.08} className="facts">
            ${facts.map(
              ([a, b]) =>
                html`<div className="fact" key=${b}><b>${a}</b><span>${b}</span></div>`
            )}
          <//>
        </div>
      </div>
    </section>

    <section id="skills">
      <div className="wrap">
        <${Head} t="Skills & Technologies" d="The tools I use most often." />
        <div className="sk">
          ${skills.map(
            ([t, l], i) => html`<${Reveal} key=${t} delay=${i * 0.06}>
              <div className="skc">
                <h3>${t}</h3>
                <div className="tags">
                  ${l.map((x) => html`<span className="tag" key=${x}>${x}</span>`)}
                </div>
              </div>
            <//>`
          )}
        </div>
      </div>
    </section>

    <section id="projects" className="alt">
      <div className="wrap">
        <${Head} t="Featured Projects" d="Selected work. Replace the placeholder links with your own." />
        <div className="pg">
          ${projects.map(
            ([t, d, tg, repoUrl, demoUrl], i) => html`<${Reveal} key=${t} delay=${(i % 2) * 0.07}>
              <${Hover}>
                <article className="card">
                  <div className="thumb">${t}</div>
                  <div className="cb">
                    <h3>${t}</h3>
                    <p>${d}</p>
                    <div className="tags">
                      ${tg.map((x) => html`<span className="tag" key=${x}>${x}</span>`)}
                    </div>
                    <div className="cl">
                      <a href=${repoUrl} target="_blank" rel="noopener">GitHub ↗</a>
                      <a href=${demoUrl}>Live Demo ↗</a>
                    </div>
                  </div>
                </article>
              <//>
            <//>`
          )}
        </div>
      </div>
    </section>

    <section id="journey">
      <div className="wrap">
        <${Head} t="Learning Journey" d="Milestones so far." />
        <div className="tl">
          ${journey.map(
            ([y, t, d], i) => html`<${Reveal} key=${t} delay=${i * 0.06}>
              <div className="ti">
                <small>${y}</small>
                <h3>${t}</h3>
                <p>${d}</p>
              </div>
            <//>`
          )}
        </div>
      </div>
    </section>

    <section className="alt">
      <div className="wrap">
        <${Head} t="Currently Exploring" d="What I’m learning next." />
        <div className="ex">
          ${exploring.map(
            ([t, d], i) => html`<${Reveal} key=${t} delay=${i * 0.06}>
              <div className="skc">
                <h3 style=${{ color: "var(--tx)", fontSize: 16 }}>${t}</h3>
                <p style=${{ color: "var(--tx2)", fontSize: 14 }}>${d}</p>
              </div>
            <//>`
          )}
        </div>
      </div>
    </section>

    <section id="contact">
      <div className="wrap">
        <${Reveal}>
          <div className="ct">
            <div>
              <h2>Let’s work together</h2>
              <p className="lead" style=${{ margin: 0 }}>
                Open to internships and entry-level software roles. Say hello anytime.
              </p>
            </div>
            <div className="cta" style=${{ margin: 0 }}>
              <${Btn} p=${true} href="mailto:hello@example.com">Email Me<//>
              <${Btn} href="https://github.com/">GitHub<//>
              <${Btn} href="https://linkedin.com/">LinkedIn<//>
            </div>
          </div>
        <//>
      </div>
    </section>

    <footer>
      <div className="wrap">
        <span>© 2026 Shardul Desai</span>
        <span>Pune, India</span>
      </div>
    </footer>
  </div>`;
}

ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));

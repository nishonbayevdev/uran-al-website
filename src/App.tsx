import { useState } from 'react'

type IconName = 'bolt' | 'shield' | 'cpu' | 'brain' | 'puzzle' | 'rocket'

function Mark({ small = false }: { small?: boolean }) {
  return <span className={`uran-mark ${small ? 'small' : ''}`}><span>›_</span></span>
}

function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, string> = {
    bolt: 'M13 2 4 14h6l-1 8 11-13h-7l1-7Z',
    shield: 'M12 2 20 5v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5l8-3Z M8 12l2.5 2.5L16 9',
    cpu: 'M8 8h8v8H8z M9 1v4m6-4v4M9 19v4m6-4v4M1 9h4m-4 6h4m14-6h4m-4 6h4',
    brain: 'M9 4a3 3 0 0 0-5 2 4 4 0 0 0 0 7 4 4 0 0 0 4 6 3 3 0 0 0 5 2V4a3 3 0 0 0-4-0Z M15 4a3 3 0 0 1 5 2 4 4 0 0 1 0 7 4 4 0 0 1-4 6 3 3 0 0 1-5 2V4a3 3 0 0 1 4 0Z',
    puzzle: 'M9 3a2 2 0 1 1 4 0v2h5v5h2a2 2 0 1 1 0 4h-2v5h-5v-2a2 2 0 1 0-4 0v2H4v-5h2a2 2 0 1 0 0-4H4V5h5V3Z',
    rocket: 'M5 15c-2 1-3 4-3 6 2 0 5-1 6-3m-3-3 5 5M14 4c3-3 7-2 7-2s1 4-2 7l-7 7-5-5 7-7Z M15 8h.01',
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>
}

const features: { icon: IconName; title: string; subtitle: string }[] = [
  { icon: 'bolt', title: 'Blazing Fast', subtitle: 'Performance' },
  { icon: 'shield', title: 'Type Safe', subtitle: '& Reliable' },
  { icon: 'cpu', title: 'Native Support', subtitle: 'for All OS' },
  { icon: 'brain', title: 'AI-Ready', subtitle: 'Integration' },
  { icon: 'puzzle', title: 'Modular & Extensible', subtitle: 'Ecosystem' },
  { icon: 'rocket', title: 'Developer', subtitle: 'First' },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(true)
  return <header className="header wrap">
    <a className="brand" href="#home"><Mark /><span><b>URAN</b><small>Programming Language</small></span></a>
    <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">☰</button>
    <nav className={menuOpen ? 'nav open' : 'nav'}>
      <a className="nav-active" href="#home">⌂ <span>Home</span></a>
      <a href="#documentation">Documentation</a><a href="#playground">Playground</a>
      <a href="#learn">Learn⌄</a><a href="#download">Download</a><a href="#community">Community⌄</a>
    </nav>
    <div className="header-actions"><button className="search" aria-label="Search">⌕ <span>Search...</span><kbd>Ctrl + K</kbd></button><button className="theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? '☀️' : '🌙'}</button><button className="globe" aria-label="Language">◎</button></div>
  </header>
}

function Hero() {
  return <section className="hero wrap" id="home">
    <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
    <div className="planet planet-one"/><div className="planet planet-two"/>
    <div className="hero-ship">✦</div>
    <div className="hero-copy">
      <div className="version"><span>◆</span> URAN 0.1.0 <i>Stable Release ✓</i></div>
      <div className="eyebrow">THE NEXT-GENERATION LANGUAGE</div>
      <h1>URAN</h1>
      <h2><span>Big Dreams.</span> <em>Big Projects.</em><br/><strong>With <b>URAN!</b></strong></h2>
      <p>A modern, powerful and easy-to-learn programming<br className="desktop"/> language for servers, native apps and AI.</p>
      <div className="hero-buttons"><a className="btn btn-primary" href="#download">⇩ &nbsp; Download URAN 0.1.0 <span>⇩</span></a><a className="btn btn-ghost" href="#documentation">Explore Docs &nbsp; →</a></div>
    </div>
    <div className="hero-emblem"><div className="emblem-ring ring-a"/><div className="emblem-ring ring-b"/><Mark/><small>Code.<br/>Create.<br/>Innovate.</small></div>
    <div className="hero-bottom-glow"/>
  </section>
}

function FeatureStrip() {
  return <section className="feature-strip wrap">{features.map((f) => <div className="feature" key={f.title}><span className={`feature-icon ${f.icon}`}><Icon name={f.icon}/></span><b>{f.title}</b><small>{f.subtitle}</small></div>)}</section>
}

function CodeWindow() {
  const [ran, setRan] = useState(false)
  return <div className="code-window" id="playground">
    <div className="window-top"><div className="window-dots"><i/><i/><i/></div><div className="tab">main.urn <span>×</span></div><span className="plus">＋</span><button className="run-button" onClick={() => setRan(true)}>▶ &nbsp;Run ( ▷ )</button></div>
    <div className="code-area"><div className="line"><span>1</span><code><b className="pink">function</b> <b className="cyan">main</b>() {'{'}</code></div>
      <div className="line"><span>2</span><code>&nbsp;&nbsp;&nbsp;&nbsp;<b className="cyan">println</b>(<b className="yellow">"Hello, Uran!"</b>);</code></div>
      <div className="line"><span>3</span><code>&nbsp;</code></div>
      <div className="line"><span>4</span><code>&nbsp;&nbsp;&nbsp;&nbsp;<b className="pink">const</b> message: <b className="cyan">String</b> = <b className="yellow">"Big Dreams,</b></code></div>
      <div className="line"><span>5</span><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<b className="yellow">Big Projects — URAN!"</b>;</code></div>
      <div className="line"><span>6</span><code>&nbsp;&nbsp;&nbsp;&nbsp;<b className="cyan">println</b>(message);</code></div>
      <div className="line"><span>7</span><code>{'}'}</code></div>
    </div>
    <div className="terminal-status"><span>✓</span>{ran ? 'Demo run complete — Hello, Uran!' : 'No errors. Ready to run!'}</div>
  </div>
}

function IntroSection() {
  return <section className="intro wrap" id="learn"><CodeWindow/><div className="intro-copy"><div className="mini-badge">✦ &nbsp;Simple. Powerful. Universal.</div><h2>A Next-Generation<br/>Programming Language</h2><p>Uran is designed for performance, simplicity and endless possibilities — from servers to native apps, and next-gen AI systems.</p><ul><li>Fast & Lightweight</li><li>Cross-Platform</li><li>Native Performance</li><li>AI-Ready</li></ul><a className="btn btn-primary small-btn" href="#documentation">Learn More &nbsp; →</a></div><div className="cube-art"><div className="cube"><Mark/></div><div className="cube-base"/></div></section>
}

function DownloadSection() {
  const platforms = [{name:'Windows', detail:'.exe installer', symbol:'⊞', cls:'windows'}, {name:'macOS', detail:'.dmg package', symbol:'●', cls:'mac'}, {name:'Linux', detail:'.AppImage', symbol:'🐧', cls:'linux'}]
  return <section className="download-section wrap" id="download"><div className="section-heading"><div className="download-title">⇩ <span>Download <b>URAN 0.1.0</b></span></div><p>Choose your platform and start coding today!</p></div><div className="platforms">{platforms.map(p=><a className="platform-card" href="#download" key={p.name}><span className={`platform-icon ${p.cls}`}>{p.symbol}</span><span><b>{p.name}</b><small>{p.detail}</small></span><i>➜</i></a>)}</div></section>
}

function UseCases() {
  const cards = [
    {icon:'▤', title:'Server Development', text:'Build scalable and secure server applications with Uran.', link:'Explore Server'},
    {icon:'▣', title:'Native Applications', text:'Create high-performance native apps for any OS.', link:'Explore Native'},
    {icon:'◎', title:'Artificial Intelligence', text:'Build the next generation of AI solutions.', link:'Explore AI'},
  ]
  return <section className="use-cases wrap" id="documentation">{cards.map((c,i)=><article className={`use-card card-${i}`} key={c.title}><div className="use-art">{c.icon}</div><div><h3>{c.title}</h3><p>{c.text}</p><a href="#learn">{c.link} &nbsp; →</a></div></article>)}</section>
}

function Community() {
  return <section className="community-row wrap" id="community"><div className="community-card"><span className="community-icon">♟</span><div><h3>Join Our Community</h3><p>Be part of something bigger.</p></div><a href="mailto:community@uran.dev">Join Now &nbsp; →</a></div><div className="stats-card"><div><b>500K+</b><small>Developers</small></div><div><b>1M+</b><small>Lines of Code</small></div><div><b>100+</b><small>Countries</small></div></div><div className="future-card"><span>🏆</span><div><h3>The Future is <b>URAN!</b></h3><p>Dream it. Code it. Build it. <i>♥</i></p></div></div></section>
}

function Footer() {
  return <footer className="footer"><div className="footer-main wrap"><div className="footer-brand"><a className="brand" href="#home"><Mark/><span><b>URAN</b><small>Programming Language</small></span></a><p>Code. Create. Innovate. with <b>URAN.</b> 💜</p></div><nav><a href="#home">Home</a><a href="#documentation">Documentation</a><a href="#playground">Playground</a><a href="#learn">Learn</a><a href="#download">Download</a><a href="#community">Community</a></nav><div className="socials"><b>Follow us on:</b><div><a href="#community">◉</a><a href="#community">◎</a><a href="#community">➤</a><a href="#community">f</a><a href="#community">in</a><a href="#community">𝕏</a></div></div></div><div className="footer-bottom wrap"><span>© 2026 Uran Programming Language. All rights reserved.</span><span>Made with 💜 for developers.</span></div></footer>
}

export default function App() {
  return <main className="site-shell"><div className="stars"/><Header/><Hero/><FeatureStrip/><IntroSection/><DownloadSection/><UseCases/><Community/><Footer/></main>
}

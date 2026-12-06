import ReplayWorkspace from '@/components/ReplayWorkspace';
const modules = [
  { n: '01', title: 'Candlestick foundations', desc: 'Understand candle bodies, wicks, momentum and rejection.', tag: 'BEGINNER' },
  { n: '02', title: 'Market structure', desc: 'Read swing highs, swing lows, trends and ranges.', tag: 'BEGINNER' },
  { n: '03', title: 'Support & resistance', desc: 'Mark meaningful levels and understand reactions.', tag: 'FOUNDATION' },
  { n: '04', title: 'Price action patterns', desc: 'Study engulfing candles, pin bars and inside bars.', tag: 'INTERMEDIATE' },
  { n: '05', title: 'Break of structure', desc: 'Explore BOS, CHoCH and potential shifts in order flow.', tag: 'ADVANCED' },
  { n: '06', title: 'Liquidity concepts', desc: 'Study equal highs/lows, stop runs and liquidity sweeps.', tag: 'ADVANCED' },
];
export default function Home() {
  return <main className="shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">P</span><span>PRICE ACTION<br/><b>LAB</b></span></div>
      <div className="side-label">WORKSPACE</div>
      <a className="nav active" href="#dashboard">▦ <span>Dashboard</span></a>
      <a className="nav" href="#replay">◷ <span>Chart replay</span></a>
      <a className="nav" href="#academy">▤ <span>Academy</span></a>
      <a className="nav" href="#practice">◎ <span>Practice challenges</span></a>
      <div className="side-label second">YOUR PROGRESS</div>
      <a className="nav" href="#strategy">⌁ <span>Strategy lab</span></a>
      <a className="nav" href="#journal">▧ <span>Trading journal</span></a>
      <div className="sidebar-bottom"><div className="avatar">PA</div><div><b>My learning desk</b><small>Personal workspace</small></div></div>
    </aside>
    <section className="main-area" id="dashboard">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> Dashboard</div><div className="top-right"><span className="market-status"><i/> MARKET DATA LAB</span><div className="avatar small">PA</div></div></header>
      <div className="content">
        <section className="welcome"><div><div className="eyebrow">YOUR TRADING CLASSROOM</div><h1>Read the market.<br/><em>One candle at a time.</em></h1><p>Build real price-action skill through structured lessons and historical market replay.</p></div><div className="welcome-art"><div className="art-line">↗</div><div className="art-bars"><i/><i/><i/><i/><i/><i/><i/><i/></div><span>LEARN · REPLAY · IMPROVE</span></div></section>
        <div className="section-head"><div><div className="eyebrow">PICK UP WHERE YOU LEFT OFF</div><h2>Your learning workspace</h2></div><span className="live-pill">● TRAINING MODE</span></div>
        <div className="stat-grid"><div className="stat-card"><span>LESSONS COMPLETED</span><strong>0 <small>/ 18</small></strong><div className="stat-foot">Your progress starts here</div></div><div className="stat-card"><span>REPLAY SESSIONS</span><strong>0</strong><div className="stat-foot">Historical chart practice</div></div><div className="stat-card"><span>STRATEGIES TESTED</span><strong>0</strong><div className="stat-foot">Build evidence, not guesses</div></div></div>
        <div className="section-head replay-heading" id="replay"><div><div className="eyebrow">HISTORICAL MARKET SIMULATOR</div><h2>Chart replay</h2><p className="muted">Reveal historical candles gradually. The future stays hidden until you advance.</p></div><span className="data-badge">HISTORICAL DATA</span></div>
        <ReplayWorkspace />
        <div className="section-head academy-heading" id="academy"><div><div className="eyebrow">STRUCTURED LEARNING PATH</div><h2>Price action academy</h2><p className="muted">Learn the concepts, see illustrated examples, then test your understanding on charts.</p></div><a className="text-link" href="#academy">VIEW LEARNING PATH ↗</a></div>
        <div className="lesson-grid">{modules.map(m=><article className="lesson-card" key={m.n}><div className="lesson-top"><span>{m.n}</span><small>{m.tag}</small></div><h3>{m.title}</h3><p>{m.desc}</p><a href="#practice">Explore lesson <b>↗</b></a></article>)}</div>
        <div className="bottom-note" id="practice"><span>✳</span><div><b>Train your eye, not your impulse.</b><p>Every replay is a practice environment. No live orders, no real-money execution and no guaranteed trading outcomes.</p></div></div>
        <footer>PRICE ACTION LAB <span>Educational tool · Market data supplied by your selected provider</span></footer>
      </div>
    </section>
  </main>;
}

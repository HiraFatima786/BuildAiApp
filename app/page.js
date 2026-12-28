import { ActionSection, LibrarySection, GuidesSection } from "./sections";

function Phone({ src, alt, className = "" }) {
  return (
    <div className={`phone ${className}`} aria-hidden={alt ? undefined : true}>
      <span className="phone-btn btn-a" />
      <span className="phone-btn btn-b" />
      <span className="phone-btn btn-c" />
      <div className="phone-screen">
        <span className="island" />
        <img src={src} alt={alt} loading="lazy" />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="nav">
        <span className="logo"><i className="logo-dot">✦</i> Build AI Apps</span>
        <nav aria-label="Page">
          <a href="#apps">Apps</a><a href="#library">Library</a><a href="#guides">Guides</a>
        </nav>
        <a className="nav-cta" href="#apps">Get Guide</a>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="glow glow-lime" /><div className="glow glow-purple" /><div className="glow glow-cyan" />
        <p className="pill">✦ FREE with AI</p>
        <h1>Build Your Own{" "}<br />AI Apps in{" "}<br /><em>3 Simple Steps</em></h1>
        <p className="subtext subtext-desktop">
          I built these AI apps <strong className="lime">without any coding</strong> or downloading
          external apps. All apps in a <strong className="lime">single place</strong>.
        </p>
        <p className="subtext subtext-mobile">
          I built these AI apps with <strong className="lime">no coding</strong> and no external
          apps. All in <strong className="lime">one place</strong>.
        </p>
        <a className="cta hero-cta" href="#apps">Get the Full Guide <span aria-hidden="true">→</span></a>
        <ul className="hero-ticks" aria-label="What you get">
          <li>AI Apps</li>
          <li>Complete Video Guide</li>
          <li>Complete PDF Guides</li>
          <li>Ready-Made Prompts</li>
          <li>Create Your Own Apps From Scratch</li>
        </ul>
        <div className="phones" role="img" aria-label="AI Study Planner, AI Finance Tracker and AI Habit Tracker phones">
          <Phone src="/screens/study.png" alt="" className="phone-left" />
          <Phone src="/screens/finance.png" alt="" className="phone-center" />
          <Phone src="/screens/habit.png" alt="" className="phone-right" />
        </div>
      </section>

      <ActionSection />
      <LibrarySection />
      <GuidesSection />

      <footer>
        <span className="logo">AI Apps<span>.</span></span>
        <p>Build your own AI apps in 3 simple steps. No coding. All apps in a single place.</p>
        <p className="fine">You need an AI account to build the apps. The apps you build are yours.</p>
      </footer>

    </main>
  );
}

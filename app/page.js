import { ActionSection, LibrarySection, GuidesSection, PricingSection, WhatYouCanBuildSection, TestimonialsSection, FaqSection } from "./sections";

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
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="glow glow-lime" /><div className="glow glow-purple" /><div className="glow glow-cyan" />
        <p className="pill">✦ Beginner friendly, no coding</p>
        <h1>Build Your Own{" "}<br />Free AI Apps in{" "}<br /><em>3 Simple Steps</em></h1>
        <p className="hero-upgrade-pill" aria-label="Not simple apps, AI integrated apps">
          <s>Simple Apps</s><span aria-hidden="true">→</span><strong>AI Integrated Apps</strong>
        </p>
        <ul className="hero-ticks" aria-label="What you get">
          <li>PDF Guides</li>
          <li>Video Tutorials</li>
          <li>Learn Skill to Create Your Own</li>
          <li>All Apps at One Place</li>
          <li>Professional AI Apps in Minutes</li>
        </ul>
        <div className="phones" role="img" aria-label="AI Study Planner, AI Finance Tracker and AI Habit Tracker phones">
          <Phone src="/action/study-1.webp" alt="" className="phone-left" />
          <Phone src="/action/finance-1.webp" alt="" className="phone-center" />
          <Phone src="/action/habit-1.webp" alt="" className="phone-right" />
        </div>
      </section>

      <ActionSection />
      <LibrarySection />
      <GuidesSection />
      <PricingSection />
      <WhatYouCanBuildSection />
      <TestimonialsSection />
      <FaqSection />

    </main>
  );
}

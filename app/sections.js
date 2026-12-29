"use client";
import { useEffect, useRef, useState } from "react";

export const APPS = [
  { id:"finance", name:"AI Finance Tracker", short:"Finance", color:"#a3e635", heading:"Track every dollar, effortlessly.", features:["Balance dashboard","AI expense tracking by typing","Budget calendar + overspend warnings","Subscription tracker","Savings goals with AI plan","AI money coach + daily brief"], bubble:["Balance dashboard","Type it, AI tracks it","Budget + warnings","Subscription tracker","Savings goals + AI","AI money coach"] },
  { id:"study", name:"AI Study Planner", short:"Study", color:"#fb923c", heading:"Your exam prep, planned by AI.", features:["AI recommendation for today","AI exam revision plan","Smart assignment priority","AI flashcards + quizzes","Focus timer + streaks","Progress + AI study coach"], bubble:["Today's AI pick","AI revision plan","Smart priorities","Flashcards + quizzes","Focus timer + streaks","Progress + AI coach"] },
  { id:"habit", name:"AI Habit Tracker", short:"Habit", color:"#38bdf8", heading:"Build habits that actually stick.", features:["Colorful tile streaks","AI plan from your goal","26-week habit grid","AI daily brief + streak rescue","AI habit coach","Stats + AI weekly review"], bubble:["Tile streaks","AI plan from goal","26-week grid","Daily brief + rescue","AI habit coach","Stats + weekly review"] },
  { id:"daily", name:"AI Daily Planner", short:"Daily", color:"#c084fc", heading:"Your whole day, built by AI.", features:["Visual day timeline","AI day builder from brain dump","Smart inbox suggestions","Focus timer","AI replans missed tasks","Week stats + AI review"], bubble:["Day timeline","AI builds your day","Smart inbox","Focus timer","AI replans tasks","Week stats + review"] },
  { id:"content", name:"AI Content Planner", short:"Content", color:"#f472b6", heading:"A week of content, planned for you.", features:["AI plans your content week","AI idea bank","Scripts, captions + hashtags","Idea to Post status board","Attract / Trust / Sell strategy","Month view + AI growth coach"], bubble:["AI plans your week","AI idea bank","Scripts + captions","Idea to Post board","Attract-Trust-Sell","Month + AI coach"] },
  { id:"post", name:"Social Media Post Manager", short:"Posts", color:"#facc15", heading:"Posts written and designed by AI.", features:["Niche setup for your brand","AI writes full posts","AI generates post images","Content calendar","Trend radar","Growth stats + AI coach"], bubble:["Niche setup","AI writes posts","AI post images","Content calendar","Trend radar","Stats + AI coach"] },
];

function useCycle(count, ms, paused) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI(v => (v + 1) % count), ms);
    return () => clearInterval(t);
  }, [count, ms, paused]);
  return [i, setI];
}

export function ActionSection() {
  const [appIdx, setAppIdx] = useState(0);
  const [screen, setScreen] = useState(0);
  const [paused, setPaused] = useState(false);
  const app = APPS[appIdx];
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setScreen(s => {
        if (s >= 5) { setAppIdx(a => (a + 1) % APPS.length); return 0; }
        return s + 1;
      });
    }, 1600);
    return () => clearInterval(t);
  }, [paused]);
  const pick = i => { setAppIdx(i); setScreen(0); };
  return (
    <section className="section action" id="apps" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <p className="eyebrow">See them in action</p>
      <h2>I created these AI apps <em>for free, in minutes.</em><br /><em>You can too.</em></h2>
      <p className="lead">No coding. Just <em>simple steps</em>, ready in a few minutes, and yours to <em>use forever</em>.</p>
      <div className="action-tabs" role="tablist" aria-label="Apps">
        {APPS.map((a,i) => <button key={a.id} role="tab" aria-selected={i===appIdx} className={i===appIdx?"on":""} onClick={() => pick(i)} style={{"--accent":a.color}}>{a.short}</button>)}
      </div>
      <div className="action-grid">
        <div className="action-list">
          {APPS.map((a,i) => (
            <button key={a.id} className={i===appIdx?"on":""} onClick={() => pick(i)} style={{"--accent":a.color}}>
              <strong>{a.name}</strong><span>{a.heading}</span>
            </button>
          ))}
        </div>
        <div className="action-phone-wrap">
          <div className="phone action-phone" style={{"--accent":app.color}}>
            <span className="phone-btn btn-a"/><span className="phone-btn btn-b"/><span className="phone-btn btn-c"/>
            <div className="phone-screen">
              <span className="island"/>
              {app.features.map((f,i) => (
                <img key={app.id+i} src={`/action/${app.id}-${i+1}.webp`} alt={i===screen?`${app.name} — ${f}`:""} className={i===screen?"show":""} loading={i===0?"eager":"lazy"} />
              ))}
            </div>
          </div>
          <div key={app.id+screen} className={`bubble ${screen%2? "right":"left"}`} style={{"--accent":app.color}}>
            <span className="bubble-tick">✓</span><span className="bubble-text">{app.bubble[screen]}</span>
          </div>
          <div className="action-dots" style={{"--accent":app.color}}>{app.features.map((f,i)=><span key={i} className={i===screen?"on":""}/>)}</div>
        </div>
        <div className="action-features" style={{"--accent":app.color}}>
          <p className="action-appname">{app.name}</p>
          <h3>{app.heading}</h3>
          <ul>{app.features.map((f,i)=><li key={f} className={i===screen?"on":""}>{f}</li>)}</ul>
        </div>
      </div>
      <p className="action-caption"><strong>{app.name}</strong> — {app.heading}</p>
    </section>
  );
}

const COMING = [
  ["Interview Prep with AI","Practice answers with AI feedback","#38bdf8","◐"],
  ["AI Fitness Coach","Workouts and progress, coached by AI","#a3e635","♥"],
  ["AI Meal Planner","Weekly meals planned around you","#fb923c","✿"],
  ["AI Travel Planner","Trips planned day by day with AI","#22d3ee","✈"],
  ["AI Goal Tracker","Big goals broken into daily steps","#c084fc","◎"],
  ["AI Wedding Planner","Plan your big day with AI","#f472b6","∞"],
];

export function LibrarySection() {
  return (
    <section className="section library" id="library">
      <p className="eyebrow">One place for everything</p>
      <h2>All your apps. <em>One library.</em></h2>
      <p className="lead">No downloads, no separate subscriptions. Everything you build lives in one place, and new apps keep coming.</p>
      <div className="library-grid">
        <div className="library-phones">
          <div className="phone lib-finance"><div className="phone-screen"><span className="island"/><img src="/action/finance-1.webp" alt="AI Finance Tracker" loading="lazy"/></div></div>
          <div className="phone lib-main">
            <span className="phone-btn btn-a"/><span className="phone-btn btn-b"/>
            <div className="phone-screen lib-screen">
              <span className="island"/>
              <div className="lib-head"><strong>My Library</strong><span>6 apps ready to build today</span></div>
              {APPS.map(a => (
                <div className="lib-row" key={a.id}>
                  <img src={`/action/${a.id}-1.webp`} alt="" loading="lazy"/>
                  <div><strong>{a.name}</strong><span>{a.heading}</span></div>
                  <i style={{background:a.color}}>›</i>
                </div>
              ))}
              <div className="lib-foot">✦ New apps keep coming</div>
            </div>
          </div>
        </div>
        <div className="coming">
          <p className="coming-label">Coming soon</p>
          <div className="coming-grid">
            {COMING.map(([name,line,color,icon]) => (
              <div className="coming-card" key={name}>
                <span className="coming-icon" style={{color,background:color+"22"}}>{icon}</span>
                <strong>{name}</strong><span>{line}</span>
              </div>
            ))}
          </div>
          <p className="coming-more">+ Many more apps coming soon</p>
        </div>
      </div>
    </section>
  );
}

const GUIDES = [
  ["ai-finance-tracker","AI Finance Tracker"],
  ["ai-study-planner","AI Study Planner"],
  ["ai-habit-tracker","AI Habit Tracker"],
  ["ai-daily-planner","AI Daily Planner"],
  ["ai-content-planner","AI Content Planner"],
  ["social-media-post-manager","Social Media Post Manager"],
];

export function GuidesSection() {
  const [paused, setPaused] = useState(false);
  const [idx, setIdx] = useState(0);
  // phase: "front" (front text + Tap to reveal) -> "revealed" (desktop:
  // scrolls to the blurred screens) or "half" (mobile: half layout, then
  // straight to the next guide)
  const [phase, setPhase] = useState("front");
  const next = () => { setIdx(v => (v + 1) % GUIDES.length); setPhase("front"); };
  useEffect(() => {
    if (paused && phase === "front") return;
    const ms = phase === "front" ? 6500 : phase === "revealed" ? 3400 : 1700;
    const t = setTimeout(next, ms);
    return () => clearTimeout(t);
  }, [paused, idx, phase]);
  useEffect(() => {
    const img = new Image();
    img.src = `/guides/${GUIDES[(idx + 1) % GUIDES.length][0]}.webp`;
  }, [idx]);
  const tap = () => {
    if (phase !== "front") return;
    setPhase(window.matchMedia("(max-width: 900px)").matches ? "half" : "revealed");
  };
  const pick = i => { setIdx(i); setPhase("front"); };
  const [guide, name] = GUIDES[idx];
  return (
    <section className="section guides" id="guides">
      <p className="eyebrow">6 complete PDF + video guides</p>
      <h2>Inside the <em>Guides</em></h2>
      <p className="lead">Open a guide, <em>copy the prompt</em>, paste it — your AI app is ready <em>in minutes</em>. No coding, no guesswork.</p>
      <div className="laptop-stage">
        <div className="laptop" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="laptop-screen">
            <div className={`guide-scroll phase-${phase}`}>
              <img key={guide} src={`/guides/${guide}.webp`} alt={`Build Your Own Free ${name} with AI — guide cover`} className="on" loading="eager" />
              {phase === "front" && (
                <button type="button" className="tap-reveal" onClick={tap} aria-label={`Tap to reveal the ${name} guide preview`}>
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="3.2"/></svg>
                  Tap to reveal
                </button>
              )}
            </div>
          </div>
          <div className="laptop-base"><span/></div>
        </div>
      </div>
      <p className="guide-name" key={name}>{name} guide · 12 pages</p>
      <div className="guide-dots" role="tablist" aria-label="Guides">
        {GUIDES.map(([g,n],i) => (
          <button key={g} role="tab" aria-selected={i===idx} aria-label={n} className={i===idx?"on":""} onClick={() => pick(i)} />
        ))}
      </div>
      <ul className="guide-checks">
        <li>12 pages each</li><li>Copy-paste prompts</li><li>Fix prompts included</li><li>Video tutorials</li><li>Beginner friendly</li>
      </ul>
    </section>
  );
}

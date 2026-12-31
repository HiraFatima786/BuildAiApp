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

const HOW_STEPS = [
  { n: "1", title: "1. Click Create", text: "Click Create to Start Your AI App",
    icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3l13 9-7.5 1L9 20z"/><path d="M3 8h2M5 4l1.5 1.5M10 3v2"/></svg> },
  { n: "2", title: "2. Follow the Guide", text: "Follow the simple steps described in the video tutorials and PDF guides.",
    icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6c-1.8-1.4-4-2-8-2v14c4 0 6.2.6 8 2 1.8-1.4 4-2 8-2V4c-4 0-6.2.6-8 2z"/><path d="M12 6v14"/></svg> },
  { n: "3", title: "3. Your Professional AI App Is Ready", text: "Use it forever — all your AI apps in one place.",
    icon: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5.5"/></svg> },
];

export function HowItWorksSection() {
  return (
    <section className="section how" id="how-it-works">
      <p className="eyebrow">HOW IT WORKS</p>
      <h2>3 Steps to Create These <em>Free Professional AI Apps in Minutes</em></h2>
      <p className="how-sub">Beginner friendly. Beautiful-looking AI apps. No coding, no design skills.</p>
      <div className="how-steps">
        {HOW_STEPS.map(s => (
          <article className="how-step" key={s.n}>
            <div className="how-num" aria-hidden="true">{s.n}</div>
            <div className="how-icon">{s.icon}</div>
            <div className="how-step-text">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="how-closing">No need to pay for app store apps. No downloads. Learn once, create your own AI apps for free.</p>
    </section>
  );
}

export function ActionSection() {
  const [appIdx, setAppIdx] = useState(0);
  const [screen, setScreen] = useState(0);
  const app = APPS[appIdx];
  useEffect(() => {
    const t = setInterval(() => {
      setScreen(s => {
        if (s >= 5) { setAppIdx(a => (a + 1) % APPS.length); return 0; }
        return s + 1;
      });
    }, 1600);
    return () => clearInterval(t);
  }, []);
  const pick = i => { setAppIdx(i); setScreen(0); };
  return (
    <section className="section action" id="apps">
      <p className="eyebrow">See them in action</p>
      <h2>These are the exact <em>AI apps</em> you&rsquo;ll learn to create</h2>
      <p className="lead">No coding. Just follow <em>simple steps</em>.<br />Build them in minutes and <em>use them forever</em>.</p>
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
                <img key={app.id+i} src={`/action/${app.id}-${i+1}.webp`} alt={i===screen?`${app.name} — ${f}`:""} className={i===screen?"show":""} loading={i===0?"eager":"lazy"} decoding="async" />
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
          <div className="phone lib-finance"><div className="phone-screen"><span className="island"/><img src="/action/finance-1.webp" alt="AI Finance Tracker" loading="lazy" decoding="async"/></div></div>
          <div className="phone lib-main">
            <span className="phone-btn btn-a"/><span className="phone-btn btn-b"/>
            <div className="phone-screen lib-screen">
              <span className="island"/>
              <div className="lib-head"><strong>My Library</strong><span>6 apps ready to build today</span></div>
              {APPS.map(a => (
                <div className="lib-row" key={a.id}>
                  <img src={`/action/${a.id}-1.webp`} alt={`${a.name} app screen`} loading="lazy" decoding="async"/>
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
  const [idx, setIdx] = useState(0);
  const [run, setRun] = useState(0);
  // Every guide starts scrolling slowly so its front text can be
  // seen, then continues at the usual speed until the "Buy now to
  // reveal" button is clearly visible and changes at once.
  useEffect(() => {
    const t = setTimeout(() => {
      setIdx(v => (v + 1) % GUIDES.length);
      setRun(v => v + 1);
    }, 3160);
    return () => clearTimeout(t);
  }, [idx, run]);
  useEffect(() => {
    const img = new Image();
    img.src = `/guides/${GUIDES[(idx + 1) % GUIDES.length][0]}.webp`;
  }, [idx]);
  const [guide, name] = GUIDES[idx];
  return (
    <section className="section guides" id="guides">
      <p className="eyebrow">All apps PDF and video guides</p>
      <h2>Inside the <em>Guides</em></h2>
      <p className="lead">Open a guide, <em>follow simple steps</em> — no coding, no design skills. Professional apps <em>in minutes</em>, a complete workflow.</p>
      <div className="laptop-stage">
        <div className="laptop">
          <div className="laptop-screen">
            <div className="guide-scroll">
              <img key={`${guide}-${run}`} src={`/guides/${guide}.webp`} alt={`Build Your Own Free ${name} with AI — guide cover`} className="on" loading="eager" />
            </div>
          </div>
          <div className="macbook-deck" aria-hidden="true">
            <span className="macbook-speaker left" />
            <span className="macbook-speaker right" />
            <div className="macbook-keyboard">
              {Array.from({ length: 70 }, (_, i) => <i key={i} />)}
            </div>
            <span className="macbook-trackpad" />
          </div>
        </div>
      </div>
    </section>
  );
}

const PRICING_FEATURES = [
  "Complete PDF guides for all AI apps + future AI apps included",
  "Complete video tutorials",
  "Ready-made prompts",
  "Every app AI integrated",
  "Your data stays saved and private",
  "All your apps in one place",
  "Build once, use it forever",
  "Shareable links",
  "Skill to create your own AI apps forever",
  "One-time payment, no monthly fees",
];

export function PricingSection() {
  return (
    <section className="section pricing" id="pricing">
      <p className="eyebrow">Complete bundle · Launch offer</p>
      <h2>Learn the Skill. Create <em>Unlimited AI Integrated Professional Apps.</em> Get Your Complete Bundle Today.</h2>
      <p className="lead">Video tutorials, PDF guides and ready-made prompts that teach you to create your own AI apps — no coding, no design skills.</p>
      <div className="pricing-card">
        <p className="pricing-badge">Launch price</p>
        <div className="pricing-offer">
          <p className="pricing-price">
            <strong>$29</strong>
          </p>
          <p className="pricing-payment">One-time payment · No monthly fee</p>
          <a className="pricing-button" href="https://digimasterr.gumroad.com/l/rhhfmq">Get Instant Access <span aria-hidden="true">→</span></a>
          <p className="pricing-checkout">Instant access · Secure checkout</p>
        </div>
        <ul className="pricing-features">
          {PRICING_FEATURES.map(feature => <li key={feature}>{feature}</li>)}
        </ul>
      </div>
    </section>
  );
}

const BUILD_IDEAS = [
  ["🏋️", "AI Fitness Coach", "Workout plans that adapt to your progress"],
  ["🍽️", "AI Meal Planner", "Weekly meals and one shopping list"],
  ["✈️", "AI Travel Planner", "Your whole trip, planned day by day"],
  ["💼", "AI Interview Prep", "Practice with AI before the big day"],
  ["🎯", "AI Goal Tracker", "Turn big goals into daily steps"],
];

export function WhatYouCanBuildSection() {
  const [active, setActive] = useState(0);
  const sliderRef = useRef(null);
  const onScroll = () => {
    const el = sliderRef.current;
    if (!el || !el.firstElementChild) return;
    const step = el.firstElementChild.getBoundingClientRect().width + 14;
    setActive(Math.max(0, Math.min(BUILD_IDEAS.length - 1, Math.round(el.scrollLeft / step))));
  };
  return (
    <section className="section build" id="what-you-can-build">
      <div className="build-grid">
        <div className="build-copy">
          <p className="eyebrow build-eyebrow">Imagine it. Build it.</p>
          <h2>One Skill.<br /><em>Endless Apps.</em></h2>
          <p className="build-lead">Learn how it works once, then create apps — like an AI wedding planner with your full guest list, RSVPs, seating and budget in <strong>one place</strong>.</p>
          <div className="build-ideas" ref={sliderRef} onScroll={onScroll} aria-label="More AI app ideas">
            {BUILD_IDEAS.map(([icon, name, line]) => (
              <article className="build-idea" key={name}>
                <span className="build-idea-icon" aria-hidden="true">{icon}</span>
                <div><h3>{name}</h3><p>{line}</p></div>
              </article>
            ))}
          </div>
          <div className="build-slider-ui" aria-hidden="true">
            <div className="build-dots">{BUILD_IDEAS.map((idea, i) => <span key={idea[1]} className={i === active ? "on" : ""} />)}</div>
            <p>Swipe to see more <span>→</span></p>
          </div>
        </div>
        <article className="build-example" aria-label="Example idea: AI Wedding Planner">
          <p className="build-example-badge">Example idea</p>
          <h3><span aria-hidden="true">💍</span> AI Wedding Planner</h3>
          <p className="build-example-sub">Everything for the big day, in one app you create.</p>
          <div className="build-example-rows">
            <p><strong>Guest list</strong><span>128 guests · 86 confirmed</span></p>
            <p><strong>Venue &amp; catering</strong><span>✓ Booked</span></p>
            <p><strong>Seating plan</strong><span>9 of 14 tables done</span></p>
          </div>
          <p className="build-budget-label">Wedding budget</p>
          <div className="build-budget" aria-hidden="true"><span /></div>
          <p className="build-ai-note"><strong>✦ AI suggestion:</strong> 12 guests haven&apos;t replied yet. Here&apos;s a polite reminder message you can copy and send.</p>
        </article>
      </div>
      <p className="build-foot">No app store downloads. <em>All your apps in one place.</em></p>
    </section>
  );
}


const TESTIMONIALS = [
  {
    quote: "I used to download separate apps from the app store. This is a game changer — all my apps are now in one place. The best part? No separate subscriptions, and AI is integrated in the apps for free.",
    name: "Zendia",
    detail: "UK · All Apps in One Place",
    initials: "Z",
  },
  {
    quote: "I built an AI content app for my Instagram. It writes engaging posts for my niche and has made managing my page so much easier.",
    name: "Laura Kore",
    detail: "USA · AI Instagram Content App",
    initials: "LK",
  },
  {
    quote: "I created apps to help my kids prepare for their exams, and now I can easily track their progress. Thank you so much!",
    name: "Olivia Jackson",
    detail: "USA · AI Learning Apps for Kids",
    initials: "OJ",
  },
  {
    quote: "I made my own gym tracker and meal planner. I log everything in one place, and AI helps plan my meals.",
    name: "Anon Chales",
    detail: "New Zealand · AI Gym Tracker & Meal Planner",
    initials: "AC",
  },
  {
    quote: "I've created almost 10 apps with this, and they really help me stay organised and productive.",
    name: "Waon Jack",
    detail: "UK · Multiple AI Apps",
    initials: "WJ",
  },
];

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const sliderRef = useRef(null);
  const onScroll = () => {
    const el = sliderRef.current;
    if (!el || !el.firstElementChild) return;
    const step = el.firstElementChild.getBoundingClientRect().width + 14;
    setActive(Math.max(0, Math.min(TESTIMONIALS.length - 1, Math.round(el.scrollLeft / step))));
  };
  return (
    <section className="section testimonials" id="testimonials">
      <p className="eyebrow">Testimonials</p>
      <h2>Real People. <em>Real Apps.</em></h2>
      <p className="lead">Real words from real people who learned the skill and created their own AI apps.</p>
      <div className="testimonial-grid" ref={sliderRef} onScroll={onScroll} aria-label="Testimonials">
        {TESTIMONIALS.map(item => (
          <article className="testimonial-card" key={item.name} aria-label={`Testimonial from ${item.name}`}>
            <p className="testimonial-stars" aria-hidden="true">★★★★★</p>
            <blockquote>“{item.quote}”</blockquote>
            <div className="testimonial-person">
              <span className="testimonial-avatar" aria-hidden="true">{item.initials}</span>
              <p><strong>{item.name}</strong><span>{item.detail}</span></p>
            </div>
          </article>
        ))}
      </div>
      <div className="testimonial-slider-ui" aria-hidden="true">
        <div className="testimonial-dots">
          {TESTIMONIALS.map((item, i) => <span key={item.name} className={i === active ? "on" : ""} />)}
        </div>
        <p>Swipe to see more <span>→</span></p>
      </div>
      <p className="testimonial-foot">Your app could be next. <em>Learn the skill, create your own.</em></p>
    </section>
  );
}

const FAQS = [
  [
    "Will future apps be included in my plan?",
    "Yes. Early buyers get guides for all future AI apps included. Later, each new guide will be sold separately.",
  ],
  [
    "Do I need an account? Which countries does it work in?",
    "Yes, you need a free AI account, and the full setup is explained step by step inside the guide and video tutorials. Please check your country is on the allowed list before buying.",
    "countries",
  ],
  [
    "What will I get?",
    "Complete PDF guides and video tutorials for every app, with ready-made prompts, so you learn the skill to create your own AI apps.",
  ],
  [
    "Do I need coding experience?",
    "No. It is beginner friendly, with simple steps described in the video tutorials and PDF guides. No coding, no design skills.",
  ],
  [
    "Can I build AI apps for free?",
    "Yes. The apps you create are free to build and use, with AI integrated in every app. You only pay once to learn the skill.",
  ],
  [
    "How long does it take to build an app?",
    "Your professional AI app is ready in a few minutes by following the guide.",
  ],
  [
    "Will all my apps be in one place?",
    "Yes, all your apps live in one library, no separate downloads. Build once and use them forever, with no monthly fees.",
  ],
  [
    "Can I build my own ideas?",
    "Yes. Learn the skill once and create your own AI apps for any idea, not only the apps in this bundle.",
  ],
  [
    "What is your refund policy?",
    "This is a digital product with instant access. Once purchased and downloaded, all sales are final and no refunds are given. Please check the FAQ and the list of allowed countries carefully before buying.",
  ],
];

const ALLOWED_COUNTRIES = [
  "Australia", "Austria", "Bahrain", "Belgium", "Brazil", "Bulgaria",
  "Canada", "Croatia", "Cyprus", "Czechia", "Denmark", "Estonia",
  "Finland", "France", "Germany", "Greece", "Hong Kong", "Hungary",
  "Iceland", "India (iPhone app and WhatsApp)", "Ireland", "Israel",
  "Italy", "Japan", "Kuwait", "Latvia", "Liechtenstein", "Lithuania",
  "Luxembourg", "Malta", "Mexico", "Netherlands", "New Zealand",
  "Norway", "Oman", "Poland", "Portugal", "Qatar", "Romania",
  "Saudi Arabia", "Singapore", "Slovakia", "Slovenia", "South Korea",
  "Spain", "Sweden", "Switzerland", "Taiwan", "United Arab Emirates",
  "United Kingdom", "United States",
];

export function FaqSection() {
  const columns = [FAQS.slice(0, 5), FAQS.slice(5)];
  const [countriesOpen, setCountriesOpen] = useState(false);
  const [countryQuery, setCountryQuery] = useState("");
  const visibleCountries = ALLOWED_COUNTRIES.filter((country) =>
    country.toLowerCase().includes(countryQuery.trim().toLowerCase())
  );

  useEffect(() => {
    if (!countriesOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setCountriesOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [countriesOpen]);

  return (
    <section className="section faq" id="faq">
      <p className="eyebrow">Frequently asked questions</p>
      <h2>Questions? <em>Answered.</em></h2>
      <p className="lead">Everything you need to know before you start building your AI apps.</p>
      <div className="faq-columns">
        {columns.map((column, columnIndex) => (
          <div className="faq-column" key={columnIndex}>
            {column.map(([question, answer, extra], index) => (
              <details className="faq-item" key={question} open={columnIndex === 0 && index === 0}>
                <summary>
                  <span>{question}</span>
                  <i aria-hidden="true" />
                </summary>
                <p>{answer}</p>
                {extra === "countries" && (
                  <button
                    type="button"
                    className="faq-countries-button"
                    onClick={() => setCountriesOpen(true)}
                  >
                    See list of countries allowed
                  </button>
                )}
              </details>
            ))}
          </div>
        ))}
      </div>
      {countriesOpen && (
        <div
          className="countries-overlay"
          role="presentation"
          onClick={() => setCountriesOpen(false)}
        >
          <div
            className="countries-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Countries where the free AI account is available"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="countries-modal-head">
              <div>
                <h3>Countries where the free AI account is available</h3>
                <p>Scroll to see every country, or search for yours.</p>
              </div>
              <button
                type="button"
                className="countries-close"
                aria-label="Close countries list"
                onClick={() => setCountriesOpen(false)}
              >
                ×
              </button>
            </div>
            <input
              className="countries-search"
              type="search"
              placeholder="Search your country"
              aria-label="Search your country"
              value={countryQuery}
              onChange={(event) => setCountryQuery(event.target.value)}
            />
            <div className="countries-list" tabIndex="0">
              {visibleCountries.length > 0 ? (
                <ul>
                  {visibleCountries.map((country) => (
                    <li key={country}>{country}</li>
                  ))}
                </ul>
              ) : (
                <p className="countries-empty">No country matches your search.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

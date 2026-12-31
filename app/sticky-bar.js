"use client";

import { useEffect, useState } from "react";

export default function StickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector(".hero");
      const threshold = hero ? hero.offsetTop + hero.offsetHeight - 120 : 720;
      setVisible(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className={`sticky-bar${visible ? " is-visible" : ""}`} aria-hidden={!visible}>
      <div><strong>6 AI Apps · Full Guide</strong><span>Video + PDF + Prompts</span></div>
      <a className="cta small" href="https://digimasterr.gumroad.com/l/rhhfmq" tabIndex={visible ? 0 : -1}>Get the Guide</a>
    </div>
  );
}

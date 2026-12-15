"use client";

import { useEffect, useRef, useState } from "react";

const SESSION_KEY = "var-splash-seen-v1";
const HOLD_MS = 2400;
const LEAVE_MS = 900;

/**
 * Entry screen for Vermont Avenue Records. Shows once per browser session,
 * never blocks the document (the page is already painted underneath), and
 * skips entirely for reduced-motion visitors and crawlers without JS.
 * Click or tap anywhere skips it. Total run is about 3.3 seconds:
 * a 2.4s hold with progress rule and equalizer, then a 0.9s fade.
 *
 * Visual language matches the label's own: ink background, the Bodoni
 * wordmark treatment used in the header Logo, and a slowly turning vinyl
 * groove ring standing in for the label's record-label identity.
 */
export function SplashGate() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [progress, setProgress] = useState(0);
  const frame = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finished = useRef(false);
  const finishRef = useRef<() => void>(() => {});

  useEffect(() => {
    setMounted(true);

    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      seen = false;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      return;
    }

    const root = document.documentElement;

    const finish = () => {
      if (finished.current) return;
      finished.current = true;
      cancelAnimationFrame(frame.current);
      setLeaving(true);
      timer.current = setTimeout(() => {
        setVisible(false);
        root.style.overflow = "";
        try {
          window.sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          /* private mode, fine */
        }
      }, LEAVE_MS);
    };
    finishRef.current = finish;

    setVisible(true);
    root.style.overflow = "hidden";

    const start = performance.now();
    const tick = (now: number) => {
      const pct = Math.min(1, (now - start) / HOLD_MS);
      setProgress(Math.round((1 - Math.pow(1 - pct, 2)) * 100));
      if (pct < 1) {
        frame.current = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };

    frame.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame.current);
      if (timer.current) clearTimeout(timer.current);
      root.style.overflow = "";
    };
  }, []);

  const skip = () => finishRef.current();

  if (!mounted || !visible) return null;

  return (
    <div
      className={`var-splash${leaving ? " is-leaving" : ""}`}
      role="presentation"
      aria-hidden="true"
      onClick={skip}
    >
      <div className="var-splash-vinyl" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="var-splash-inner">
        <span className="var-splash-word">VERMONT AVENUE</span>
        <span className="var-splash-sub">Records</span>
        <div className="var-splash-eq" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="var-splash-rule">
          <span className="var-splash-rule-fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="var-splash-tag">Independent label &middot; Los Angeles</span>
      </div>
    </div>
  );
}

export default SplashGate;

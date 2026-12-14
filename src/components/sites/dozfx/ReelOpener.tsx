"use client";

import { useEffect, useRef, useState } from "react";

// Our own clip plays inside the reel frame each time the reel scrolls into view
// (once the preloader is gone), then fades out to reveal the reel video underneath.
const SRC = "/sites/dozfx/img/work/MotionGraphics.webp";
const CLIP_MS = 10000;

export function ReelOpener() {
  const ref = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<"idle" | "play" | "fade">("idle");
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let t1 = 0;
    let t2 = 0;
    let poll = 0;
    let io: IntersectionObserver | null = null;
    const covered = () => {
      const pre = document.getElementById("pre");
      return !!pre && !pre.classList.contains("is-gone");
    };
    const stop = () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
    const arm = () => {
      io = new IntersectionObserver(
        (entries) => {
          const on = entries[0].isIntersecting;
          stop();
          if (on) {
            setRun((n) => n + 1);
            setPhase("play");
            t1 = window.setTimeout(() => setPhase("fade"), CLIP_MS);
          } else {
            t2 = window.setTimeout(() => setPhase("idle"), 900);
          }
        },
        { threshold: 0.15 },
      );
      io.observe(el.parentElement ?? el);
    };
    if (covered()) {
      poll = window.setInterval(() => {
        if (covered()) return;
        window.clearInterval(poll);
        arm();
      }, 200);
    } else {
      arm();
    }
    return () => {
      io?.disconnect();
      window.clearInterval(poll);
      stop();
    };
  }, []);

  return (
    <span ref={ref} aria-hidden="true" className="reel__ours" data-phase={phase}>
      {phase !== "idle" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={run} src={`${SRC}#${run}`} alt="" width={853} height={480} />
      )}
    </span>
  );
}

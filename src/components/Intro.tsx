"use client";

import { useEffect, useRef, useState } from "react";

const MIN_HOLD = 1100; // ms the tagline stays centred, counted from page load
const MAX_WAIT = 4000; // ms to wait for the photo and fonts before going ahead
const TRAVEL = 950;
const REVEAL = 600;

const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, Math.max(0, ms)));

/**
 * Opening screen: the tagline alone on white while the hero assets load. It
 * then travels onto the matching words in the hero heading (`targetId`) and
 * the page fades in. Any click or key press skips it. globals.css hides it
 * under reduced motion, and clears it if this script never runs.
 */
export function Intro({
  tagline,
  targetId,
}: Readonly<{ tagline: string; targetId: string }>) {
  const rootRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const sheet = sheetRef.current;
    const text = textRef.current;
    const target = document.getElementById(targetId);
    if (!root || !sheet || !text || !target) return;

    let cancelled = false;
    const animations: Animation[] = [];
    const finish = () => {
      if (!cancelled) setDone(true);
    };

    const style = getComputedStyle(root);
    if (style.display === "none" || style.visibility === "hidden") {
      const frame = requestAnimationFrame(finish);
      return () => cancelAnimationFrame(frame);
    }
    root.dataset.live = "";

    const reveal = (elements: Element[], duration: number) =>
      Promise.all(
        elements.map((element) => {
          const animation = element.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
            fill: "forwards",
          });
          animations.push(animation);
          return animation.finished;
        }),
      );

    let skipped = false;
    const skip = () => {
      if (skipped) return;
      skipped = true;
      reveal([root], 200).then(finish, () => {});
    };
    const hold = (event: Event) => event.preventDefault();

    const play = async () => {
      const photo = document.querySelector<HTMLImageElement>(".hero__photo");
      const assets = Promise.all([
        document.fonts.ready,
        photo?.decode().catch(() => {}),
        wait(MIN_HOLD - performance.now()),
      ]);
      await Promise.race([assets, wait(MAX_WAIT)]);
      if (cancelled || skipped) return;

      // Opened part-way down the page: there is no hero to travel to.
      const to = target.getBoundingClientRect();
      if (to.bottom < 0 || to.top > window.innerHeight) return skip();

      const from = text.getBoundingClientRect();
      const travel = text.animate(
        [
          { transform: "none" },
          {
            transform: `translate(${to.left - from.left}px, ${to.top - from.top}px)`,
          },
        ],
        {
          duration: TRAVEL,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          fill: "forwards",
        },
      );
      animations.push(travel);
      await travel.finished;
      if (cancelled || skipped) return;
      await reveal([sheet], REVEAL);
      finish();
    };
    play().catch(() => {});

    root.addEventListener("wheel", hold, { passive: false });
    root.addEventListener("touchmove", hold, { passive: false });
    root.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    return () => {
      cancelled = true;
      animations.forEach((animation) => animation.cancel());
      root.removeEventListener("wheel", hold);
      root.removeEventListener("touchmove", hold);
      root.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, [targetId]);

  if (done) return null;

  return (
    <div ref={rootRef} className="intro" aria-hidden="true">
      <noscript>
        <style>{".intro{display:none}"}</style>
      </noscript>
      <div ref={sheetRef} className="intro__sheet" />
      <span ref={textRef} className="intro__tagline">
        {tagline}
      </span>
    </div>
  );
}

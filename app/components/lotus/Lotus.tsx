"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* The lotus arrangement. It starts as a plain image; once the page has
   settled, a WebGL copy cut into layers takes over so the water, plants and
   bud can respond to the pointer. With reduced motion, or without WebGL 2,
   it stays an image. */
export default function Lotus() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!root.current || !canvas.current) return;
    const rootEl = root.current;
    const canvasEl = canvas.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    let run = 0;

    const start = async () => {
      const id = ++run;
      stop?.();
      stop = undefined;
      setLive(false);
      if (reduced.matches) return;
      const { startLotusScene } = await import("./scene");
      const cleanup = await startLotusScene(rootEl, canvasEl, setLive);
      if (id === run) stop = cleanup;
      else cleanup();
    };

    const timer = window.setTimeout(start, 300);
    reduced.addEventListener("change", start);
    return () => {
      run = -1;
      window.clearTimeout(timer);
      reduced.removeEventListener("change", start);
      stop?.();
    };
  }, []);

  return (
    <div ref={root} className="relative">
      <Image
        src="/images/home/lotus.png"
        alt="A lotus arrangement growing from a shallow ceramic dish"
        width={1054}
        height={1340}
        sizes="(min-width: 1440px) 454px, (min-width: 768px) 32vw, 320px"
        preload
        className={`h-auto w-full ${live ? "opacity-0" : ""}`}
      />
      <canvas
        ref={canvas}
        aria-hidden
        className={`pointer-events-none absolute inset-0 size-full ${live ? "" : "opacity-0"}`}
      />
    </div>
  );
}

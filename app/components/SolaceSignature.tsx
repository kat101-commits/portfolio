"use client";

import { useEffect, useRef } from "react";

import styles from "./SolaceSignature.module.css";

/* The Solace wordmark, written on by hand once it scrolls into view, then
   handed over to the finished logo. Units are px of the 300 × 82.224 logo.

   Each letter's outline is revealed by a mask: a thick pen stroke that
   draws itself along the letter. */

type Letter = {
  id: string;
  outline: { x: number; y: number; width: number; height: number };
  pen: { x: number; y: number; width: number; d: string };
  /** When the pen starts on the letter, and how long it takes (ms). */
  start: number;
  duration: number;
};

const LETTERS: Letter[] = [
  {
    id: "s",
    outline: { x: -0.08, y: -0.06, width: 53.73, height: 82.177 },
    pen: {
      x: -10.082,
      y: -10.06,
      width: 22,
      d: "M58.0024 29C56.0024 19 48.0024 11 36.0024 11C24.0024 11 13.0024 18 13.5024 30C14.0024 42 28.0024 46 38.0024 51C52.0024 57 59.5024 62 59.5024 74C59.5024 85 49.0024 92 35.0024 92C24.0024 92 14.0024 86 11.0024 73",
    },
    start: 91,
    duration: 441,
  },
  {
    id: "o",
    outline: { x: 61.48, y: 27.59, width: 53.071, height: 55.026 },
    pen: {
      x: 57.727,
      y: 20.384,
      width: 17,
      d: "M30.1968 8.55742C14.1968 7.55742 7.19682 19.5574 8.69682 34.5574C9.19682 48.5574 18.1968 60.5574 30.1968 61.0574C46.1968 61.5574 53.1968 49.5574 52.1968 34.5574C51.1968 19.5574 43.1968 8.55742 33.1968 9.05742",
    },
    start: 498,
    duration: 457,
  },
  {
    id: "l",
    outline: { x: 118.715, y: 0.85, width: 21.443, height: 80.598 },
    pen: {
      x: 118.323,
      y: -9.06,
      width: 22,
      d: "M14.6 11.0028C12.6 15.6695 11.4 21.0028 11 27.0028V82.0028C11 87.3362 11.2 90.0028 11.6 90.0028",
    },
    start: 1130,
    duration: 259,
  },
  {
    id: "a",
    outline: { x: 145.58, y: 27.65, width: 49.886, height: 54.962 },
    pen: {
      x: 138.921,
      y: 19.587,
      width: 18,
      d: "M9.00239 25.3501C13.0024 15.3501 23.0024 8.35015 32.0024 9.05015C42.0024 9.35015 45.0024 15.3501 45.0024 21.3501C45.0024 28.3501 34.0024 30.3501 26.0024 34.3501C15.0024 39.3501 11.0024 44.3501 11.0024 52.3501C11.0024 61.3501 21.0024 63.3501 29.0024 60.3501C35.0024 58.3501 41.0024 56.3501 43.0024 50.3501L44.0024 25.3501C44.0024 34.3501 44.0024 48.3501 44.5024 54.3501C45.0024 61.3501 51.0024 61.3501 56.0024 57.3501",
    },
    start: 1345,
    duration: 424,
  },
  {
    id: "c",
    outline: { x: 199.7, y: 27.65, width: 47.874, height: 54.962 },
    pen: {
      x: 195.901,
      y: 20.329,
      width: 17,
      d: "M50.0219 23.6082C46.0219 13.6082 40.0219 7.60817 31.0219 8.60817C16.0219 8.60817 8.02193 20.6082 8.52193 34.6082C9.02193 50.6082 18.0219 59.6082 32.0219 60.6082C40.0219 60.6082 46.0219 55.6082 51.0219 50.6082",
    },
    start: 1728,
    duration: 333,
  },
  {
    id: "e",
    outline: { x: 252.28, y: 27.65, width: 48.079, height: 54.963 },
    pen: {
      x: 248.415,
      y: 20.319,
      width: 17,
      d: "M9.5 35.6177L38.5 30.6177C45.5 29.6177 49.5 28.6177 48.5 22.6177C47.5 12.6177 38.5 7.61768 30.5 8.61768C17.5 8.61768 8.5 20.6177 8.5 34.6177C8.5 51.6177 20.5 60.6177 32.5 60.6177C40.5 60.6177 47.5 55.6177 51.5 50.6177",
    },
    start: 2020,
    duration: 418,
  },
];

export default function SolaceSignature() {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.writing = "";
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={svg}
      viewBox="0 0 300 82.224"
      role="img"
      aria-label="Solace"
      className={`block size-full overflow-visible ${styles.signature}`}
    >
      <g className={styles.handwriting}>
        {LETTERS.map(({ id, outline, pen, start, duration }) => (
          <g key={id}>
            <mask
              id={`solace-pen-${id}`}
              maskUnits="userSpaceOnUse"
              x={outline.x - 1}
              y={outline.y - 1}
              width={outline.width + 2}
              height={outline.height + 2}
            >
              <path
                className={styles.pen}
                style={{
                  animationDelay: `${start}ms`,
                  animationDuration: `20ms, ${duration}ms`,
                }}
                transform={`translate(${pen.x} ${pen.y})`}
                d={pen.d}
                pathLength={1}
                fill="none"
                stroke="white"
                strokeWidth={pen.width}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </mask>
            <image
              href={`/images/case/solace-letter-${id}.svg`}
              {...outline}
              mask={`url(#solace-pen-${id})`}
            />
          </g>
        ))}
      </g>
      {/* The swash that joins the o to the l. */}
      <path
        className={styles.flourish}
        transform="translate(76.97 -1.63)"
        d="M7.6455 30.77C4.8455 31.02 2.0455 32.62 0.945501 35.12C-1.5545 40.17 1.2455 44.57 5.3455 46.67C9.0455 48.52 14.3955 47.77 18.6955 45.7C23.9955 43.17 27.2055 39.95 30.9455 36.47C40.0955 27.81 46.7455 16.89 55.8955 3.05C56.6055 1.99 57.2455 0.97 57.8855 0"
        pathLength={1}
        fill="none"
        stroke="white"
        strokeWidth={1.15}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <image
        className={styles.logo}
        href="/images/case/card-logo-solace.svg"
        width={300}
        height={82.224}
      />
    </svg>
  );
}

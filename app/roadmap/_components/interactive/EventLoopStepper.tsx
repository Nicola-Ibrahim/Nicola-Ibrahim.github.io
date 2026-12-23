"use client";

import React, { useState, useEffect } from 'react';

export default function EventLoopStepper() {
  const [cur, setCur] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const stepsData = [
    {
      title: "Step 1 — two requests arrive, two coroutines created",
      note: "When FastAPI receives two HTTP requests simultaneously, it creates two coroutine objects — Coro A (req A) and Coro B (req B). Neither has started yet. Both sit in the event loop's ready queue.",
      els: [
        { x: 260, y: 10, w: 160, h: 50, bg: "color-mix(in srgb,var(--space-accent) 10%,var(--space-panel))", border: "var(--space-accent)", text: "Event loop", sub: "single OS thread", tc: "var(--space-accent)", sc: "var(--space-accent)" },
        { x: 260, y: 80, w: 160, h: 50, bg: "var(--space-panel)", border: "var(--space-border)", text: "Ready queue", sub: "", tc: "var(--space-ink)", sc: "" },
        { x: 100, y: 80, w: 130, h: 44, bg: "color-mix(in srgb,var(--space-accent) 18%,var(--space-panel))", border: "var(--space-accent)", text: "Coro A", sub: "req A · not started", tc: "var(--space-ink)", sc: "var(--space-accent)" },
        { x: 450, y: 80, w: 130, h: 44, bg: "color-mix(in srgb,var(--space-accent) 18%,var(--space-panel))", border: "var(--space-accent)", text: "Coro B", sub: "req B · not started", tc: "var(--space-ink)", sc: "var(--space-accent)" },
      ],
      arrows: [
        { x1: 230, y1: 102, x2: 262, y2: 102, c: "var(--space-accent)" },
        { x1: 450, y1: 102, x2: 420, y2: 102, c: "var(--space-accent)" },
      ]
    },
    {
      title: "Step 2 — event loop picks Coro A, runs it until first await",
      note: "The loop dequeues Coro A and starts executing it synchronously. Code runs normally — validate input, call the application layer — until it hits 'await repo.get_by_user()'. That's the yield point.",
      els: [
        { x: 260, y: 10, w: 160, h: 50, bg: "color-mix(in srgb,var(--space-accent) 10%,var(--space-panel))", border: "var(--space-accent)", text: "Event loop", sub: "running Coro A", tc: "var(--space-accent)", sc: "var(--space-accent)" },
        { x: 260, y: 80, w: 160, h: 60, bg: "color-mix(in srgb,var(--space-accent) 18%,var(--space-panel))", border: "var(--space-accent)", text: "Coro A — RUNNING", sub: "validate → app layer →", tc: "var(--space-ink)", sc: "var(--space-accent)" },
        { x: 260, y: 148, w: 160, h: 36, bg: "color-mix(in srgb,var(--space-accent) 10%,var(--space-panel))", border: "var(--space-accent)", text: "hits await repo.get()", sub: "", tc: "var(--space-accent)", sc: "var(--space-accent)" },
        { x: 500, y: 80, w: 130, h: 44, bg: "color-mix(in srgb,var(--space-accent) 18%,var(--space-panel))", border: "var(--space-accent)", text: "Coro B", sub: "still queued", tc: "var(--space-ink)", sc: "var(--space-accent)" },
      ],
      arrows: [
        { x1: 420, y1: 110, x2: 496, y2: 102, c: "var(--space-muted)" },
      ]
    },
    {
      title: "Step 3 — Coro A suspends, kernel takes over the I/O",
      note: "At 'await', Coro A registers its DB socket with the OS kernel via epoll/kqueue (Python's selector). Coro A is now SUSPENDED — stored as a Python object in a 'waiting' dict. The event loop moves on immediately. No thread is blocked.",
      els: [
        { x: 255, y: 10, w: 170, h: 50, bg: "color-mix(in srgb,var(--space-accent) 10%,var(--space-panel))", border: "var(--space-accent)", text: "Event loop", sub: "Coro A suspended", tc: "var(--space-accent)", sc: "var(--space-accent)" },
        { x: 60, y: 80, w: 150, h: 50, bg: "var(--space-panel)", border: "var(--space-muted)", text: "Coro A — PAUSED", sub: "waiting for DB socket", tc: "var(--space-body)", sc: "var(--space-muted)" },
        { x: 60, y: 148, w: 150, h: 44, bg: "var(--space-panel)", border: "var(--space-accent)", text: "OS kernel / epoll", sub: "watching DB socket", tc: "var(--space-ink)", sc: "var(--space-accent)" },
        { x: 60, y: 206, w: 150, h: 40, bg: "var(--space-panel)", border: "var(--space-border)", text: "PostgreSQL", sub: "query running", tc: "var(--space-ink)", sc: "var(--space-muted)" },
        { x: 460, y: 80, w: 150, h: 50, bg: "color-mix(in srgb,var(--space-accent) 18%,var(--space-panel))", border: "var(--space-accent)", text: "Coro B — READY", sub: "loop picks it next", tc: "var(--space-ink)", sc: "var(--space-accent)" },
      ],
      arrows: [
        { x1: 210, y1: 105, x2: 257, y2: 40, c: "var(--space-muted)" },
        { x1: 135, y1: 130, x2: 135, y2: 146, c: "var(--space-accent)" },
        { x1: 135, y1: 192, x2: 135, y2: 204, c: "var(--space-muted)" },
        { x1: 425, y1: 100, x2: 457, y2: 100, c: "var(--space-accent)" },
      ]
    },
    {
      title: "Step 4 — event loop runs Coro B while Coro A waits",
      note: "The event loop picks Coro B from the ready queue and runs it. Coro A is asleep — consuming no CPU. This is the concurrency: one thread, two coroutines making progress interleaved in time.",
      els: [
        { x: 255, y: 10, w: 170, h: 50, bg: "color-mix(in srgb,var(--space-accent) 10%,var(--space-panel))", border: "var(--space-accent)", text: "Event loop", sub: "now running Coro B", tc: "var(--space-accent)", sc: "var(--space-accent)" },
        { x: 60, y: 80, w: 150, h: 44, bg: "var(--space-panel)", border: "var(--space-muted)", text: "Coro A — asleep", sub: "zero CPU used", tc: "var(--space-body)", sc: "var(--space-muted)" },
        { x: 460, y: 80, w: 150, h: 60, bg: "color-mix(in srgb,var(--space-accent) 18%,var(--space-panel))", border: "var(--space-accent)", text: "Coro B — RUNNING", sub: "validate → use case →", tc: "var(--space-ink)", sc: "var(--space-accent)" },
        { x: 460, y: 148, w: 150, h: 36, bg: "color-mix(in srgb,var(--space-accent) 10%,var(--space-panel))", border: "var(--space-accent)", text: "hits await http.get()", sub: "", tc: "var(--space-accent)", sc: "var(--space-accent)" },
        { x: 60, y: 140, w: 150, h: 36, bg: "var(--space-panel)", border: "var(--space-accent)", text: "OS: DB query still running", sub: "", tc: "var(--space-ink)", sc: "var(--space-accent)" },
      ],
      arrows: [
        { x1: 210, y1: 102, x2: 257, y2: 40, c: "var(--space-muted)" },
        { x1: 410, y1: 102, x2: 257, y2: 40, c: "var(--space-accent)" },
      ]
    },
    {
      title: "Step 5 — OS signals: DB socket is ready (Coro A's data arrived)",
      note: "The kernel signals the event loop: the DB socket has data. The loop pulls Coro A out of its 'waiting' dict and puts it back in the ready queue. Coro A doesn't resume yet — the loop finishes its current tick first.",
      els: [
        { x: 255, y: 10, w: 170, h: 50, bg: "color-mix(in srgb,var(--space-accent) 10%,var(--space-panel))", border: "var(--space-accent)", text: "Event loop", sub: "got kernel signal", tc: "var(--space-accent)", sc: "var(--space-accent)" },
        { x: 60, y: 80, w: 150, h: 50, bg: "color-mix(in srgb,var(--space-accent) 18%,var(--space-panel))", border: "var(--space-accent)", text: "Coro A — READY", sub: "DB data arrived", tc: "var(--space-ink)", sc: "var(--space-accent)" },
        { x: 60, y: 148, w: 150, h: 36, bg: "var(--space-panel)", border: "var(--space-accent)", text: "epoll: socket readable", sub: "", tc: "var(--space-ink)", sc: "var(--space-accent)" },
        { x: 460, y: 80, w: 150, h: 44, bg: "var(--space-panel)", border: "var(--space-muted)", text: "Coro B — asleep", sub: "waiting HTTP", tc: "var(--space-body)", sc: "var(--space-muted)" },
      ],
      arrows: [
        { x1: 135, y1: 130, x2: 260, y2: 38, c: "var(--space-accent)" },
        { x1: 135, y1: 148, x2: 135, y2: 130, c: "var(--space-accent)" },
      ]
    },
    {
      title: "Step 6 — Coro A resumes exactly where it paused",
      note: "The loop picks Coro A again. Execution resumes at the line after 'await' — the DB rows are now in the local variable. Coro A continues: build domain object, call pricing port, hits another await if needed.",
      els: [
        { x: 255, y: 10, w: 170, h: 50, bg: "color-mix(in srgb,var(--space-accent) 10%,var(--space-panel))", border: "var(--space-accent)", text: "Event loop", sub: "resuming Coro A", tc: "var(--space-accent)", sc: "var(--space-accent)" },
        { x: 60, y: 80, w: 150, h: 80, bg: "color-mix(in srgb,var(--space-accent) 18%,var(--space-panel))", border: "var(--space-accent)", text: "Coro A — RUNNING", sub: "rows = [...]  ← resumed here", tc: "var(--space-ink)", sc: "var(--space-accent)" },
        { x: 60, y: 170, w: 150, h: 36, bg: "color-mix(in srgb,var(--space-accent) 18%,var(--space-panel))", border: "var(--space-accent)", text: "domain logic (sync)", sub: "", tc: "var(--space-ink)", sc: "var(--space-accent)" },
        { x: 460, y: 80, w: 150, h: 44, bg: "var(--space-panel)", border: "var(--space-muted)", text: "Coro B — still asleep", sub: "waiting HTTP", tc: "var(--space-body)", sc: "var(--space-muted)" },
      ],
      arrows: [
        { x1: 210, y1: 120, x2: 257, y2: 40, c: "var(--space-accent)" },
      ]
    },
    {
      title: "Step 7 — both coroutines finish, responses sent",
      note: "Eventually both coroutines run to completion. Each returns a response object to FastAPI which sends the HTTP response. Total time ≈ max(slowest I/O call) — not the sum of all I/O calls. One OS thread served two requests concurrently.",
      els: [
        { x: 255, y: 10, w: 170, h: 50, bg: "color-mix(in srgb,var(--space-accent) 10%,var(--space-panel))", border: "var(--space-accent)", text: "Event loop", sub: "idle — waiting for next req", tc: "var(--space-accent)", sc: "var(--space-accent)" },
        { x: 60, y: 90, w: 150, h: 44, bg: "var(--space-panel)", border: "var(--space-accent)", text: "Coro A — DONE", sub: "response sent", tc: "var(--space-accent)", sc: "var(--space-accent)" },
        { x: 460, y: 90, w: 150, h: 44, bg: "var(--space-panel)", border: "var(--space-accent)", text: "Coro B — DONE", sub: "response sent", tc: "var(--space-accent)", sc: "var(--space-accent)" },
        { x: 175, y: 160, w: 330, h: 60, bg: "var(--space-panel)", border: "var(--space-border)", text: "One thread. Two requests handled.", sub: "Total time ≈ slowest I/O, not sum of all I/O", tc: "var(--space-ink)", sc: "var(--space-muted)" },
      ],
      arrows: []
    }
  ];

  const s = stepsData[cur];
  const uniqueColors = Array.from(new Set(s.arrows.map(a => a.c)));
  const colorId = (color: string) => color.replace(/[^a-z0-9]/gi, '');

  if (!mounted) return null;

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-surface p-5 font-sans transition-colors duration-200 min-[701px]:p-8">
      
      {/* Header with Step Info */}
      <div className="mb-6 pb-6 border-b border-border">
        <div className="mb-2 text-card font-semibold text-light">{s.title}</div>
        <div className="min-h-10 text-sm font-medium italic leading-[1.65] text-body">{s.note}</div>
      </div>
      
      <div className="relative min-w-0 overflow-x-auto rounded-xl border border-border bg-dark p-4 transition-colors duration-200">
        <svg width="680" height="260" viewBox="0 0 680 260" className="mx-auto block" style={{ maxWidth: 'none', height: 'auto' }}>
          <defs>
            {uniqueColors.map(color => (
              <marker 
                key={color} 
                id={`arr-${colorId(color)}`}
                viewBox="0 0 10 10"
                refX="8" 
                refY="5" 
                markerWidth="6" 
                markerHeight="6" 
                orient="auto-start-reverse"
              >
                <path d="M2 1L8 5L2 9" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </marker>
            ))}
          </defs>
          
          {s.arrows.map((a, i) => (
            <line 
              key={i} 
              x1={a.x1} y1={a.y1} 
              x2={a.x2} y2={a.y2} 
              stroke={a.c} 
              strokeWidth="1.5" 
              markerEnd={`url(#arr-${colorId(a.c)})`}
            />
          ))}
          
          {s.els.map((e, i) => {
            const cx = e.x + e.w / 2;
            const cy = e.y + e.h / 2;
            return (
              <g key={i}>
                <rect x={e.x} y={e.y} width={e.w} height={e.h} rx="12" fill={e.bg} stroke={e.border} strokeWidth="2"  />
                <text x={cx} y={e.sub ? cy - 8 : cy} textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="900" fill={e.tc} fontFamily="inherit" className="uppercase tracking-tighter">
                  {e.text}
                </text>
                {e.sub && (
                  <text x={cx} y={cy + 12} textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill={e.sc} fontFamily="inherit" className="opacity-70">
                    {e.sub}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Navigation Controls */}
      <div className="mt-6 flex items-center justify-between gap-2 border-t border-border pt-5 min-[701px]:mt-8 min-[701px]:gap-4 min-[701px]:pt-6">
        <button 
          onClick={() => setCur(c => (c - 1 + stepsData.length) % stepsData.length)} 
          className="min-h-11 rounded-lg border border-border bg-surface px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-light transition-colors duration-200 hover:border-accent hover:bg-dark-lighter focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 min-[701px]:px-6"
        >
          Previous
        </button>
        <span className="rounded-full bg-dark-lighter px-3 py-2 text-xs font-semibold uppercase tracking-wide text-accent min-[701px]:px-4">
          Step {cur + 1} / {stepsData.length}
        </span>
        <button 
          onClick={() => setCur(c => (c + 1) % stepsData.length)} 
          className="min-h-11 rounded-lg border border-accent bg-accent px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-dark transition-colors duration-200 hover:bg-surface hover:text-light focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 active:scale-95 min-[701px]:px-6"
        >
          Next Step
        </button>
      </div>
    </div>
  );
}

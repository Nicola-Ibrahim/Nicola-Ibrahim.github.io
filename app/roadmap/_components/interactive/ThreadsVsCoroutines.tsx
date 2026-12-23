"use client";

import React from 'react';

export default function ThreadsVsCoroutines() {
  return (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8 font-sans transition-colors duration-200">
    <div className="bg-surface p-6 rounded-xl border border-border text-light transition-colors">
      <h4 className="text-center font-bold mb-2 text-light uppercase tracking-wide">Threads (sync workers)</h4>
      <p className="text-center text-sm mb-6 text-body">OS manages switching (preemptive)</p>
      <div className="flex justify-between gap-4 mb-6">
        <div className="flex-1 flex flex-col gap-3">
          <div className="bg-accent/20 text-light py-2.5 px-2 text-center rounded-lg font-bold text-[10px] uppercase tracking-tight">Thread 1 — req A</div>
          <div className="bg-accent/20 text-light py-2.5 px-2 text-center rounded-lg font-medium text-[10px] ">CPU executing</div>
          <div className="bg-slate-100 dark:bg-surface text-body py-2.5 px-2 text-center rounded-lg font-bold text-[10px] border border-border uppercase">WAITING for DB</div>
          <div className="bg-slate-100 dark:bg-surface text-body py-2.5 px-2 text-center rounded-lg font-medium text-[10px]">stack kept alive</div>
          <div className="bg-slate-100 dark:bg-surface text-body py-2.5 px-2 text-center rounded-lg font-medium text-[10px]">memory held</div>
        </div>
        <div className="flex-1 flex flex-col gap-3">
           <div className="bg-accent/20 text-light py-2.5 px-2 text-center rounded-lg font-bold text-[10px] uppercase tracking-tight">Thread 2 — req B</div>
           <div className="bg-slate-100 dark:bg-surface text-body py-2.5 px-2 text-center rounded-lg font-bold text-[10px] border border-border uppercase">WAITING for HTTP</div>
           <div className="bg-accent/20 text-light py-2.5 px-2 text-center rounded-lg font-medium text-[10px] ">CPU executing</div>
           <div className="bg-accent/20 text-light py-2.5 px-2 text-center rounded-lg font-medium text-[10px] ">CPU executing</div>
           <div className="bg-slate-100 dark:bg-surface text-body py-2.5 px-2 text-center rounded-lg font-medium text-[10px]">WAITING stack held</div>
        </div>
      </div>
      <p className="text-center text-sm text-muted border-t border-border pt-4 px-4 leading-relaxed italic">
        OS switches between threads at any point — unpredictably. Each sleeping thread still holds memory + OS resources.
      </p>
    </div>

    <div className="bg-surface p-6 rounded-xl border border-border text-light transition-colors">
      <h4 className="text-center font-bold mb-2 text-light uppercase tracking-wide">Coroutines (async/await)</h4>
      <p className="text-center text-sm mb-6 text-body">One thread. You control switching (cooperative)</p>
      <div className="bg-teal-50 dark:bg-surface text-accent py-2 px-4 rounded-lg text-center text-[10px] font-black mb-4 border border-border uppercase tracking-wider">Event loop — single thread, picks next ready coroutine</div>
      <div className="flex justify-between gap-4 mb-6">
         <div className="flex-1 flex flex-col gap-3">
            <div className="bg-accent/20 text-light py-2.5 px-2 text-center rounded-lg font-bold text-[10px] uppercase">Coro A: running</div>
            <div className="bg-teal-50 dark:bg-surface text-accent py-2.5 px-2 text-center rounded-lg font-bold text-[10px] border border-border uppercase">await DB → PAUSE</div>
            <div className="bg-slate-100 dark:bg-surface text-body py-2.5 px-2 text-center rounded-lg font-medium text-[10px]">suspended cheaply</div>
            <div className="text-center text-[10px] font-black text-teal-600 dark:text-teal-400 py-1 uppercase tracking-tighter">DB returns → RESUME</div>
            <div className="bg-accent/20 text-light py-2.5 px-2 text-center rounded-lg font-medium text-[10px] ">Coro A: running</div>
         </div>
         <div className="flex-1 flex flex-col gap-3">
            <div className="bg-slate-100 dark:bg-surface text-body py-2.5 px-2 text-center rounded-lg font-medium text-[10px]">Coro B: queued</div>
            <div className="bg-accent/20 text-light py-2.5 px-2 text-center rounded-lg font-bold text-[10px] uppercase">Coro B: running</div>
            <div className="bg-teal-50 dark:bg-surface text-accent py-2.5 px-2 text-center rounded-lg font-bold text-[10px] border border-border uppercase">await HTTP → PAUSE</div>
            <div className="bg-slate-100 dark:bg-surface text-body py-2.5 px-2 text-center rounded-lg font-medium text-[10px]">suspended cheaply</div>
            <div className="text-center text-[10px] font-black text-emerald-600 dark:text-emerald-400 py-1 uppercase tracking-tighter">HTTP returns → RESUME</div>
         </div>
      </div>
      <p className="text-center text-sm text-muted border-t border-border pt-4 px-4 leading-relaxed italic">
        One thread. Switching only at await. Suspended coroutine costs almost nothing — just a Python object.
      </p>
      </div>
    </div>
  );
}

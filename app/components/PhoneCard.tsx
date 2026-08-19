"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

function subscribeCoarsePointer(callback: () => void) {
  const mql = window.matchMedia("(pointer: coarse)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getCoarsePointerSnapshot() {
  return window.matchMedia("(pointer: coarse)").matches;
}

function getCoarsePointerServerSnapshot() {
  return false;
}

export default function PhoneCard({ number, tel }: { number: string; tel: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const canCall = useSyncExternalStore(
    subscribeCoarsePointer,
    getCoarsePointerSnapshot,
    getCoarsePointerServerSnapshot
  );

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText(number);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="group flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6 text-left transition-colors hover:border-accent/50"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent-strong">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.2c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <div>
          <p className="mb-1.5 font-mono text-xs tracking-widest text-muted uppercase">Phone</p>
          <p className="text-sm font-medium text-foreground transition-colors group-hover:text-accent-strong">
            {number}
          </p>
        </div>
      </button>

      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
        onClose={() => setCopied(false)}
        className="fixed inset-0 h-dvh w-dvw max-h-none max-w-none bg-transparent p-4 backdrop:bg-black/70 backdrop:backdrop-blur-sm open:flex open:items-center open:justify-center"
      >
        <div className="animate-dialog-in w-full max-w-sm rounded-2xl border border-border bg-surface p-8 text-center shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)]">
          <div className="mb-5 flex justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent-strong">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.2c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>

          <p className="mb-1 font-mono text-xs tracking-widest text-muted uppercase">Phone</p>
          <p className="font-display mb-7 text-3xl font-bold text-foreground">{number}</p>

          <div className="flex flex-col gap-3 sm:flex-row">
            {canCall && (
              <a
                href={tel}
                className="flex-1 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-[#08080d] transition-transform hover:scale-[1.03] hover:bg-accent-strong"
              >
                โทรออก
              </a>
            )}
            <button
              type="button"
              onClick={copyNumber}
              className={`flex-1 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${
                canCall
                  ? "border border-border text-foreground hover:border-accent/60 hover:text-accent-strong"
                  : "bg-accent text-[#08080d] hover:bg-accent-strong"
              }`}
            >
              {copied ? "คัดลอกแล้ว" : "คัดลอกเบอร์"}
            </button>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="mt-6 text-xs text-muted transition-colors hover:text-accent-strong"
          >
            ปิด
          </button>
        </div>
      </dialog>
    </>
  );
}

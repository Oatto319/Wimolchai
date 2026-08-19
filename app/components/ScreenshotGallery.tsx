"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Shot = { src: string; caption: string };

export default function ScreenshotGallery({ shots }: { shots: Shot[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const current = shots[index];

  const openAt = (i: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIndex(i);
    dialogRef.current?.showModal();
  };

  const step = (delta: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIndex((i) => (i + delta + shots.length) % shots.length);
  };

  return (
    <div className="relative">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {shots.map((shot, i) => (
          <button
            key={shot.src}
            type="button"
            onClick={openAt(i)}
            className="group overflow-hidden rounded-xl border border-border bg-background text-left"
          >
            <div className="relative aspect-video">
              <Image
                src={shot.src}
                alt={shot.caption}
                fill
                sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <p className="border-t border-border px-3 py-2 text-xs text-muted transition-colors group-hover:text-accent-strong">
              {shot.caption}
            </p>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
        className="fixed inset-0 h-dvh w-dvw max-h-none max-w-none bg-transparent p-4 backdrop:bg-black/80 backdrop:backdrop-blur-sm open:flex open:items-center open:justify-center"
      >
        <div className="animate-dialog-in relative w-full max-w-4xl">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="ปิด"
            className="absolute -top-11 right-0 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-accent/60 hover:text-accent-strong"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M2 2l12 12M14 2 2 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>

          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="relative aspect-video w-full bg-background">
              <Image
                src={current.src}
                alt={current.caption}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-between border-t border-border px-5 py-3">
              <p className="text-sm text-muted">{current.caption}</p>
              <p className="font-mono text-xs text-muted">
                {index + 1} / {shots.length}
              </p>
            </div>
          </div>

          {shots.length > 1 && (
            <>
              <button
                type="button"
                onClick={step(-1)}
                aria-label="ภาพก่อนหน้า"
                className="absolute top-1/2 -left-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-accent/60 hover:text-accent-strong sm:-left-14"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path d="M10 2 4 8l6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                onClick={step(1)}
                aria-label="ภาพถัดไป"
                className="absolute top-1/2 -right-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-accent/60 hover:text-accent-strong sm:-right-14"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path d="M6 2l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}

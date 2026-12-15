"use client";

import { type PointerEvent, useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import type { SkillItem } from "../../data/skills";
import { Badge } from "../ui/Badge";

export interface SkillCategoryView {
  id: string;
  title: string;
  items: SkillItem[];
}

type Props = {
  categories: SkillCategoryView[];
  coreLabel: string;
  prevLabel: string;
  nextLabel: string;
};

const SPEED_PX_PER_SEC = 36;
const ARROW_STEP_PX = 360;
const ARROW_PAUSE_MS = 1200;
const TOUCH_RESUME_MS = 2000;

export function SkillsMarquee({
  categories,
  coreLabel,
  prevLabel,
  nextLabel,
}: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [isDragging, setIsDragging] = useState(false);

  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const isTouchingRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollLeftRef = useRef(0);
  const pauseUntilRef = useRef(0);
  const touchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const accumRef = useRef(0);

  useEffect(() => {
    const scrollEl = scrollRef.current;
    const trackEl = trackRef.current;
    if (!scrollEl || !trackEl) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const isPaused =
        isHoveredRef.current ||
        isFocusedRef.current ||
        isTouchingRef.current ||
        isDraggingRef.current ||
        now < pauseUntilRef.current;

      if (!isPaused) {
        const halfWidth = trackEl.scrollWidth / 2;
        if (halfWidth > 0) {
          accumRef.current += SPEED_PX_PER_SEC * dt;

          if (accumRef.current >= 1) {
            const step = Math.trunc(accumRef.current);
            accumRef.current -= step;
            scrollEl.scrollLeft += step;

            if (scrollEl.scrollLeft >= halfWidth) {
              scrollEl.scrollLeft -= halfWidth;
            }
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (touchTimeoutRef.current) {
        clearTimeout(touchTimeoutRef.current);
      }
    };
  }, []);

  const handleStep = (stepDirection: -1 | 1) => {
    const scrollEl = scrollRef.current;
    const trackEl = trackRef.current;
    if (!scrollEl || !trackEl) return;

    const halfWidth = trackEl.scrollWidth / 2;
    if (halfWidth <= 0) return;

    pauseUntilRef.current = performance.now() + ARROW_PAUSE_MS;
    accumRef.current = 0;

    if (stepDirection === -1 && scrollEl.scrollLeft < ARROW_STEP_PX + 24) {
      scrollEl.scrollLeft += halfWidth;
    } else if (stepDirection === 1 && scrollEl.scrollLeft > halfWidth - 24) {
      scrollEl.scrollLeft -= halfWidth;
    }

    scrollEl.scrollBy({
      left: stepDirection * ARROW_STEP_PX,
      behavior: "smooth",
    });
  };

  const handleTouchStart = () => {
    if (touchTimeoutRef.current) {
      clearTimeout(touchTimeoutRef.current);
      touchTimeoutRef.current = null;
    }
    isTouchingRef.current = true;
  };

  const handleTouchEnd = () => {
    if (touchTimeoutRef.current) {
      clearTimeout(touchTimeoutRef.current);
    }
    touchTimeoutRef.current = setTimeout(() => {
      isTouchingRef.current = false;
      touchTimeoutRef.current = null;
    }, TOUCH_RESUME_MS);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;

    const scrollEl = scrollRef.current;
    if (!scrollEl) return;

    isDraggingRef.current = true;
    setIsDragging(true);
    accumRef.current = 0;
    dragStartXRef.current = e.clientX;
    dragStartScrollLeftRef.current = scrollEl.scrollLeft;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;

    const scrollEl = scrollRef.current;
    const trackEl = trackRef.current;
    if (!scrollEl || !trackEl) return;

    const halfWidth = trackEl.scrollWidth / 2;
    const dx = e.clientX - dragStartXRef.current;
    let nextScrollLeft = dragStartScrollLeftRef.current - dx;

    if (halfWidth > 0) {
      while (nextScrollLeft < 0) {
        dragStartScrollLeftRef.current += halfWidth;
        nextScrollLeft += halfWidth;
      }
      while (nextScrollLeft >= halfWidth) {
        dragStartScrollLeftRef.current -= halfWidth;
        nextScrollLeft -= halfWidth;
      }
    }

    scrollEl.scrollLeft = nextScrollLeft;
  };

  const handlePointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;

    isDraggingRef.current = false;
    setIsDragging(false);
    pauseUntilRef.current = performance.now() + 800;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const renderCategoryCard = (
    category: SkillCategoryView,
    keyPrefix: string,
    isDuplicate: boolean,
  ) => (
    <div
      key={`${keyPrefix}-${category.id}`}
      tabIndex={isDuplicate ? undefined : 0}
      aria-hidden={isDuplicate ? true : undefined}
      className="w-[300px] sm:w-[340px] shrink-0 rounded-xl border border-white/10 bg-brand-surface p-5 transition-colors hover:border-brand-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/70"
    >
      <h3 className="text-base font-semibold text-zinc-100 mb-4">
        {category.title}
      </h3>

      <div className="flex flex-wrap gap-2">
        {category.items.map((skill) => (
          <Badge
            key={skill.name}
            variant={skill.core ? "accent" : "mono"}
            className="font-mono"
          >
            {skill.name}
          </Badge>
        ))}
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-xs font-mono text-white flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-brand-primary" />
          <span>{coreLabel}</span>
        </p>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label={prevLabel}
            className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-brand-surface p-2 text-zinc-400 hover:text-white hover:border-brand-primary/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/70"
          >
            <FaChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label={nextLabel}
            className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-brand-surface p-2 text-zinc-400 hover:text-white hover:border-brand-primary/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/70"
          >
            <FaChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-14 bg-gradient-to-r from-brand-bg to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-14 bg-gradient-to-l from-brand-bg to-transparent z-10"
        />

        <div
          ref={scrollRef}
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
          onFocusCapture={() => {
            isFocusedRef.current = true;
          }}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              isFocusedRef.current = false;
            }
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className={`overflow-x-auto no-scrollbar py-1 select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          <div ref={trackRef} className="flex w-max items-stretch">
            <div className="flex shrink-0 items-stretch gap-5 pr-5">
              {categories.map((category) =>
                renderCategoryCard(category, "primary", false),
              )}
            </div>
            <div
              className="flex shrink-0 items-stretch gap-5 pr-5"
              aria-hidden="true"
            >
              {categories.map((category) =>
                renderCategoryCard(category, "clone", true),
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import { Link } from "../../i18n/navigation";

export type NavLinkItem = {
  href:
    "/" | "/projetos" | "/eventos" | "/#experience" | "/#skills" | "/#contact";
  label: string;
};

type Props = {
  items: NavLinkItem[];
  openLabel: string;
  closeLabel: string;
};

export function MobileMenu({ items, openLabel, closeLabel }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? closeLabel : openLabel}
        className="inline-flex items-center justify-center p-2 rounded-lg border border-white/10 bg-brand-surface text-zinc-200 hover:border-brand-primary/50 transition-colors"
      >
        {isOpen ? (
          <FaXmark className="w-5 h-5" aria-hidden="true" />
        ) : (
          <FaBars className="w-5 h-5" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <>
          <div
            className="absolute inset-x-0 top-full h-dvh z-40 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 top-full z-50 border-b border-white/10 bg-brand-bg/95 backdrop-blur-lg px-5 py-6 shadow-2xl">
            <ul className="flex flex-col gap-3">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href as "/"}
                    onClick={() => setIsOpen(false)}
                    className="block py-2 px-3 rounded-lg text-base font-medium text-zinc-200 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

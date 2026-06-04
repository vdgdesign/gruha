"use client";

import { useState } from "react";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#stakeholders", label: "Stakeholders" },
  { href: "#how-it-works", label: "Process" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b-[3px] border-linen/20 bg-void/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-stretch justify-between px-4 md:px-8">
        <a
          href="#"
          className="flex items-center border-r-[3px] border-linen/20 pr-6 font-display text-2xl text-linen md:pr-10"
        >
          Gruha
        </a>

        <nav className="hidden items-stretch md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="label-mono flex items-center border-r-[3px] border-linen/20 px-6 text-linen/70 transition-colors hover:bg-linen/5 hover:text-linen"
            >
              {link.label}
            </a>
          ))}
          <a href="#waitlist" className="btn btn-primary m-3 self-center">
            Waitlist
          </a>
        </nav>

        <button
          type="button"
          className="label-mono flex flex-col items-center justify-center gap-1.5 px-5 text-linen md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span
            className={`block h-0.5 w-7 bg-linen transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-7 bg-linen transition-opacity ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-7 bg-linen transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <nav className="border-t-[3px] border-linen/20 bg-void md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="label-mono block border-b border-linen/15 px-6 py-4 text-linen"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="p-4">
            <a
              href="#waitlist"
              className="btn btn-primary w-full"
              onClick={() => setOpen(false)}
            >
              Waitlist
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

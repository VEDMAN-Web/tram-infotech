"use client";

import { useState } from "react";
import Logo from "./Logo";
import siteConfig from "@/site.config";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#approach", label: "How we work" },
  { href: "/#focus", label: "Focus" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-inner">
        <Logo />
        <button
          type="button"
          className="menu-toggle"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
        </button>
        <nav id="main-nav" className={`nav${open ? " open" : ""}`} aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a className="btn btn-primary" href={`mailto:${siteConfig.email}`} onClick={() => setOpen(false)}>
            Email us
          </a>
        </nav>
      </div>
    </header>
  );
}

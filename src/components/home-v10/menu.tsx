"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./home-v10.module.css";

const LINKS = [
  { href: "#layanan", label: "Layanan" },
  { href: "#proses", label: "Proses maklon" },
  { href: "#faq", label: "FAQ" },
] as const;

/** Navigasi header: baris link di desktop, menu buka-tutup di HP. `children` = tombol di antaranya. */
export function Menu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <nav id="navigasi" className={open ? `${styles.nav} ${styles.navOpen}` : styles.nav}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} data-track="nav" onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>
      {children}
      <button
        ref={button}
        type="button"
        className={styles.menu}
        aria-controls="navigasi"
        aria-expanded={open}
        aria-label="Menu"
        onClick={() => setOpen((v) => !v)}
      />
    </>
  );
}

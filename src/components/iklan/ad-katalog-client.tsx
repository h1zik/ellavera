"use client";

import { useEffect, useState, type ReactNode } from "react";
import styles from "./ad-katalog.module.css";

export type PilihanHarga = {
  nama: string;
  /** Baris kecil di bawah nama: karakter aroma atau ukuran. */
  detail: string;
  /** Harga per pcs untuk 500 pcs, dari katalog white label. */
  harga: number;
};

const JUMLAH = 500;

const rupiah = (n: number) => `Rp${n.toLocaleString("id-ID")}`;

/**
 * Simulasi biaya produksi 500 pcs. Sengaja tanpa event tracking: memakai kalkulator
 * bukan konversi (permintaan tim iklan).
 */
export function HitungBiaya({ pilihan }: { pilihan: readonly PilihanHarga[] }) {
  const [aktif, setAktif] = useState(0);
  const { harga } = pilihan[aktif];

  return (
    <>
      {pilihan.map((p, i) => (
        <button
          key={p.nama}
          type="button"
          className={styles.choice}
          aria-pressed={i === aktif}
          onClick={() => setAktif(i)}
        >
          <span>
            {p.nama}
            <small>{p.detail}</small>
          </span>
          <strong>
            {rupiah(p.harga)}
            <small>per pcs</small>
          </strong>
        </button>
      ))}
      <div className={styles.sum}>
        {JUMLAH} pcs × {rupiah(harga)}
        <output aria-live="polite">{rupiah(harga * JUMLAH)}</output>
      </div>
    </>
  );
}

/** Bar WhatsApp di bawah layar HP: muncul setelah tombol hero lewat dari layar. */
export function BarHp({ children }: { children: ReactNode }) {
  const [tampil, setTampil] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('[data-posisi="hero"]');
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setTampil(!e.isIntersecting));
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return <div className={tampil ? `${styles.bar} ${styles.barTampil}` : styles.bar}>{children}</div>;
}

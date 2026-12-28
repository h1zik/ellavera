import type { StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import logo from "@/assets/iklan/logo.png";
import { AdLeadForm, WaLink } from "@/components/iklan/ad-client";
import { BarHp, HitungBiaya, type PilihanHarga } from "@/components/iklan/ad-katalog-client";
import { WaIcon } from "@/components/iklan/ad-page";
import { IKLAN_FOTO, IKLAN_MAPS_URL, IKLAN_WA_DISPLAY, type KodeHalaman } from "@/lib/iklan";
import styles from "./ad-katalog.module.css";

/* eslint-disable @next/next/no-img-element -- WebP sudah dikompres tim iklan, foto pabrik langsung dari storage */

export type AdKatalogProps = {
  kode: KodeHalaman;
  /** Kalimat pembuka pesan WhatsApp, tanpa kode halaman. */
  pesan: string;
  /** Nada warna & posisi foto hero. */
  tema: "parfum" | "skincare";
  /** Yang dipilih pengunjung: "aroma" atau "produk". */
  objek: string;
  hero: { eyebrow: string; judul: string; sub: string; foto: StaticImageData; alt: string };
  harga: { kategori: ReactNode; pilihan: readonly PilihanHarga[] };
  whiteLabel: string;
  custom: { isi: string; syarat: string };
  sampel: { judul: ReactNode; isi: string; foto: StaticImageData; alt: string };
};

const JUMLAH_ORDER = [
  "500 pcs (White Label)",
  "1.000 pcs",
  "1.001 sampai 3.000 pcs",
  "Lebih dari 3.000 pcs",
  "Belum tahu",
] as const;

/**
 * Halaman iklan versi katalog (desain V3 tim iklan, 26 Des 2026) untuk /maklon-parfum dan
 * /maklon-skincare. Warna & hurufnya berdiri sendiri, tidak ikut pengaturan admin.
 * Tracking dan formulir tetap memakai `WaLink` & `AdLeadForm` yang sama dengan halaman iklan lain.
 */
export function AdKatalog({
  kode,
  pesan,
  tema,
  objek,
  hero,
  harga,
  whiteLabel,
  custom,
  sampel,
}: AdKatalogProps) {
  const wa = { kode, pesan };
  const ajakan = `Tanya harga & pilihan ${objek}`;

  return (
    <div className={`${styles.shell} ${styles[tema]}`}>
      <a className="skip-to-main" href="#main-content">
        Langsung ke isi
      </a>

      <div className={styles.page}>
        <header className={styles.header}>
          <Link href="/" prefetch={false}>
            <img src={logo.src} alt="Ellavera Beauty" width={logo.width} height={logo.height} />
          </Link>
          <WaLink {...wa} posisi="header" className={styles.cta}>
            WhatsApp
          </WaLink>
        </header>

        <main id="main-content">
          <section className={styles.hero}>
            <img
              className={styles.heroFoto}
              src={hero.foto.src}
              alt={hero.alt}
              width={hero.foto.width}
              height={hero.foto.height}
              fetchPriority="high"
            />
            <div className={styles.heroTeks}>
              <p className={styles.eyebrow}>{hero.eyebrow}</p>
              <h1>
                Bikin brand <i>{hero.judul}</i>
              </h1>
              <p className={styles.heroSub}>{hero.sub}</p>
            </div>
            <WaLink {...wa} posisi="hero" className={styles.cta}>
              {ajakan}
            </WaLink>
          </section>

          <div className={styles.offer}>
            <div>
              <p>White label</p>
              <b>Mulai 500 pcs</b>
              <span>per varian</span>
            </div>
            <div>
              <p>Khusus white label</p>
              <b>Free BPOM</b>
              <span>kemasan primer + stiker</span>
            </div>
          </div>

          <section className={`${styles.section} ${styles.prices}`}>
            <p className={styles.eyebrow}>White label&ensp;/&ensp;{harga.kategori}</p>
            <h2>
              Berapa biaya <i>produksinya?</i>
            </h2>
            <p className={styles.lead}>Pilih satu {objek} untuk melihat biaya 500 pcs.</p>
            <HitungBiaya pilihan={harga.pilihan} />
            <p className={styles.note}>
              Termasuk produk, kemasan primer, stiker standar dan BPOM. Belum termasuk dus luar, PPN dan
              pengiriman.
            </p>
          </section>

          <section className={styles.section}>
            <p className={styles.eyebrow}>01 / Pilih cara produksi</p>
            <h2>
              Mau mulai <i>dari mana?</i>
            </h2>
            <article className={styles.cara}>
              <div>
                <h3>White Label</h3>
                <span>Mulai 500 pcs</span>
              </div>
              <p>{whiteLabel}</p>
            </article>
            <article className={`${styles.cara} ${styles.custom}`}>
              <div>
                <h3>Maklon Custom</h3>
                <span>Mulai 1.000 pcs*</span>
              </div>
              <p>{custom.isi}</p>
              <p>Sampel Rp250.000 per produk, termasuk 2 kali revisi.</p>
              <p className={styles.note}>{custom.syarat}</p>
            </article>
            <p className={styles.note}>Semua harga belum termasuk PPN.</p>
          </section>

          <section className={styles.sample}>
            <div>
              <p className={styles.eyebrow}>02 / Sampel white label</p>
              <h2>{sampel.judul}</h2>
              <p>{sampel.isi}</p>
              <p className={styles.note}>Ilustrasi kemasan sampel. Kemasan aktual dapat berbeda.</p>
            </div>
            <img
              src={sampel.foto.src}
              alt={sampel.alt}
              width={sampel.foto.width}
              height={sampel.foto.height}
              loading="lazy"
            />
          </section>

          <section className={`${styles.section} ${styles.factory}`}>
            <p className={styles.eyebrow}>03 / Pabrik Ellavera</p>
            <h2>
              Kunjungi pabrik kami di <i>Gunung Sindur, Bogor.</i>
            </h2>
            <img src={IKLAN_FOTO.pabrik} alt="Pabrik Ellavera Beauty" width={1280} height={960} loading="lazy" />
            <p>
              Diskusikan pilihan {objek} dan kemasan langsung dengan tim kami di pabrik bersertifikat CPKB Grade A.
            </p>
            <a className={styles.link} href={IKLAN_MAPS_URL} target="_blank" rel="noopener">
              Lihat lokasi di Google Maps <span aria-hidden="true">↗&#xFE0E;</span>
            </a>
            <WaLink {...wa} posisi="form-samping" className={styles.cta}>
              Konsultasi gratis via WhatsApp
            </WaLink>
          </section>

          <section id="form" className={`${styles.section} ${styles.form}`}>
            <h2>Ceritakan rencana brand Anda</h2>
            <p className={styles.lead}>
              Isi singkat di sini, lalu pesan Anda terkirim lewat WhatsApp ke tim kami. Konsultasi gratis.
            </p>
            <AdLeadForm {...wa} jumlahOptions={JUMLAH_ORDER}>
              <WaIcon />
              Kirim lewat WhatsApp
            </AdLeadForm>
          </section>
        </main>

        <footer className={styles.footer}>
          <p>
            <strong>Ellavera Beauty</strong>
            <br />
            PT Mandiri Inovasi Bersama (Divisi Kosmetik)
            <br />
            Gunung Sindur, Bogor
          </p>
          <p>
            WhatsApp:{" "}
            <WaLink {...wa} posisi="footer" className={styles.link}>
              {IKLAN_WA_DISPLAY}
            </WaLink>
            <br />
            <Link href="/" prefetch={false} className={styles.link}>
              ellavera.id
            </Link>
          </p>
        </footer>
      </div>

      <BarHp>
        <WaLink {...wa} posisi="bar-hp" className={styles.cta}>
          {ajakan}
        </WaLink>
      </BarHp>
    </div>
  );
}

import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SectionType } from "@prisma/client";
import logo from "@/assets/home-v10/logo.png";
import { Menu } from "@/components/home-v10/menu";
import { LeadForm } from "@/components/lead-form";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { DEFAULT_PRICELIST_LABEL, DEFAULT_PRICELIST_URL, toWhatsAppHref } from "@/lib/contact-links";
import { getLandingData } from "@/lib/data";
import { parseLeadFormFieldsJson } from "@/lib/lead-form-config";
import { firstValue } from "@/lib/section-content";
import styles from "./home-v10.module.css";

const dmSans = localFont({
  src: [
    { path: "../../assets/home-v10/dm-regular.woff2", weight: "400" },
    { path: "../../assets/home-v10/dm-bold.woff2", weight: "700" },
  ],
  variable: "--font-dm",
  display: "swap",
});

const cormorant = localFont({
  src: [
    { path: "../../assets/home-v10/cg-bold.woff2", weight: "700", style: "normal" },
    { path: "../../assets/home-v10/cg-italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-cg",
  display: "swap",
});

const PESAN_WA =
  "Halo Ellavera, saya ingin berkonsultasi tentang produk, jumlah produksi dan pilihan sampel untuk merek saya.";

const KATEGORI = [
  { nama: "Parfum", isi: ["Eau de parfum", "Extrait de parfum"] },
  { nama: "Skincare", isi: ["Serum, toner", "dan pelembap"] },
  { nama: "Dekoratif", isi: ["Lip cream, lip tint", "dan cushion"] },
  { nama: "Body care", isi: ["Body lotion"] },
];

const LANGKAH = [
  { judul: "Konsultasi", isi: "Ceritakan produk, calon pembeli, dan anggaran awal Anda." },
  { judul: "Coba sampel", isi: "Uji aroma atau tekstur sebelum menentukan formula." },
  { judul: "Sepakati biaya", isi: "Tinjau harga, jumlah produksi, dan desain kemasan." },
  {
    judul: "Produksi",
    isi: "Kami mengurus notifikasi BPOM, produksi, pemeriksaan mutu, dan pengiriman.",
  },
];

const FAQ = [
  {
    q: "Bisakah saya melihat katalog lengkap?",
    a: "Bisa. Minta katalog lengkap melalui WhatsApp atau ceritakan anggaran dan target pembeli Anda agar kami bisa menyarankan 3–5 pilihan awal.",
  },
  {
    q: "Apakah bisa mencoba sampel dulu?",
    a: "Bisa. Sampel White Label Rp50.000 untuk satu produk skincare atau lima sampel parfum masing-masing 5 ml.",
  },
  {
    q: "Berapa biaya sampel Custom?",
    a: "Rp250.000 termasuk dua kali revisi dan dua sampel per pengiriman.",
  },
  {
    q: "Berapa lama proses maklon?",
    a: "Jadwal bergantung pada formula, persetujuan sampel, kemasan dan legalitas. Tim kami dapat memberikan estimasi setelah kebutuhan Anda jelas.",
  },
];

/**
 * Tombol yang hanya menggulir ke tombol WhatsApp di footer. Sengaja tanpa `data-track`:
 * satu-satunya konversi WhatsApp di halaman ini adalah klik #konsultasi (permintaan marketing).
 */
function JumpLink({ dari, className, children }: { dari: string; className: string; children: ReactNode }) {
  return (
    <a href="#konsultasi" data-jump={dari} className={className}>
      {children}
    </a>
  );
}

/**
 * Halaman utama, desain V10.2 dari tim marketing (29 Des 2026). Teks penawaran ditulis di sini;
 * dari admin hanya kontak, pricelist, dan field formulir. Section CMS yang lain masih dipakai
 * `HomeView` (/maklon-kosmetik).
 */
export async function HomeV10() {
  const { settings, sections } = await getLandingData();
  const heroContents = sections.find((s) => s.type === SectionType.HERO)?.contents ?? [];
  // Isi link dengan "-" di admin untuk menyembunyikan tombol pricelist.
  const pricelistUrl = firstValue(heroContents, "cta_pricelist_url", DEFAULT_PRICELIST_URL).trim();
  const pricelistLabel =
    firstValue(heroContents, "cta_pricelist_label").trim() || DEFAULT_PRICELIST_LABEL;

  return (
    <div className={`${dmSans.variable} ${cormorant.variable} ${styles.page}`}>
      <a className="skip-to-main" href="#main-content">
        Langsung ke isi
      </a>

      <header className={styles.header}>
        {/* eslint-disable-next-line @next/next/no-img-element -- logo kecil, tidak perlu dioptimasi */}
        <img src={logo.src} alt="Ellavera Beauty" width={logo.width} height={logo.height} />
        <Menu>
          <JumpLink dari="header" className={styles.cta}>
            Konsultasi
          </JumpLink>
        </Menu>
      </header>

      <main id="main-content">
        <div id="hero" className={styles.hero}>
          <div className={styles.lead}>
            <small>Pabrik maklon · Bogor</small>
            <h1>
              Maklon
              <br />
              <em>kosmetik</em> <span>merek Anda.</span>
            </h1>
          </div>
          <p>
            <b>White Label mulai 500 pcs per varian.</b>
            <br />
            Parfum, skincare, kosmetik dekoratif, dan body care. Kami bantu dari pemilihan formula hingga
            pengurusan BPOM.
          </p>
          <div className={styles.row}>
            <JumpLink dari="hero" className={styles.cta}>
              Konsultasi gratis
            </JumpLink>
            <a className={styles.link} href="#layanan" data-track="hero_cta_secondary">
              Lihat layanan
            </a>
          </div>
        </div>

        <div className={styles.proof}>
          CPKB Grade A<i aria-hidden="true">✦</i>Pengurusan BPOM<i aria-hidden="true">✦</i>Sampel produk
        </div>

        <section className={styles.categories}>
          <small>Pilihan produk maklon</small>
          <div className={styles.types}>
            {KATEGORI.map((k) => (
              <div key={k.nama}>
                {k.nama}
                <p>
                  {k.isi[0]}
                  {k.isi[1] ? (
                    <>
                      <br />
                      {k.isi[1]}
                    </>
                  ) : null}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="layanan">
          {/* Alias tautan lama dari desain sebelumnya. */}
          <span id="services" />
          <div className={styles.title}>
            <small>Layanan maklon</small>
            <h2>
              Dua cara <em>memulai.</em>
            </h2>
          </div>
          <div className={styles.pair}>
            <article>
              <div className={styles.art} />
              <h3>White Label</h3>
              <b>Mulai 500 pcs per varian</b>
              <p>
                Pilih formula skincare atau aroma parfum yang tersedia. Harga sudah termasuk pengurusan BPOM,
                kemasan primer dan stiker standar. Dus luar terpisah.
              </p>
              <JumpLink dari="white-label" className={styles.link}>
                Sampel Rp50.000
              </JumpLink>
              <JumpLink dari="moq" className={styles.note}>
                500 pcs masih terlalu banyak? <u>Konsultasikan jumlah produksi dengan kami.</u>
              </JumpLink>
            </article>
            <article>
              <div className={styles.art} />
              <h3>Custom</h3>
              <b>Mulai 1.000 pcs sesuai ketentuan</b>
              <p>
                Kembangkan formula bersama tim R&amp;D Ellavera. Pilih bahan aktif, tekstur, dan aroma. Pilihan
                kemasan mengikuti jumlah pesanan dan ketersediaan.
              </p>
              <JumpLink dari="custom" className={styles.link}>
                Sampel Rp250.000
              </JumpLink>
              <p className={styles.note}>Kemasan pada foto hanya sebagai ilustrasi.</p>
            </article>
          </div>
        </section>

        <section className={styles.frag}>
          <small>Koleksi parfum · White Label</small>
          <h2>
            Temukan aroma
            <br />
            <em>khas merek Anda.</em>
          </h2>
          <p>
            Ceritakan siapa calon pembeli Anda dan berapa anggarannya. Kami bantu pilih 3–5 aroma untuk dicoba.
          </p>
          <div>
            <b>Rp50.000</b> · 5 sampel × 5 ml
          </div>
          <JumpLink dari="parfum" className={styles.cta}>
            Tanya sampel parfum
          </JumpLink>
        </section>

        <section className={styles.lab}>
          <small>R&amp;D Ellavera · Bogor</small>
          <h2>
            Di balik <em>setiap sampel.</em>
          </h2>
          <p>
            Di pabrik kami yang bersertifikat CPKB Golongan A, tim R&amp;D mengembangkan sediaan cair dan semi
            padat. Anda bisa mencoba aroma dan tekstur sampel sebelum menyetujui produksi.
          </p>
        </section>
        <div className={styles.samples} />

        <section id="proses" className={styles.process}>
          <span id="process" />
          <small>Proses maklon</small>
          <h2>
            Dari ide hingga <em>siap dipasarkan.</em>
          </h2>
          <div className={styles.steps}>
            {LANGKAH.map((l, i) => (
              <div key={l.judul}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <b>{l.judul}</b>
                <p>{l.isi}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="faq" className={styles.faq}>
          <div>
            <small>FAQ</small>
            <h2>
              Pertanyaan <em>umum.</em>
            </h2>
          </div>
          <div>
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Tidak ada di preview V10.2: panduan pemasangannya meminta formulir & kanal lama dipertahankan. */}
        <section id="contact" className={styles.contact}>
          <div>
            <small>Kontak</small>
            <h2>
              Kirim <em>brief.</em>
            </h2>
            <p>Isi form singkat ini. Tim kami biasanya merespons dalam 1 hari kerja.</p>
            {settings.locationAddress ? (
              <p className={styles.address}>{settings.locationAddress}</p>
            ) : null}
            <ul>
              {settings.mapsUrl ? (
                <li>
                  <a
                    className={styles.link}
                    href={settings.mapsUrl}
                    data-track="maps"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Buka di Maps
                  </a>
                </li>
              ) : null}
              {pricelistUrl && pricelistUrl !== "-" ? (
                <li>
                  <a
                    className={styles.link}
                    href={pricelistUrl}
                    data-track="pricelist"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {pricelistLabel}
                  </a>
                </li>
              ) : null}
              {settings.contactEmail ? (
                <li>
                  <a className={styles.link} href={`mailto:${settings.contactEmail}`} data-track="email_contact">
                    {settings.contactEmail}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
          <div className={styles.form}>
            <LeadForm fields={parseLeadFormFieldsJson(settings.leadFormFieldsJson)} />
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div>
          <h2>Konsultasi gratis</h2>
          <p>Sebutkan jenis produk dan anggaran Anda saat menghubungi kami.</p>
        </div>
        {settings.contactWhatsapp ? (
          <WhatsAppLink
            id="konsultasi"
            className={styles.cta}
            href={`${toWhatsAppHref(settings.contactWhatsapp)}?text=${encodeURIComponent(PESAN_WA)}`}
          >
            Chat via WhatsApp
          </WhatsAppLink>
        ) : null}
      </footer>
      <div className={styles.end}>ELLAVERA BEAUTY{"\u3000·\u3000"}GUNUNG SINDUR, BOGOR</div>
    </div>
  );
}

import { AdBlock, AdCols, AdPage, AdSection, AdSubTitle, Proof, Ticks } from "@/components/iklan/ad-page";
import { IKLAN_FOTO, adMetadata } from "@/lib/iklan";

export const metadata = adMetadata({
  slug: "maklon-parfum",
  title: "Maklon Parfum & Parfum White Label Mulai 200 Botol | Ellavera Beauty, Bogor",
  description:
    "Bikin parfum dengan aroma sendiri, boleh bawa aroma acuan. Minimal 1.000 pcs per aroma, BPOM didampingi atas nama brand Anda. Pabrik di Gunung Sindur, Bogor.",
  image: IKLAN_FOTO.pengisian,
});

export default function MaklonParfumPage() {
  return (
    <AdPage
      kode="G-MP"
      layanan="maklon parfum"
      hero={{
        title: "Maklon parfum dengan aroma khas brand Anda",
        sub: "Ceritakan aroma yang Anda mau atau bawa parfum acuan, kami racik sampai cocok. Diproduksi di pabrik kami sendiri di Gunung Sindur, Bogor, minimal 1.000 pcs per aroma. Belum siap 1.000 pcs? Ada parfum white label: 24 aroma siap pakai, mulai 200 botol, BPOM gratis atas nama brand Anda.",
        photo: { src: IKLAN_FOTO.pengisian, alt: "Proses pengisian di pabrik Ellavera Beauty" },
      }}
      /* Kotak kedua, tampil setelah kotak maklon aroma sendiri. Tombolnya tetap WhatsApp
         berkode G-MP (permintaan tim iklan): jangan diarahkan ke /parfum-white-label.
         "200 botol" & "BPOM gratis" hanya untuk white label. */
      slipKedua={{
        title: "Parfum white label",
        rows: [
          { label: "Aroma", value: "Pilih dari 24 aroma siap pakai" },
          { label: "Jumlah", value: "Mulai 200 botol per aroma" },
          { label: "BPOM", value: "Gratis, atas nama brand Anda (khusus white label)" },
        ],
        total: {
          label: "Harga",
          value: "Mulai Rp32.000 per botol EDP 30 mL untuk 200 botol (modal mulai Rp6.400.000 per aroma)",
          text: true,
        },
        cta: "Tanya parfum white label",
      }}
      slip={{
        title: "Maklon parfum aroma sendiri",
        rows: [
          { label: "Aroma", value: "Diracik sesuai keinginan, boleh bawa acuan" },
          { label: "Minimal order", value: "1.000 pcs per aroma" },
          { label: "BPOM", value: "Didampingi, atas nama brand Anda" },
        ],
        total: { label: "Harga", value: "Lewat quotation setelah sampel disetujui", text: true },
        keterangan: "Sampel custom Rp250.000 per produk, sudah termasuk 2 kali revisi.",
        note: "Semua harga belum termasuk PPN.",
      }}
      alur="custom"
      faq={[
        {
          q: "Bisa order di bawah 1.000 pcs?",
          a: "Untuk aroma custom, minimal 1.000 pcs per aroma. Kalau mau mulai lebih kecil, pilih parfum white label dengan 24 aroma siap pakai, mulai 200 botol.",
        },
        {
          q: "Berapa harganya?",
          a: "Tergantung aroma, konsentrasi, dan botol yang dipilih. Harga dikirim lewat quotation setelah sampel disetujui, belum termasuk PPN.",
        },
        {
          q: "Berapa biaya sampel?",
          a: "Sampel custom Rp250.000 per produk, sudah termasuk 2 kali revisi. Untuk parfum white label, sampel Rp50.000 per aroma.",
        },
        {
          q: "BPOM-nya atas nama siapa?",
          a: "Atas nama brand Anda. Kami dampingi prosesnya, termasuk pendaftaran merek.",
        },
        {
          q: "Boleh datang ke pabrik?",
          a: "Boleh. Pabrik kami di Gunung Sindur, Bogor. Kabari dulu lewat WhatsApp supaya kami siapkan jadwalnya.",
        },
      ]}
      jumlahOptions={["1.000 pcs", "1.000 sampai 3.000 pcs", "Lebih dari 3.000 pcs", "Belum tahu"]}
    >
      <AdSection>
        <AdCols>
          <AdBlock title="Yang kami kerjakan untuk Anda">
            <Ticks
              items={[
                "Meracik aroma dari cerita atau parfum acuan yang Anda bawa",
                "Membantu memilih botol dan kemasan",
                "Mendampingi pendaftaran BPOM dan merek (HAKI) atas nama brand Anda",
                "Produksi dan pengecekan mutu di pabrik kami sendiri",
              ]}
            />
            <Proof>
              Contoh hasil pabrik kami: parfum <em>Secret of Buton</em> dari Archipelago Scent, brand parfum
              milik kami sendiri.
            </Proof>
          </AdBlock>
          <AdBlock title="Cocok untuk siapa">
            <Ticks
              items={[
                "Pebisnis parfum yang mau aroma khas yang tidak dimiliki brand lain",
                "Pemilik brand yang sudah jalan dan mau pindah atau tambah pabrik",
                "Klinik, salon, MUA, atau influencer yang mau parfum atas nama sendiri",
              ]}
            />
            <AdSubTitle>Kurang cocok kalau Anda</AdSubTitle>
            <Ticks
              no
              items={[
                "Beli parfum satuan untuk dipakai sendiri",
                "Mencari bibit parfum atau refill",
              ]}
            />
          </AdBlock>
        </AdCols>
      </AdSection>
    </AdPage>
  );
}

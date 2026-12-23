import Link from "next/link";
import { AdBlock, AdCols, AdPage, AdSection, AdSubTitle, Proof, Ticks } from "@/components/iklan/ad-page";
import { IKLAN_FOTO, adMetadata } from "@/lib/iklan";

export const metadata = adMetadata({
  slug: "maklon-parfum",
  title: "Bikin Brand Parfum Sendiri, Maklon Parfum di Bogor | Ellavera Beauty",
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
        title: "Bikin brand parfum sendiri, mulai dari aroma yang Anda suka",
        sub: "Punya parfum acuan? Bawa ke kami, kami carikan aroma yang mendekati. Diproduksi di pabrik kami sendiri di Gunung Sindur, Bogor, minimal 1.000 pcs per aroma. Cocok untuk Anda yang baru mulai.",
        photo: { src: IKLAN_FOTO.pengisian, alt: "Proses pengisian di pabrik Ellavera Beauty" },
      }}
      slip={{
        title: "Maklon parfum merek sendiri",
        rows: [
          { label: "Aroma", value: "Dipilih dari parfum acuan yang Anda bawa" },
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
        {
          q: "Bisa bikin aroma yang benar-benar unik?",
          a: "Bisa, tapi minimal ordernya lebih besar karena bibitnya dibuat khusus. Ceritakan kebutuhan Anda lewat WhatsApp.",
        },
      ]}
      jumlahOptions={["1.000 pcs", "1.000 sampai 3.000 pcs", "Lebih dari 3.000 pcs", "Belum tahu"]}
    >
      <AdSection>
        <AdCols>
          <AdBlock title="Yang kami kerjakan untuk Anda">
            <Ticks
              items={[
                "Mencarikan aroma yang mendekati parfum acuan Anda",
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
                "Pemula yang mau punya brand parfum sendiri",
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
                <>
                  Order di bawah 1.000 pcs. Untuk itu ada <Link href="/parfum-white-label">parfum white label</Link>{" "}
                  mulai 200 botol.
                </>,
              ]}
            />
          </AdBlock>
        </AdCols>
      </AdSection>
    </AdPage>
  );
}

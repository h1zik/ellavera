import model from "@/assets/iklan/parfum/model.webp";
import sampel from "@/assets/iklan/parfum/sample.webp";
import { AdKatalog } from "@/components/iklan/ad-katalog";
import { IKLAN_FOTO, adMetadata } from "@/lib/iklan";

export const metadata = adMetadata({
  slug: "maklon-parfum",
  title: "Bikin Brand Parfum Sendiri | Ellavera Beauty Bogor",
  description:
    "Bikin brand parfum sendiri di pabrik CPKB Grade A, Gunung Sindur, Bogor. White label mulai 500 pcs per varian, Free BPOM. Maklon custom mulai 1.000 pcs per aroma.",
  image: IKLAN_FOTO.pengisian,
});

export default function MaklonParfumPage() {
  return (
    <AdKatalog
      kode="G-MP"
      pesan="Halo Ellavera, saya mau tanya harga dan pilihan aroma parfum."
      tema="parfum"
      objek="aroma"
      hero={{
        eyebrow: "Maklon parfum / Bogor",
        judul: "parfum sendiri",
        sub: "Pilih aroma untuk merek Anda. Cek biaya produksi 500 botol.",
        foto: model,
        alt: "Contoh dua botol parfum dengan label merek sendiri",
      }}
      harga={{
        kategori: (
          <>
            Eau de Parfum 30 <span className="normal-case">mL</span>
          </>
        ),
        pilihan: [
          { nama: "Coastal Sage", detail: "Sage · mineral · kayu", harga: 27500 },
          { nama: "Pistachio Veil", detail: "Pistachio · manis · lembut", harga: 28500 },
          { nama: "Indigo Cedar", detail: "Kayu · aromatik · sitrus", harga: 31000 },
        ],
      }}
      whiteLabel="Pilih aroma dari koleksi Ellavera, lalu gunakan merek Anda sendiri. Harga sudah termasuk botol dan stiker standar, belum termasuk dus luar."
      custom={{
        isi: "Bawa contoh parfum yang Anda suka. Kami carikan aroma yang mendekati.",
        syarat: "*Per aroma. Syarat dan ketentuan berlaku.",
      }}
      sampel={{
        judul: (
          <>
            Coba 5 aroma <i>dulu.</i>
          </>
        ),
        isi: "Rp50.000 untuk 5 vial @5 ml, belum termasuk PPN. Bandingkan aromanya sebelum memilih untuk brand Anda.",
        foto: sampel,
        alt: "Ilustrasi lima vial parfum",
      }}
    />
  );
}

import model from "@/assets/iklan/skincare/model.webp";
import sampel from "@/assets/iklan/skincare/sample.webp";
import { AdKatalog } from "@/components/iklan/ad-katalog";
import { IKLAN_FOTO, adMetadata } from "@/lib/iklan";

export const metadata = adMetadata({
  slug: "maklon-skincare",
  title: "Bikin Brand Skincare Sendiri | Ellavera Beauty Bogor",
  description:
    "Bikin brand skincare sendiri di pabrik CPKB Grade A, Gunung Sindur, Bogor. White label mulai 500 pcs per varian, Free BPOM. Maklon custom mulai 1.000 pcs per produk.",
  image: IKLAN_FOTO.pabrik,
});

export default function MaklonSkincarePage() {
  return (
    <AdKatalog
      kode="G-MS"
      pesan="Halo Ellavera, saya mau tanya harga dan pilihan produk skincare."
      tema="skincare"
      objek="produk"
      hero={{
        eyebrow: "Maklon skincare / Bogor",
        judul: "skincare sendiri",
        sub: "Pilih produk untuk merek Anda. Cek biaya produksi 500 pcs.",
        foto: model,
        alt: "Contoh serum dan krim dengan label merek sendiri",
      }}
      harga={{
        kategori: "Face care",
        pilihan: [
          { nama: "Micellar Cleansing Water", detail: "100 mL", harga: 21500 },
          { nama: "Gentle Daily Gel Cleanser", detail: "100 mL", harga: 26000 },
          { nama: "Clear Balance 2% BHA Cleanser", detail: "100 mL", harga: 29500 },
        ],
      }}
      whiteLabel="Pilih produk dari koleksi Ellavera, lalu gunakan merek Anda sendiri. Harga sudah termasuk kemasan primer dan stiker standar, belum termasuk dus luar."
      custom={{
        isi: "Diskusikan tekstur, bahan aktif dan kemasan untuk formula Anda.",
        syarat: "*Per produk. Syarat dan ketentuan berlaku.",
      }}
      sampel={{
        judul: (
          <>
            Coba sampel <i>dulu.</i>
          </>
        ),
        isi: "Rp50.000 untuk 1 produk, belum termasuk PPN. Kenali tekstur dan rasanya di kulit sebelum memesan.",
        foto: sampel,
        alt: "Ilustrasi satu sampel skincare",
      }}
    />
  );
}

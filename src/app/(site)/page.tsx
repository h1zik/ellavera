import type { Metadata } from "next";
import { HomeV10 } from "@/components/home-v10/home-v10";

const title = "Maklon Kosmetik, Parfum dan Skincare di Bogor | Ellavera Beauty";
const description =
  "Buat merek parfum, skincare, kosmetik dekoratif atau body care bersama Ellavera Beauty di Bogor. White Label mulai 500 pcs per varian. Konsultasikan sampel Anda.";

/** Sepasang dengan teks desain V10.2 — menimpa judul & deskripsi SEO dari admin khusus halaman ini. */
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://ellavera.id/" },
  openGraph: { title, description, type: "website", locale: "id_ID", siteName: "Ellavera" },
};

export default function Home() {
  return <HomeV10 />;
}

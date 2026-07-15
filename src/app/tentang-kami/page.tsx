import { getSession } from "@/lib/auth";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default async function TentangKamiPage() {
  const session = await getSession();

  return (
    <>
      <Navbar session={session} />
      <div className="max-w-4xl mx-auto px-8 py-12">
        <div className="card p-8 md:p-12">
          <h1 className="font-display font-bold text-4xl mb-6 text-[var(--color-text-primary)] tracking-wide">
            Tentang RevZone
          </h1>

          <div className="text-[var(--color-text-secondary)] leading-relaxed text-base">
            <p className="mb-4">
              Selamat datang di <strong className="text-[var(--color-text-primary)]">RevZone</strong> — platform berita dan artikel otomotif terkemuka yang didedikasikan untuk para pecinta mesin dan kecepatan di Indonesia.
            </p>

            <h2 className="font-display font-bold text-2xl text-[var(--color-text-primary)] mt-8 mb-4 tracking-wide">Visi Kami</h2>
            <p className="mb-4">
              Menjadi sumber informasi terpercaya nomor satu di Indonesia untuk ulasan mendalam, berita terkini, dan panduan lengkap seputar dunia otomotif — baik roda dua maupun roda empat.
            </p>

            <h2 className="font-display font-bold text-2xl text-[var(--color-text-primary)] mt-8 mb-4 tracking-wide">Misi Kami</h2>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Menyajikan konten otomotif berkualitas tinggi yang informatif dan menghibur</li>
              <li>Membangun komunitas pecinta otomotif yang solid dan saling mendukung</li>
              <li>Menjadi jembatan antara produsen otomotif dengan konsumen Indonesia</li>
              <li>Mengedukasi masyarakat tentang perkembangan teknologi otomotif terkini</li>
            </ul>

            <h2 className="font-display font-bold text-2xl text-[var(--color-text-primary)] mt-8 mb-4 tracking-wide">Apa yang Kami Tawarkan</h2>
            <p className="mb-4">
              Di RevZone, Anda akan menemukan berbagai konten menarik, mulai dari review motor dan mobil terbaru, tips perawatan kendaraan, berita industri otomotif, hingga artikel mendalam tentang teknologi dan inovasi terbaru di dunia otomotif.
            </p>
            <p className="mb-4">
              Tim kami terdiri dari para penulis dan kontributor yang memiliki passion tinggi di bidang otomotif, memastikan setiap artikel yang kami publikasikan akurat, terkini, dan bermanfaat bagi pembaca.
            </p>

            <div className="bg-[var(--color-hero-bg)] text-[var(--color-hero-text)] p-8 rounded-[18px] mt-8">
              <h3 className="font-display font-bold text-xl mb-4 tracking-wide">Bergabung dengan Kami</h3>
              <p className="opacity-80 mb-4 text-sm">
                Apakah Anda memiliki passion di dunia otomotif? Ingin berbagi pengetahuan dan pengalaman Anda? Bergabunglah sebagai penulis di RevZone!
              </p>
              <Link
                href="/register"
                className="btn-primary text-sm"
              >
                <i className="bi bi-person-plus"></i>
                Daftar Sekarang
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

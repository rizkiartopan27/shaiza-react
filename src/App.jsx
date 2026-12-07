import "./App.css";

// Ganti dengan nomor WhatsApp tokomu. Format: 62 lalu nomor tanpa angka 0 di depan.
// Contoh: 0812-3456-7890 ditulis "6281234567890"
const NOMOR_WA = "6289655898993";

// Data produk. Harga di bawah ini hanya contoh, ganti dengan harga asli.
// Untuk memasang foto: taruh file gambar di folder public/foto,
// lalu isi, misalnya, foto: "/foto/pashmina.jpg"
const daftarProduk = [
  { id: 1, nama: "Hijab Pashimina", harga: 45000, foto: "" },
  { id: 2, nama: "Hijab Segi Empat", harga: 35000, foto: "" },
  { id: 3, nama: "Hijab Instan/Bergo", harga: 40000, foto: "" },
  { id: 4, nama: "Hijab Khimar/Syar'i", harga: 60000, foto: "" },
  { id: 5, nama: "Hijab Sport", harga: 50000, foto: "" },
];

// Membuat link WhatsApp dengan pesan otomatis.
// encodeURIComponent mengubah teks agar aman dipakai di dalam link.
function linkWhatsApp(pesan) {
  return `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`;
}

function Header() {
  return (
    <header>
      <h1>Shaiza By.Phi</h1>
      <p>Pilih hijab favoritmu, pesan langsung lewat WhatsApp.</p>
    </header>
  );
}

// Props: nama, harga, dan foto dikirim dari DaftarProduk ke setiap kartu.
function KartuProduk({ nama, harga, foto }) {
  const pesan = `Halo Shaiza By.Phi, saya mau pesan ${nama}.`;

  return (
    <article className="kartu">
      {foto ? (
        <img className="foto" src={foto} alt={nama} />
      ) : (
        <div className="foto foto-kosong">{nama.replace("Hijab ", "")}</div>
      )}
      <h3>{nama}</h3>
      <p className="harga">Rp{harga.toLocaleString("id-ID")}</p>
      <a
        className="tombol"
        href={linkWhatsApp(pesan)}
        target="_blank"
        rel="noopener noreferrer"
      >
        Pesan via WhatsApp
      </a>
    </article>
  );
}

function DaftarProduk() {
  return (
    <section>
      <h2>Produk Kami</h2>
      <div className="daftar">
        {daftarProduk.map((item) => (
          <KartuProduk
            key={item.id}
            nama={item.nama}
            harga={item.harga}
            foto={item.foto}
          />
        ))}
      </div>
    </section>
  );
}

function Kontak() {
  return (
    <section className="kontak">
      <p>Mau tanya-tanya dulu soal bahan atau warna?</p>
      <a
        className="tombol"
        href={linkWhatsApp("Halo Shaiza By.Phi, saya mau tanya produknya.")}
        target="_blank"
        rel="noopener noreferrer"
      >
        Tanya via WhatsApp
      </a>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <DaftarProduk />
      <Kontak />
    </>
  );
}
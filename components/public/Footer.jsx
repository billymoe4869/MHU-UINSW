import Link from "next/link";
import Logo from "./Logo";
import {
  IoCallOutline,
  IoLocationOutline,
  IoMailOutline,
} from "react-icons/io5";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__main">
          <section className="site-footer__brand" aria-labelledby="footer-brand">
            <div className="site-footer__identity">
              <Link
                href="/"
                className="site-footer__mark"
                aria-label="HMPS MHU UINSW, beranda"
              >
                <Logo />
              </Link>
              <div>
                <h2 id="footer-brand" className="site-footer__name">
                  HMPS MHU
                </h2>
                <p className="site-footer__university">UIN Syekh Wasil Kediri</p>
              </div>
            </div>
            <p className="site-footer__motto">
              Being Excellent With Islamic Values
            </p>
            <p className="site-footer__description">
              Organisasi Mahasiswa Program Studi Manajemen Haji dan Umrah
            </p>
          </section>

          <nav className="site-footer__nav" aria-label="Tautan footer">
            <h2 className="site-footer__heading">Jelajahi</h2>
            <ul>
              <li><Link href="/profil">Profil</Link></li>
              <li><Link href="/berita">Berita</Link></li>
              <li><Link href="/pengumuman">Pengumuman</Link></li>
              <li><Link href="/kegiatan">Kegiatan</Link></li>
              <li><Link href="/produk">Produk</Link></li>
              <li><Link href="/kepengurusan">Kepengurusan</Link></li>
            </ul>
          </nav>

          <section className="site-footer__contact" aria-labelledby="footer-contact">
            <h2 id="footer-contact" className="site-footer__heading">
              Hubungi kami
            </h2>
            <ul>
              <li>
                <IoLocationOutline aria-hidden="true" />
                <address>Jl. Sunan Ampel, Ngronggo, Kota Kediri</address>
              </li>
              <li>
                <IoMailOutline aria-hidden="true" />
                <a href="mailto:mhu@kampus.ac.id">mhuuinkediri23@gmail.com</a>
              </li>
              <li>
                <IoCallOutline aria-hidden="true" />
                <a href="tel:+6285726756066">0857 2675 6066</a>
              </li>
            </ul>
          </section>
        </div>

        <div className="site-footer__bottom">
          <p>&copy; {currentYear} HMPS MHU UINSW. Hak cipta dilindungi.</p>
          <p>Manajemen Haji dan Umrah</p>
        </div>
      </div>
    </footer>
  );
}

import { getLatestProduct } from "@/lib/service/product";
import ProductCard from "./card/ProductCard";
import Link from "next/link";

export default async function ProductHero() {
  const produk = await getLatestProduct();

  return (
    <section className="home-products" aria-labelledby="home-products-title">
      <div className="home-section__inner">
        <div className="home-section-heading">
          <h2 id="home-products-title" className="home-section__title">
            Produk terbaru
          </h2>
          <Link href="/produk" className="home-section__link">
            Lihat semua produk
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        {produk.length > 0 ? (
          <div className="home-products__grid">
            {produk.map((item) => (
              <ProductCard key={item.id} product={item} variant="home" />
            ))}
          </div>
        ) : (
          <p className="home-empty-state">Belum ada produk untuk ditampilkan.</p>
        )}
      </div>
    </section>
  );
}

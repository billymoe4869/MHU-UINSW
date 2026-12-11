import Link from "next/link";
import Image from "next/image";

export default function ProductCard({ product, variant }) {
  const isHome = variant === "home";
  const formattedPrice = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(product.price);

  return (
    <Link
      href={`/produk/${product.slug}`}
      className={isHome ? "home-product-card-link" : undefined}
    >
      <article
        className={
          isHome
            ? "home-product-card"
            : "bg-white rounded-lg overflow-hidden border border-stone-200 hover:shadow-lg transition flex flex-col h-full"
        }
      >
        <div
          className={
            isHome
              ? "home-product-card__image"
              : "relative w-full h-40 bg-stone-100"
          }
        >
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover"
            />
          ) : (
            <div
              className={
                isHome
                  ? "home-product-card__placeholder"
                  : "w-full h-full flex items-center justify-center text-stone-400 text-sm"
              }
            >
              {!isHome && "Tidak ada gambar"}
            </div>
          )}
        </div>

        <div className={isHome ? "home-product-card__body" : "p-4"}>
          <h3
            className={
              isHome
                ? "home-card-title line-clamp-2"
                : "font-semibold text-stone-800 line-clamp-2 mb-1"
            }
          >
            {product.name}
          </h3>
          <p
            className={
              isHome
                ? "home-product-card__price"
                : "text-[#C8922B] font-bold"
            }
          >
            {formattedPrice}
          </p>
        </div>
      </article>
    </Link>
  );
}

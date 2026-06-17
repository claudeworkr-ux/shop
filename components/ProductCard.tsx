"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/types";

interface Props {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: Props) {
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.4) }}
    >
      <Link href={`/product/${product.id}`} className="group block">
        {/* Image block */}
        <div className="relative aspect-portrait overflow-hidden bg-surface mb-4">
          {/* Badges */}
          <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 pointer-events-none">
            {product.isNew && (
              <span className="bg-ink text-chalk text-[10px] px-2.5 py-1 tracking-widest uppercase font-sans">
                New
              </span>
            )}
            {product.isBestseller && !product.isNew && (
              <span className="bg-sand text-ink text-[10px] px-2.5 py-1 tracking-widest uppercase font-sans">
                Хит
              </span>
            )}
            {discount && (
              <span className="bg-red-500 text-white text-[10px] px-2.5 py-1 tracking-widest uppercase font-sans">
                -{discount}%
              </span>
            )}
          </div>

          {/* Primary image */}
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className={`object-cover transition-all duration-700 ${
              product.images[1]
                ? "group-hover:opacity-0"
                : "group-hover:scale-105"
            }`}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />

          {/* Secondary image on hover */}
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt={`${product.name} — вид 2`}
              fill
              className="object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          )}
        </div>

        {/* Info */}
        <div className="space-y-1.5">
          <h3 className="font-sans text-sm font-medium tracking-wide group-hover:text-sand transition-colors duration-200 line-clamp-1">
            {product.name}
          </h3>

          <div className="flex items-center gap-2">
            <span className="font-sans text-sm font-semibold">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="font-sans text-xs text-muted line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Color dots */}
          <div className="flex gap-1.5 pt-0.5">
            {product.colors.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-3 h-3 rounded-full border border-border/80 flex-shrink-0"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

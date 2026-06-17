"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Ruler, ChevronLeft, ChevronRight } from "lucide-react";
import productsData from "@/data/products.json";
import type { Product, ProductColor } from "@/lib/types";
import { useCart } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import ProductCard from "@/components/ProductCard";
import SizeChartModal from "@/components/SizeChartModal";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const products = productsData as Product[];
  const product = products.find((p) => p.id === id);

  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(
    product?.colors[0] ?? null
  );
  const [sizeChartOpen, setSizeChartOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  const { addItem } = useCart();

  if (!product) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center text-center px-4">
        <div>
          <p className="font-serif text-3xl mb-3 text-ink">Товар не знайдено</p>
          <Link href="/catalog" className="btn-primary">До каталогу</Link>
        </div>
      </div>
    );
  }

  const related = products.filter((p) => product.relatedIds.includes(p.id)).slice(0, 4);
  const isSneakers = product.category === "sneakers";
  const prevImg = () => setActiveImg((i) => (i === 0 ? product.images.length - 1 : i - 1));
  const nextImg = () => setActiveImg((i) => (i === product.images.length - 1 ? 0 : i + 1));
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : null;

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      document.getElementById("size-selector")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (!selectedColor) return;
    addItem(product, selectedSize, selectedColor);
    setAdded(true);
    setSizeError(false);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="pt-16 md:pt-20 pb-24 md:pb-0">
      <div className="page-container py-8 md:py-16">
        {/* Breadcrumb */}
        <nav className="flex gap-2 text-xs text-muted tracking-wide mb-8">
          <Link href="/" className="hover:text-sand transition-colors">Головна</Link>
          <span>·</span>
          <Link href="/catalog" className="hover:text-sand transition-colors">Каталог</Link>
          <span>·</span>
          <span className="text-ink truncate max-w-[200px]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 lg:gap-20">

          {/* ── Gallery ── */}
          <div className="space-y-3">
            <div className="relative aspect-portrait bg-surface overflow-hidden group">
              <Image
                src={product.images[activeImg]}
                alt={product.name}
                fill
                priority
                className="object-cover transition-opacity duration-300"
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
                {product.isNew && <span className="bg-sand text-chalk text-[10px] px-2.5 py-1 tracking-widest uppercase">New</span>}
                {product.isBestseller && <span className="bg-sand/80 text-chalk text-[10px] px-2.5 py-1 tracking-widest uppercase">Хіт</span>}
                {discount && <span className="bg-red-600 text-white text-[10px] px-2.5 py-1 tracking-widest uppercase">−{discount}%</span>}
              </div>

              {product.images.length > 1 && (
                <>
                  <button onClick={prevImg} aria-label="Попереднє фото" className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-panel/70 hover:bg-panel flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100 text-ink">
                    <ChevronLeft size={16} />
                  </button>
                  <button onClick={nextImg} aria-label="Наступне фото" className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-panel/70 hover:bg-panel flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100 text-ink">
                    <ChevronRight size={16} />
                  </button>
                </>
              )}

              {product.images.length > 1 && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 md:hidden">
                  {product.images.map((_, i) => (
                    <button key={i} onClick={() => setActiveImg(i)} className={`w-1.5 h-1.5 rounded-full transition-colors ${i === activeImg ? "bg-ink" : "bg-ink/30"}`} />
                  ))}
                </div>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="hidden md:flex gap-2">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)} className={`relative flex-shrink-0 w-20 h-24 overflow-hidden border-2 transition-colors ${activeImg === i ? "border-sand" : "border-transparent hover:border-muted"}`}>
                    <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Info ── */}
          <div className="space-y-7">
            <div>
              <h1 className="font-serif text-3xl md:text-4xl leading-tight mb-3 text-ink">{product.name}</h1>
              <div className="flex items-center gap-3">
                <p className="font-sans text-2xl font-semibold text-ink">{formatPrice(product.price)}</p>
                {product.originalPrice && (
                  <p className="font-sans text-base text-muted line-through">{formatPrice(product.originalPrice)}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sand text-sm tracking-tight">
                {"★".repeat(Math.round(product.rating))}{"☆".repeat(5 - Math.round(product.rating))}
              </span>
              <span className="text-xs text-muted">{product.rating} ({product.reviewCount} відгуків)</span>
            </div>

            {/* Color */}
            <div>
              <p className="text-xs tracking-widest uppercase text-muted mb-3">
                Колір: <span className="text-ink font-medium normal-case tracking-normal">{selectedColor?.name}</span>
              </p>
              <div className="flex gap-2.5 flex-wrap">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    title={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`w-9 h-9 rounded-full border-2 transition-all duration-200 ${selectedColor?.name === color.name ? "border-sand scale-110 shadow-md" : "border-border hover:border-muted"}`}
                    style={{ backgroundColor: color.hex }}
                    aria-label={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div id="size-selector">
              <div className="flex items-center justify-between mb-3">
                <p className={`text-xs tracking-widest uppercase ${sizeError ? "text-red-500" : "text-muted"}`}>
                  {sizeError ? "Оберіть розмір" : "Розмір"}
                </p>
                <button onClick={() => setSizeChartOpen(true)} className="flex items-center gap-1.5 text-xs text-muted underline underline-offset-2 hover:text-sand transition-colors">
                  <Ruler size={12} />
                  Таблиця розмірів
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => { setSelectedSize(size); setSizeError(false); }}
                    className={`px-3.5 h-10 text-sm border transition-colors duration-200 ${selectedSize === size ? "border-sand bg-sand text-chalk" : "border-border text-ink hover:border-sand"}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3">
              <button
                onClick={handleAddToCart}
                className={`btn-primary w-full justify-center transition-all ${added ? "!bg-sand/80" : ""}`}
              >
                <ShoppingBag size={16} />
                {added ? "Додано ✓" : "До кошика"}
              </button>
              <div className="grid grid-cols-2 gap-3">
                <a href="https://wa.me/380991234567" target="_blank" rel="noopener noreferrer" className="btn-secondary text-xs justify-center">WhatsApp</a>
                <a href="https://t.me/yourstore" target="_blank" rel="noopener noreferrer" className="btn-secondary text-xs justify-center">Telegram</a>
              </div>
            </div>

            {/* Details */}
            <div className="border-t border-border pt-6 space-y-5">
              <details className="group" open>
                <summary className="flex justify-between items-center cursor-pointer text-xs tracking-widest uppercase select-none text-ink">
                  Опис <span className="text-muted group-open:rotate-180 transition-transform">↓</span>
                </summary>
                <p className="mt-3 text-sm text-muted leading-relaxed">{product.description}</p>
              </details>

              <details className="group border-t border-border/50 pt-5">
                <summary className="flex justify-between items-center cursor-pointer text-xs tracking-widest uppercase select-none text-ink">
                  Склад та догляд <span className="text-muted group-open:rotate-180 transition-transform">↓</span>
                </summary>
                <div className="mt-3 text-sm text-muted space-y-1.5">
                  <p>{product.material}</p>
                  <p>Машинне прання 30°C · Не вибілювати · Прасувати при низькій температурі</p>
                </div>
              </details>

              <details className="group border-t border-border/50 pt-5">
                <summary className="flex justify-between items-center cursor-pointer text-xs tracking-widest uppercase select-none text-ink">
                  Доставка та повернення <span className="text-muted group-open:rotate-180 transition-transform">↓</span>
                </summary>
                <div className="mt-3 text-sm text-muted space-y-1.5">
                  <p>Доставка Новою Поштою по всій Україні: 1–3 робочих дні.</p>
                  <p>Повернення та обмін протягом 14 днів.</p>
                  <Link href="/about#delivery" className="text-sand underline underline-offset-2 hover:opacity-80 transition-opacity">
                    Докладніше про доставку →
                  </Link>
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="bg-surface">
          <div className="page-container py-16 md:py-20">
            <h2 className="font-serif text-3xl mb-10 text-ink">З цим купують</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </div>
        </section>
      )}

      {/* Sticky mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden bg-chalk/95 backdrop-blur-sm border-t border-border px-4 py-3 z-30 flex items-center gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-muted truncate">{product.name}</p>
          <p className="text-sm font-semibold text-ink">{formatPrice(product.price)}</p>
        </div>
        <button
          onClick={handleAddToCart}
          className={`flex-shrink-0 px-6 py-3 text-[11px] tracking-widest uppercase font-semibold transition-colors ${added ? "bg-sand text-chalk" : "bg-sand text-chalk hover:bg-sand/80"}`}
        >
          {added ? "✓ Додано" : "До кошика"}
        </button>
      </div>

      <SizeChartModal isOpen={sizeChartOpen} onClose={() => setSizeChartOpen(false)} type={isSneakers ? "sneakers" : "clothing"} />
    </div>
  );
}

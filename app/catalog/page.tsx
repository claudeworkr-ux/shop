"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import productsData from "@/data/products.json";
import type { Product } from "@/lib/types";

const CATEGORIES = [
  { value: "all",      label: "Всі" },
  { value: "tshirts",  label: "Футболки" },
  { value: "shorts",   label: "Шорти" },
  { value: "hoodies",  label: "Худі" },
  { value: "sneakers", label: "Кросівки" },
];

const SORT_OPTIONS = [
  { value: "popular",    label: "Популярні" },
  { value: "new",        label: "Новинки" },
  { value: "price-asc",  label: "Ціна ↑" },
  { value: "price-desc", label: "Ціна ↓" },
];

function CatalogContent() {
  const searchParams = useSearchParams();
  const [category, setCategory] = useState(searchParams.get("category") || "all");
  const [sort, setSort] = useState(searchParams.get("sort") || "popular");

  const products = productsData as Product[];

  const filtered = useMemo(() => {
    let result = [...products];
    if (category !== "all") result = result.filter((p) => p.category === category);
    switch (sort) {
      case "new":        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
      case "price-asc":  result.sort((a, b) => a.price - b.price); break;
      case "price-desc": result.sort((a, b) => b.price - a.price); break;
      default:           result.sort((a, b) => b.reviewCount - a.reviewCount);
    }
    return result;
  }, [products, category, sort]);

  const count = filtered.length;
  const countLabel =
    count === 1 ? "1 товар" : count < 5 ? `${count} товари` : `${count} товарів`;

  return (
    <div className="pt-16 md:pt-20">
      <section className="py-16 md:py-20 bg-panel">
        <div className="page-container">
          <p className="text-[10px] tracking-[0.4em] uppercase text-muted mb-4">Магазин</p>
          <h1 className="font-serif text-5xl md:text-6xl text-ink">Каталог</h1>
        </div>
      </section>

      <div className="sticky top-16 md:top-20 z-20 bg-chalk/95 backdrop-blur-sm border-b border-border">
        <div className="page-container py-3.5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex gap-1.5 overflow-x-auto pb-0.5 md:pb-0">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setCategory(cat.value)}
                  className={`flex-shrink-0 px-4 py-1.5 text-[11px] tracking-widest uppercase border transition-colors duration-200 ${
                    category === cat.value
                      ? "bg-sand text-chalk border-sand"
                      : "border-border text-muted hover:border-sand/50 hover:text-ink"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="hidden md:block text-[11px] tracking-widest uppercase border border-border px-3 py-1.5 outline-none focus:border-sand bg-surface text-ink cursor-pointer"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value} className="bg-surface text-ink">{o.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="md:hidden page-container pt-4 pb-2">
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="text-[11px] tracking-widest uppercase border border-border px-3 py-2 outline-none focus:border-sand bg-surface text-ink cursor-pointer w-full"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value} className="bg-surface text-ink">{o.label}</option>
          ))}
        </select>
      </div>

      <div className="page-container py-8 md:py-14">
        {filtered.length === 0 ? (
          <div className="py-32 text-center">
            <p className="font-serif text-2xl mb-3 text-ink">Нічого не знайдено</p>
            <p className="text-muted text-sm mb-8">Спробуйте змінити фільтри</p>
            <button onClick={() => setCategory("all")} className="btn-ghost text-xs">
              Скинути фільтри
            </button>
          </div>
        ) : (
          <>
            <p className="text-xs text-muted mb-8">{countLabel}</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14">
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p as Product} index={i} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={
      <div className="pt-20 min-h-screen flex items-center justify-center text-muted text-sm">
        Завантаження каталогу…
      </div>
    }>
      <CatalogContent />
    </Suspense>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/store";
import { formatPrice } from "@/lib/utils";

const VALID_PROMO = "NOIR10";

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotal } = useCart();
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");

  const discount = promoApplied ? Math.round(getTotal() * 0.1) : 0;
  const total = getTotal() - discount;

  const applyPromo = () => {
    if (promo.toUpperCase() === VALID_PROMO) {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoError("Промокод не знайдено");
    }
  };

  if (items.length === 0) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <ShoppingBag size={64} strokeWidth={1} className="mx-auto mb-6 text-muted/50" />
          <p className="font-serif text-3xl mb-3 text-ink">Кошик порожній</p>
          <p className="text-muted text-sm mb-8 leading-relaxed">Додайте щось із каталогу</p>
          <Link href="/catalog" className="btn-primary">Перейти до каталогу</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 md:pt-20">
      <div className="page-container py-12 md:py-20">
        <h1 className="font-serif text-4xl md:text-5xl mb-2 text-ink">Кошик</h1>
        <p className="text-muted text-sm mb-10">
          {items.reduce((s, i) => s + i.quantity, 0)} позиц
          {items.reduce((s, i) => s + i.quantity, 0) === 1 ? "ія" : "ії"}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 lg:gap-16">
          <ul className="divide-y divide-border">
            {items.map((item) => {
              const key = `${item.product.id}-${item.selectedSize}-${item.selectedColor.name}`;
              return (
                <li key={key} className="py-6 flex gap-5">
                  <Link href={`/product/${item.product.id}`} className="relative w-24 h-32 bg-surface flex-shrink-0 overflow-hidden block hover:opacity-90 transition-opacity">
                    <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="96px" />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <Link href={`/product/${item.product.id}`} className="font-sans text-sm font-medium hover:text-sand transition-colors leading-snug text-ink">
                        {item.product.name}
                      </Link>
                      <button
                        onClick={() => removeItem(item.product.id, item.selectedSize, item.selectedColor.name)}
                        className="text-muted hover:text-sand transition-colors flex-shrink-0"
                        aria-label="Видалити"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    <p className="text-xs text-muted mt-1.5 tracking-wide">
                      {item.selectedColor.name} · Розмір {item.selectedSize}
                    </p>

                    <div className="flex items-center justify-between mt-5">
                      <div className="flex items-center border border-border">
                        <button onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor.name, item.quantity - 1)} className="w-9 h-9 flex items-center justify-center hover:bg-surface/80 transition-colors text-muted hover:text-ink" aria-label="Менше">
                          <Minus size={12} />
                        </button>
                        <span className="text-sm w-9 text-center select-none text-ink">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor.name, item.quantity + 1)} className="w-9 h-9 flex items-center justify-center hover:bg-surface/80 transition-colors text-muted hover:text-ink" aria-label="Більше">
                          <Plus size={12} />
                        </button>
                      </div>
                      <p className="font-sans text-sm font-semibold text-ink">{formatPrice(item.product.price * item.quantity)}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="h-fit lg:sticky lg:top-28">
            <div className="bg-surface border border-border p-6 md:p-8">
              <h2 className="font-sans text-[10px] tracking-widest uppercase mb-6 text-muted">Разом</h2>

              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between">
                  <span className="text-muted">Товари</span>
                  <span className="text-ink">{formatPrice(getTotal())}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-sand">
                    <span>Знижка (NOIR10)</span>
                    <span>−{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted">Доставка</span>
                  <span className="text-muted text-xs">розраховується при оформленні</span>
                </div>
              </div>

              <div className="border-t border-border pt-4 mb-6 flex justify-between items-baseline">
                <span className="font-sans text-sm text-muted">До оплати</span>
                <span className="font-sans text-xl font-semibold text-ink">{formatPrice(total)}</span>
              </div>

              <div className="mb-6">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Промокод"
                    value={promo}
                    onChange={(e) => setPromo(e.target.value.toUpperCase())}
                    disabled={promoApplied}
                    className="input-field flex-1 text-xs uppercase tracking-widest"
                    onKeyDown={(e) => e.key === "Enter" && applyPromo()}
                  />
                  <button
                    onClick={applyPromo}
                    disabled={promoApplied}
                    className="px-4 border border-border text-xs tracking-widest uppercase hover:border-sand hover:text-sand transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-muted"
                  >
                    {promoApplied ? "✓" : "OK"}
                  </button>
                </div>
                {promoError && <p className="text-xs text-red-500 mt-1.5">{promoError}</p>}
                {promoApplied && <p className="text-xs text-sand mt-1.5">Знижка 10% застосована</p>}
              </div>

              <Link href="/checkout" className="btn-primary w-full justify-center">
                Оформити замовлення
              </Link>
              <Link href="/catalog" className="block text-center text-[11px] tracking-widest uppercase underline underline-offset-4 hover:text-sand transition-colors mt-5 text-muted">
                Продовжити покупки
              </Link>
            </div>

            <div className="mt-4 space-y-2">
              {["Безпечна оплата", "Повернення протягом 14 днів", "Доставка Новою Поштою"].map((line) => (
                <p key={line} className="text-xs text-muted text-center">{line}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/store";
import { formatPrice } from "@/lib/utils";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getTotal, getCount } = useCart();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeCart}
            className="fixed inset-0 bg-panel/80 z-40 backdrop-blur-sm"
          />

          <motion.div
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-sm md:max-w-md bg-surface z-50 flex flex-col shadow-2xl border-l border-border"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <h2 className="font-sans text-xs tracking-widest uppercase font-semibold text-ink">
                Кошик {getCount() > 0 && `· ${getCount()} шт.`}
              </h2>
              <button onClick={closeCart} className="p-1 text-muted hover:text-sand transition-colors" aria-label="Закрити">
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-5 text-muted">
                  <ShoppingBag size={52} strokeWidth={1} />
                  <div className="text-center">
                    <p className="font-sans text-sm tracking-wide mb-1 text-ink">Кошик порожній</p>
                    <p className="text-xs text-muted">Додайте щось із каталогу</p>
                  </div>
                  <button onClick={closeCart} className="btn-ghost text-xs">
                    До каталогу →
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {items.map((item) => {
                    const key = `${item.product.id}-${item.selectedSize}-${item.selectedColor.name}`;
                    return (
                      <li key={key} className="py-4 flex gap-4">
                        <div className="relative w-20 h-24 bg-chalk flex-shrink-0 overflow-hidden">
                          <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="80px" />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex justify-between items-start gap-2">
                            <Link
                              href={`/product/${item.product.id}`}
                              onClick={closeCart}
                              className="font-sans text-sm font-medium hover:text-sand transition-colors leading-snug text-ink"
                            >
                              {item.product.name}
                            </Link>
                            <button
                              onClick={() => removeItem(item.product.id, item.selectedSize, item.selectedColor.name)}
                              className="text-muted hover:text-sand transition-colors flex-shrink-0 mt-0.5"
                              aria-label="Видалити"
                            >
                              <X size={14} />
                            </button>
                          </div>

                          <p className="text-[11px] text-muted tracking-wide mt-1">
                            {item.selectedColor.name} · {item.selectedSize}
                          </p>

                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border border-border">
                              <button
                                onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor.name, item.quantity - 1)}
                                className="w-8 h-8 flex items-center justify-center hover:bg-chalk/50 transition-colors text-muted hover:text-ink"
                                aria-label="Менше"
                              >
                                <Minus size={11} />
                              </button>
                              <span className="text-sm w-7 text-center select-none text-ink">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor.name, item.quantity + 1)}
                                className="w-8 h-8 flex items-center justify-center hover:bg-chalk/50 transition-colors text-muted hover:text-ink"
                                aria-label="Більше"
                              >
                                <Plus size={11} />
                              </button>
                            </div>
                            <span className="font-sans text-sm font-semibold text-ink">
                              {formatPrice(item.product.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 py-6 border-t border-border space-y-4 bg-chalk">
                <div className="flex justify-between items-center">
                  <span className="font-sans text-xs text-muted uppercase tracking-widest">Разом</span>
                  <span className="font-sans text-xl font-semibold text-ink">{formatPrice(getTotal())}</span>
                </div>
                <Link href="/checkout" onClick={closeCart} className="btn-primary w-full justify-center">
                  Оформити замовлення
                </Link>
                <Link
                  href="/cart"
                  onClick={closeCart}
                  className="block text-center text-xs tracking-widest uppercase underline underline-offset-4 hover:text-sand transition-colors text-muted"
                >
                  Переглянути кошик
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

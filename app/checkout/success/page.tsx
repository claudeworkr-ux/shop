"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { useCart } from "@/lib/store";
import { Suspense } from "react";

function SuccessContent() {
  const { clearCart } = useCart();
  const searchParams = useSearchParams();
  const [orderId] = useState(
    searchParams.get("id") || `NOIR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
  );

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="max-w-md w-full text-center">
        <div className="flex justify-center mb-6">
          <CheckCircle size={64} strokeWidth={1} className="text-sand" />
        </div>

        <h1 className="font-serif text-4xl mb-3 text-ink">Замовлення прийнято!</h1>
        <p className="text-muted text-sm mb-2">Номер замовлення:</p>
        <p className="font-sans text-lg font-semibold tracking-widest mb-6 text-sand">{orderId}</p>

        <p className="text-sm text-muted leading-relaxed mb-8 max-w-sm mx-auto">
          Ми зателефонуємо або напишемо вам у месенджер протягом години для підтвердження замовлення.
        </p>

        <div className="border border-border bg-surface p-5 mb-8 text-left space-y-3">
          <p className="text-xs tracking-widest uppercase text-muted">Що далі</p>
          {[
            "Ми підтвердимо наявність і зв'яжемося з вами",
            "Після підтвердження відправимо товар Новою Поштою",
            "Надішлемо трек-номер для відстеження",
          ].map((step, i) => (
            <div key={i} className="flex gap-3 text-sm">
              <span className="text-sand font-serif text-lg leading-none">{i + 1}</span>
              <span className="text-muted leading-snug">{step}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/catalog" className="btn-primary">Продовжити покупки</Link>
          <a href="https://t.me/yourstore" target="_blank" rel="noopener noreferrer" className="btn-secondary">
            Написати в Telegram
          </a>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-muted text-sm">Завантаження…</div>}>
      <SuccessContent />
    </Suspense>
  );
}

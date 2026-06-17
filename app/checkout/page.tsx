"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/store";
import { formatPrice } from "@/lib/utils";

const DELIVERY = [
  { id: "np_branch",  label: "Нова Пошта (відділення / поштомат)", desc: "1–3 дні · безкоштовно від 2 000 ₴" },
  { id: "np_courier", label: "Нова Пошта (кур'єр)",                desc: "1–2 дні · +50 ₴" },
  { id: "ukrposhta",  label: "Укрпошта",                           desc: "3–5 днів · за тарифами Укрпошти" },
  { id: "justin",     label: "Justin",                             desc: "1–3 дні · за тарифами Justin" },
];

const PAYMENT = [
  { id: "card",   label: "Карткою онлайн", desc: "Visa · Mastercard · LiqPay · Monobank" },
  { id: "cod",    label: "Накладний платіж", desc: "Оплата при отриманні на Новій Пошті" },
  { id: "privat", label: "ПриватБанк / Monobank", desc: "Реквізити надішлемо в Telegram" },
];

interface FormState {
  name: string;
  phone: string;
  city: string;
  address: string;
  delivery: string;
  payment: string;
  comment: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotal } = useCart();

  const [form, setForm] = useState<FormState>({
    name: "", phone: "", city: "", address: "",
    delivery: "np_branch", payment: "card", comment: "",
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitting, setSubmitting] = useState(false);

  if (items.length === 0) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <p className="font-serif text-3xl mb-3 text-ink">Кошик порожній</p>
          <p className="text-muted text-sm mb-8">Додайте товари перед оформленням</p>
          <Link href="/catalog" className="btn-primary">До каталогу</Link>
        </div>
      </div>
    );
  }

  const setField = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): Partial<FormState> => {
    const e: Partial<FormState> = {};
    if (!form.name.trim())    e.name    = "Введіть ім'я";
    if (!form.phone.trim())   e.phone   = "Введіть номер телефону";
    if (!form.city.trim())    e.city    = "Введіть місто";
    if (!form.address.trim()) e.address = "Введіть адресу або відділення";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (Object.keys(err).length > 0) { setErrors(err); return; }
    setSubmitting(true);

    try {
      const payload = {
        ...form,
        total: getTotal(),
        items: items.map((item) => ({
          name: item.product.name,
          color: item.selectedColor.name,
          size: item.selectedSize,
          qty: item.quantity,
          price: item.product.price,
        })),
      };
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.orderId) {
        router.push(`/checkout/success?id=${data.orderId}`);
      } else {
        router.push("/checkout/success");
      }
    } catch {
      router.push("/checkout/success");
    }
  };

  return (
    <div className="pt-16 md:pt-20">
      <div className="page-container py-12 md:py-20">
        <h1 className="font-serif text-4xl md:text-5xl mb-10 text-ink">Оформлення замовлення</h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 lg:gap-16">
          <form onSubmit={handleSubmit} noValidate className="space-y-10">

            <section>
              <h2 className="font-sans text-[10px] tracking-widest uppercase mb-6 pb-3 border-b border-border text-muted">
                Контактні дані
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-muted mb-1.5 tracking-wide">Ім&apos;я *</label>
                  <input value={form.name} onChange={(e) => setField("name", e.target.value)} className="input-field" placeholder="Іван Петренко" autoComplete="name" />
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-xs text-muted mb-1.5 tracking-wide">Телефон *</label>
                  <input value={form.phone} onChange={(e) => setField("phone", e.target.value)} className="input-field" placeholder="+38 099 000-00-00" type="tel" autoComplete="tel" />
                  {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-sans text-[10px] tracking-widest uppercase mb-6 pb-3 border-b border-border text-muted">
                Спосіб доставки
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {DELIVERY.map((d) => (
                  <label key={d.id} className={`flex gap-3 p-4 border cursor-pointer transition-colors ${form.delivery === d.id ? "border-sand bg-sand-light" : "border-border hover:border-muted"}`}>
                    <input type="radio" name="delivery" value={d.id} checked={form.delivery === d.id} onChange={(e) => setField("delivery", e.target.value)} className="sr-only" />
                    <span className={`flex-shrink-0 mt-0.5 w-4 h-4 rounded-full border-2 transition-colors ${form.delivery === d.id ? "border-sand bg-sand" : "border-muted"}`} />
                    <span>
                      <span className="block text-sm font-medium leading-tight text-ink">{d.label}</span>
                      <span className="block text-xs text-muted mt-0.5">{d.desc}</span>
                    </span>
                  </label>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-muted mb-1.5 tracking-wide">Місто *</label>
                  <input value={form.city} onChange={(e) => setField("city", e.target.value)} className="input-field" placeholder="Київ" autoComplete="address-level2" />
                  {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
                </div>
                <div>
                  <label className="block text-xs text-muted mb-1.5 tracking-wide">Відділення / Адреса *</label>
                  <input value={form.address} onChange={(e) => setField("address", e.target.value)} className="input-field" placeholder="Відділення №12 або вул. Хрещатик, 1" autoComplete="street-address" />
                  {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address}</p>}
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-sans text-[10px] tracking-widest uppercase mb-6 pb-3 border-b border-border text-muted">
                Спосіб оплати
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PAYMENT.map((p) => (
                  <label key={p.id} className={`flex gap-3 p-4 border cursor-pointer transition-colors ${form.payment === p.id ? "border-sand bg-sand-light" : "border-border hover:border-muted"}`}>
                    <input type="radio" name="payment" value={p.id} checked={form.payment === p.id} onChange={(e) => setField("payment", e.target.value)} className="sr-only" />
                    <span className={`flex-shrink-0 mt-0.5 w-4 h-4 rounded-full border-2 transition-colors ${form.payment === p.id ? "border-sand bg-sand" : "border-muted"}`} />
                    <span>
                      <span className="block text-sm font-medium leading-tight text-ink">{p.label}</span>
                      <span className="block text-xs text-muted mt-0.5">{p.desc}</span>
                    </span>
                  </label>
                ))}
              </div>
            </section>

            <section>
              <label className="block text-xs text-muted mb-1.5 tracking-wide">Коментар до замовлення</label>
              <textarea value={form.comment} onChange={(e) => setField("comment", e.target.value)} className="input-field resize-none h-24" placeholder="Особливі побажання, зручний час доставки…" />
            </section>

            <button type="submit" disabled={submitting} className="btn-primary w-full justify-center disabled:opacity-70 disabled:cursor-not-allowed">
              {submitting ? "Оформлюємо замовлення…" : "Підтвердити замовлення"}
            </button>

            <p className="text-xs text-muted text-center leading-relaxed">
              Натискаючи кнопку, ви погоджуєтесь на обробку персональних даних.
              <br />
              Після оформлення ми зв&apos;яжемося з вами для підтвердження.
            </p>
          </form>

          <div className="h-fit lg:sticky lg:top-28">
            <div className="bg-surface border border-border p-6 md:p-8">
              <h2 className="font-sans text-[10px] tracking-widest uppercase mb-5 text-muted">Ваше замовлення</h2>
              <ul className="divide-y divide-border mb-5">
                {items.map((item) => (
                  <li key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.name}`} className="py-3 flex gap-3">
                    <div className="relative w-16 h-20 flex-shrink-0 bg-chalk overflow-hidden">
                      <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="64px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium leading-snug line-clamp-2 text-ink">{item.product.name}</p>
                      <p className="text-[10px] text-muted mt-0.5">
                        {item.selectedColor.name} · {item.selectedSize} · {item.quantity} шт.
                      </p>
                      <p className="text-xs font-semibold mt-1.5 text-ink">{formatPrice(item.product.price * item.quantity)}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="border-t border-border pt-4 flex justify-between items-baseline">
                <span className="text-sm text-muted">Разом</span>
                <span className="font-sans text-xl font-semibold text-ink">{formatPrice(getTotal())}</span>
              </div>
            </div>

            <div className="mt-3 p-4 border border-sand/20 bg-sand-light">
              <p className="text-xs text-muted leading-relaxed">
                <span className="font-medium text-ink">Є запитання?</span> Напишіть нам до оформлення —{" "}
                <a href="https://t.me/yourstore" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-sand transition-colors text-ink">Telegram</a>
                {" "}або{" "}
                <a href="https://wa.me/380991234567" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-sand transition-colors text-ink">WhatsApp</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

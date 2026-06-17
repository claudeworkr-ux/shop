import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/lib/types";
import productsData from "@/data/products.json";

const reviews = [
  {
    id: "1",
    author: "Олексій К.",
    city: "Київ",
    rating: 5,
    text: "Взяв оверсайз-футболку — якість не поступається відомим брендам. Тканина щільна, не тягнеться. Замовив ще дві в іншому кольорі.",
    date: "12 травня 2024",
  },
  {
    id: "2",
    author: "Валерія М.",
    city: "Харків",
    rating: 5,
    text: "Кросівки прийшли швидко Новою Поштою, упакували акуратно. Якість відмінна, підошва м'яка. Ходжу кожен день — нога не втомлюється.",
    date: "3 червня 2024",
  },
  {
    id: "3",
    author: "Данило Б.",
    city: "Одеса",
    rating: 5,
    text: "Худі — просто вогонь. Щільне, тепле, не скочується після прання. Давно шукав таку якість за нормальною ціною.",
    date: "18 червня 2024",
  },
  {
    id: "4",
    author: "Марія С.",
    city: "Львів",
    rating: 4,
    text: "Шорти супер! Взяла L — сіли ідеально в оверсайз. Єдине — доставка зайняла трохи довше, але результат вартий очікування.",
    date: "29 червня 2024",
  },
];

export const metadata = {
  title: "NOIR — Преміальний стрітвер в Україні",
  description: "Преміальний одяг та взуття з доставкою по всій Україні. Оверсайз-футболки, кросівки, шорти, худі.",
};

export default function Home() {
  const products = productsData as Product[];
  const bestsellers = products.filter((p) => p.isBestseller).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);

  return (
    <>
      {/* ─── HERO ─────────────────────────────────────── */}
      <section className="relative h-screen flex items-end md:items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&q=80"
            alt="NOIR – Hero"
            fill
            priority
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-chalk via-chalk/70 to-chalk/20" />
        </div>

        <div className="relative z-10 text-center text-ink px-6 pb-20 md:pb-0 max-w-3xl">
          <p className="text-[10px] tracking-[0.5em] uppercase text-sand mb-6 animate-fade-in" style={{ animationDelay: "0s" }}>
            Premium Streetwear · Доставка по Україні
          </p>
          <h1 className="font-serif text-8xl md:text-[10rem] leading-none tracking-tight animate-slide-up mb-6 text-ink" style={{ animationDelay: "0.1s" }}>
            NOIR
          </h1>
          <p className="font-sans text-base md:text-xl text-ink/60 mb-10 tracking-wide animate-slide-up" style={{ animationDelay: "0.2s" }}>
            Носи різницю
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <Link href="/catalog" className="inline-flex items-center justify-center bg-sand text-chalk text-[11px] tracking-widest uppercase px-8 py-4 hover:bg-ink hover:text-chalk transition-colors duration-300">
              Переглянути колекцію
            </Link>
            <Link href="/catalog?category=sneakers" className="inline-flex items-center justify-center border border-ink/30 text-ink text-[11px] tracking-widest uppercase px-8 py-4 hover:border-sand hover:text-sand transition-colors duration-300">
              Кросівки
            </Link>
          </div>
        </div>
      </section>

      {/* ─── BESTSELLERS ──────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="page-container">
          <div className="flex items-end justify-between mb-12">
            <h2 className="section-title">Хіти продажів</h2>
            <Link href="/catalog" className="hidden md:block text-xs tracking-widest uppercase underline underline-offset-4 hover:text-sand transition-colors text-muted">
              Весь каталог →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {bestsellers.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
          <div className="mt-10 text-center md:hidden">
            <Link href="/catalog" className="btn-ghost text-xs">Весь каталог →</Link>
          </div>
        </div>
      </section>

      {/* ─── CATEGORY CARDS ───────────────────────────── */}
      <section className="pb-20 md:pb-28">
        <div className="page-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { label: "Футболки & Худі", href: "/catalog?category=tshirts", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80" },
              { label: "Кросівки",        href: "/catalog?category=sneakers", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80" },
              { label: "Шорти",           href: "/catalog?category=shorts",   image: "https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=800&q=80" },
            ].map((cat) => (
              <Link key={cat.href} href={cat.href} className="group relative overflow-hidden h-72 md:h-96 bg-surface block">
                <Image src={cat.image} alt={cat.label} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
                <div className="absolute inset-0 bg-chalk/40 group-hover:bg-chalk/55 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-end p-6 md:p-8">
                  <div>
                    <p className="text-ink font-serif text-2xl md:text-3xl mb-2">{cat.label}</p>
                    <p className="text-ink/60 text-xs tracking-widest uppercase">Дивитись →</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── NEW ARRIVALS ─────────────────────────────── */}
      {newArrivals.length > 0 && (
        <section className="pb-20 md:pb-28 bg-surface">
          <div className="page-container py-20 md:py-28">
            <div className="flex items-end justify-between mb-12">
              <h2 className="section-title">Новинки</h2>
              <Link href="/catalog?sort=new" className="hidden md:block text-xs tracking-widest uppercase underline underline-offset-4 hover:text-sand transition-colors text-muted">
                Всі новинки →
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {newArrivals.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── HOW TO BUY ───────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="page-container">
          <h2 className="section-title text-center mb-16">Як замовити</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 max-w-4xl mx-auto">
            {[
              { num: "01", title: "Обирай", desc: "Переглядай каталог, обирай розмір і колір. Усі фото — реальні, без фотошопу." },
              { num: "02", title: "Замовляй", desc: "Додай до кошика, оформи замовлення онлайн. Оплата карткою або накладним платежем." },
              { num: "03", title: "Отримуй", desc: "Доставка Новою Поштою по всій Україні. Зазвичай 1–3 дні після відправки." },
            ].map((step) => (
              <div key={step.num} className="text-center md:text-left">
                <p className="font-serif text-5xl text-sand/40 mb-4">{step.num}</p>
                <h3 className="font-serif text-2xl mb-3 text-ink">{step.title}</h3>
                <p className="font-sans text-sm text-muted leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-14">
            <Link href="/catalog" className="btn-primary">Розпочати покупки</Link>
          </div>
        </div>
      </section>

      {/* ─── REVIEWS ──────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-panel">
        <div className="page-container">
          <h2 className="section-title text-center mb-16">Відгуки покупців</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((r) => (
              <div key={r.id} className="border border-border p-6 hover:border-sand/40 transition-colors duration-300 bg-surface">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <span key={i} className="text-sand text-sm">★</span>
                  ))}
                </div>
                <p className="text-sm text-ink/70 leading-relaxed mb-5">&ldquo;{r.text}&rdquo;</p>
                <div>
                  <p className="text-sm font-semibold text-ink">{r.author}</p>
                  <p className="text-xs text-muted">{r.city} · {r.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SOCIAL CTA ───────────────────────────────── */}
      <section className="py-20 md:py-24 bg-sand-light">
        <div className="page-container text-center">
          <p className="text-[10px] tracking-[0.4em] uppercase text-sand mb-4">Підписуйся</p>
          <h2 className="font-serif text-4xl md:text-5xl mb-6 text-balance text-ink">
            Слідкуй за новинками в соцмережах
          </h2>
          <p className="text-sm text-muted max-w-md mx-auto mb-10 leading-relaxed">
            Першим дізнавайся про дропи, акції та закриті розпродажі. Свіжий контент щодня.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://tiktok.com/@yourstore" target="_blank" rel="noopener noreferrer" className="btn-primary">TikTok</a>
            <a href="https://instagram.com/yourstore" target="_blank" rel="noopener noreferrer" className="btn-secondary">Instagram</a>
            <a href="https://t.me/yourstore" target="_blank" rel="noopener noreferrer" className="btn-secondary">Telegram</a>
          </div>
        </div>
      </section>
    </>
  );
}

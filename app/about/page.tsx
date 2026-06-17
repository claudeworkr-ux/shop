import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Про бренд · Доставка · Контакти",
};

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* ─── BRAND HERO ───────────────────────────────── */}
      <section className="py-24 md:py-32 bg-panel">
        <div className="page-container max-w-3xl">
          <p className="text-[10px] tracking-[0.4em] uppercase text-sand mb-6">Про нас</p>
          <h1 className="font-serif text-6xl md:text-7xl mb-8 text-ink">NOIR</h1>
          <p className="font-sans text-base md:text-lg text-muted leading-relaxed max-w-xl">
            Ми — невелика команда, закохана в вуличний стиль. Знаходимо найкращі речі
            та доставляємо по Україні за чесною ціною — без переплат за бренд, лише за якість.
          </p>
        </div>
      </section>

      {/* ─── BRAND STORY ──────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="page-container max-w-3xl">
          <h2 className="font-serif text-4xl mb-10 text-ink">Історія бренду</h2>
          <div className="space-y-5 text-sm text-muted leading-relaxed">
            <p>
              NOIR почався з простого питання: чому за якісну базову річ потрібно платити
              як за люкс? Ми провели місяці у пошуку виробників, тестуванні тканин і
              відборі кращого — і знайшли відповідь.
            </p>
            <p>
              Кожну позицію ми тестуємо особисто — носимо, перемо, перевіряємо на практиці.
              До каталогу потрапляє лише те, що ми самі схвалюємо. Жодних компромісів з якістю.
            </p>
            <p>
              Сьогодні NOIR — це оновлювані дропи кожні 2–3 тижні, тисячі задоволених покупців
              по всій Україні та спільнота, що зростає в TikTok та Instagram.
            </p>
          </div>
        </div>
      </section>

      {/* ─── DELIVERY ─────────────────────────────────── */}
      <section id="delivery" className="py-20 md:py-28 bg-surface">
        <div className="page-container max-w-3xl">
          <h2 className="font-serif text-4xl mb-10 text-ink">Доставка</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Нова Пошта",
                lines: [
                  "Відділення / поштомат — 1–3 дні",
                  "Кур'єр по Україні — 1–2 дні",
                  "Безкоштовно при замовленні від 2 000 ₴",
                  "Відстежування посилки в реальному часі",
                ],
              },
              {
                title: "Укрпошта",
                lines: [
                  "Доставка по всій Україні — 3–5 днів",
                  "Зручно для невеликих міст та сіл",
                  "Вартість за тарифами Укрпошти",
                ],
              },
              {
                title: "Justin",
                lines: [
                  "Відділення Justin — 1–3 дні",
                  "Понад 3 000 відділень по Україні",
                  "Зручний трекінг у застосунку",
                ],
              },
              {
                title: "Самовивіз (Київ)",
                lines: [
                  "За попереднім записом",
                  "Безкоштовно",
                  "Уточнюйте адресу в Telegram або WhatsApp",
                ],
              },
            ].map((block) => (
              <div key={block.title} className="border border-border p-6 bg-chalk">
                <h3 className="font-sans text-sm font-semibold tracking-wide mb-4 text-ink">{block.title}</h3>
                <ul className="space-y-1.5">
                  {block.lines.map((line) => (
                    <li key={line} className="text-sm text-muted flex gap-2">
                      <span className="text-sand mt-0.5">·</span>
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── RETURNS ──────────────────────────────────── */}
      <section id="returns" className="py-20 md:py-28">
        <div className="page-container max-w-3xl">
          <h2 className="font-serif text-4xl mb-10 text-ink">Повернення та обмін</h2>
          <div className="space-y-6 text-sm text-muted leading-relaxed">
            {[
              {
                title: "14 днів на повернення",
                text: "Якщо товар не підійшов — повернемо гроші протягом 14 днів з моменту отримання. Товар має бути в оригінальній упаковці, без слідів носіння.",
              },
              {
                title: "Обмін розміру",
                text: "Привеземо потрібний розмір і заберемо той, що не підійшов. Безкоштовно при замовленні від 2 000 ₴. Напишіть нам у Telegram або WhatsApp.",
              },
              {
                title: "Виробничий брак",
                text: "Якщо отримали товар із виробничим браком — сфотографуйте та напишіть нам. Одразу відправимо заміну або повернемо 100% суми.",
              },
              {
                title: "Повернення коштів",
                text: "Гроші повертаємо тим же способом, яким оплачували — на картку протягом 1–3 робочих днів.",
              },
            ].map((item) => (
              <div key={item.title}>
                <h3 className="font-sans text-sm font-semibold text-ink mb-1">{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACTS ─────────────────────────────────── */}
      <section id="contacts" className="py-20 md:py-28 bg-panel">
        <div className="page-container max-w-3xl">
          <h2 className="font-serif text-4xl mb-10 text-ink">Контакти</h2>
          <p className="text-sm text-muted mb-10 leading-relaxed">
            Відповідаємо швидко — зазвичай протягом години в робочий час (10:00–22:00).
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "WhatsApp",  value: "+38 099 123-45-67", href: "https://wa.me/380991234567",        desc: "Швидкі запитання та фото" },
              { label: "Telegram",  value: "@yourstore",        href: "https://t.me/yourstore",            desc: "Канал із новинками" },
              { label: "TikTok",    value: "@yourstore",        href: "https://tiktok.com/@yourstore",     desc: "Відео-огляди та дропи" },
              { label: "Instagram", value: "@yourstore",        href: "https://instagram.com/yourstore",   desc: "Луки та колекції" },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-border p-5 hover:border-sand/50 transition-colors group bg-surface"
              >
                <p className="text-[10px] tracking-widest uppercase text-sand mb-2">{c.label}</p>
                <p className="text-base font-semibold group-hover:text-sand transition-colors text-ink">{c.value}</p>
                <p className="text-xs text-muted mt-1">{c.desc}</p>
              </a>
            ))}
          </div>

          <div className="mt-12 pt-10 border-t border-border">
            <p className="text-xs text-muted mb-3">Email для співпраці</p>
            <a href="mailto:hello@noir-store.ua" className="text-muted hover:text-sand transition-colors text-sm">
              hello@noir-store.ua
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

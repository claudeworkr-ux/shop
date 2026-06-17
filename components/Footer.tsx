import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-panel text-ink border-t border-border">
      <div className="page-container py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <div className="font-serif text-3xl tracking-[0.35em] mb-3 text-ink">NOIR</div>
            <p className="text-muted text-sm leading-relaxed mb-6">
              Носи різницю.
              <br />
              Доставка по всій Україні.
            </p>
            <div className="flex gap-4">
              {[
                { label: "TikTok", abbr: "TK", href: "https://tiktok.com/@yourstore" },
                { label: "Instagram", abbr: "IG", href: "https://instagram.com/yourstore" },
                { label: "Telegram", abbr: "TG", href: "https://t.me/yourstore" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 border border-border flex items-center justify-center hover:border-sand hover:text-sand transition-colors text-xs tracking-wider text-muted"
                >
                  {s.abbr}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] tracking-widest uppercase text-sand mb-5">Каталог</h4>
            <ul className="flex flex-col gap-3">
              {[
                { href: "/catalog", label: "Всі товари" },
                { href: "/catalog?category=tshirts", label: "Футболки" },
                { href: "/catalog?category=shorts", label: "Шорти" },
                { href: "/catalog?category=hoodies", label: "Худі" },
                { href: "/catalog?category=sneakers", label: "Кросівки" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted hover:text-sand transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] tracking-widest uppercase text-sand mb-5">Інформація</h4>
            <ul className="flex flex-col gap-3">
              {[
                { href: "/about", label: "Про бренд" },
                { href: "/about#delivery", label: "Доставка" },
                { href: "/about#returns", label: "Повернення" },
                { href: "/about#contacts", label: "Контакти" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted hover:text-sand transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] tracking-widest uppercase text-sand mb-5">Зв&apos;язок</h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a href="https://wa.me/380991234567" target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-sand transition-colors">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="https://t.me/yourstore" target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-sand transition-colors">
                  Telegram
                </a>
              </li>
              <li>
                <a href="mailto:hello@noir-store.ua" className="text-sm text-muted hover:text-sand transition-colors">
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <p className="text-[11px] text-muted/60">© 2024 NOIR. Всі права захищені.</p>
          <p className="text-[11px] text-muted/60">
            Visa · Mastercard · LiqPay · Monobank · Накладний платіж
          </p>
        </div>
      </div>
    </footer>
  );
}

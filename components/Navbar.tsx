"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/lib/store";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { toggleCart, getCount } = useCart();

  const isHeroPage = pathname === "/";

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const count = mounted ? getCount() : 0;
  const isDark = isHeroPage && !scrolled && !menuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-chalk/95 backdrop-blur-sm border-b border-border"
          : isHeroPage
          ? "bg-transparent"
          : "bg-chalk/95 backdrop-blur-sm border-b border-border"
      }`}
    >
      <div className="page-container">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Меню"
            className={`md:hidden p-2 transition-colors ${isDark ? "text-chalk" : "text-ink"}`}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <Link
            href="/"
            className={`font-serif text-2xl tracking-[0.35em] font-bold absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 transition-colors ${
              isDark ? "text-chalk" : "text-ink"
            }`}
          >
            NOIR
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {[
              { href: "/catalog", label: "Каталог" },
              { href: "/about", label: "Про бренд" },
              { href: "/about#contacts", label: "Контакти" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs tracking-widest uppercase hover:text-sand transition-colors ${
                  isDark ? "text-chalk/80" : "text-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            onClick={toggleCart}
            aria-label="Кошик"
            className={`relative p-2 transition-colors ${isDark ? "text-chalk" : "text-ink"}`}
          >
            <ShoppingBag size={20} />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-sand text-ink text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold leading-none">
                {count > 9 ? "9+" : count}
              </span>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="md:hidden border-t border-border bg-chalk">
          <div className="page-container py-6 flex flex-col gap-1">
            {[
              { href: "/catalog", label: "Каталог" },
              { href: "/catalog?category=tshirts", label: "Футболки" },
              { href: "/catalog?category=shorts", label: "Шорти" },
              { href: "/catalog?category=hoodies", label: "Худі" },
              { href: "/catalog?category=sneakers", label: "Кросівки" },
              { href: "/about", label: "Про бренд" },
              { href: "/about#contacts", label: "Контакти" },
              { href: "/about#delivery", label: "Доставка та повернення" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm tracking-widest uppercase border-b border-border last:border-0 hover:text-sand transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

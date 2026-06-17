"use client";

import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  type: "clothing" | "sneakers";
}

const clothingSizes = [
  { size: "XS", chest: "84–88", waist: "66–70", hip: "88–92" },
  { size: "S",  chest: "88–92", waist: "70–74", hip: "92–96" },
  { size: "M",  chest: "92–96", waist: "74–78", hip: "96–100" },
  { size: "L",  chest: "96–100", waist: "78–82", hip: "100–104" },
  { size: "XL", chest: "100–108", waist: "82–90", hip: "104–112" },
  { size: "XXL", chest: "108–116", waist: "90–98", hip: "112–120" },
];

const shoeSizes = [
  { eu: "36", ua: "36", cm: "23.0" },
  { eu: "37", ua: "37", cm: "23.5" },
  { eu: "38", ua: "38", cm: "24.0" },
  { eu: "39", ua: "39", cm: "24.5" },
  { eu: "40", ua: "40", cm: "25.0" },
  { eu: "41", ua: "41", cm: "25.5" },
  { eu: "42", ua: "42", cm: "26.5" },
  { eu: "43", ua: "43", cm: "27.0" },
  { eu: "44", ua: "44", cm: "27.5" },
  { eu: "45", ua: "45", cm: "28.0" },
];

export default function SizeChartModal({ isOpen, onClose, type }: Props) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="size-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-panel/80 z-50 backdrop-blur-sm"
          />
          <motion.div
            key="size-modal"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 md:inset-auto md:left-1/2 md:-translate-x-1/2 md:w-[480px] bg-surface border border-border z-50 p-6 max-h-[80vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-serif text-xl tracking-tight">Таблиця розмірів</h3>
              <button onClick={onClose} className="p-1 hover:text-sand transition-colors" aria-label="Закрити">
                <X size={18} />
              </button>
            </div>

            {type === "clothing" ? (
              <>
                <p className="text-xs text-muted mb-4 tracking-wide">
                  Всі виміри в сантиметрах. Дані відповідають параметрам тіла, не одягу.
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        {["Розмір", "Груди", "Талія", "Стегна"].map((h) => (
                          <th key={h} className="py-2.5 pr-4 last:pr-0 text-left font-sans text-[10px] tracking-widest uppercase text-muted">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {clothingSizes.map((row) => (
                        <tr key={row.size} className="hover:bg-surface/50 transition-colors">
                          <td className="py-2.5 pr-4 font-semibold">{row.size}</td>
                          <td className="py-2.5 pr-4 text-muted">{row.chest}</td>
                          <td className="py-2.5 pr-4 text-muted">{row.waist}</td>
                          <td className="py-2.5 text-muted">{row.hip}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <>
                <p className="text-xs text-muted mb-4 tracking-wide">
                  Якщо ваш розмір на межі — рекомендуємо обрати більший.
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        {["EU", "UA", "Довжина стопи, см"].map((h) => (
                          <th key={h} className="py-2.5 pr-4 last:pr-0 text-left font-sans text-[10px] tracking-widest uppercase text-muted">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {shoeSizes.map((row) => (
                        <tr key={row.eu} className="hover:bg-surface/50 transition-colors">
                          <td className="py-2.5 pr-4 font-semibold">{row.eu}</td>
                          <td className="py-2.5 pr-4 text-muted">{row.ua}</td>
                          <td className="py-2.5 text-muted">{row.cm}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            <p className="text-xs text-muted/60 mt-5 leading-relaxed">
              Сумніваєтесь у розмірі — напишіть нам у{" "}
              <a href="https://t.me/yourstore" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-sand transition-colors">
                Telegram
              </a>{" "}
              або{" "}
              <a href="https://wa.me/380991234567" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-sand transition-colors">
                WhatsApp
              </a>
              .
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

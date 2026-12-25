import * as React from "react"
import { Link, useLocation } from "react-router-dom"
import { motion, useScroll, useTransform } from "framer-motion"
import { ShoppingBag } from "lucide-react"
import { useCart } from "../store/cart"
import { cn } from "../lib/utils"

const links = [
  { label: "المتجر", href: "#shop" },
  { label: "المجموعات", href: "#categories" },
  { label: "لماذا نفحة", href: "#why" },
]

export function Nav() {
  const { count, setOpen } = useCart()
  const { scrollY } = useScroll()
  const [solid, setSolid] = React.useState(false)
  const bg = useTransform(scrollY, [0, 80], [0, 1])
  const location = useLocation()
  const onHome = location.pathname === "/"

  React.useEffect(() => {
    const unsub = scrollY.on("change", (v) => setSolid(v > 24))
    return () => unsub()
  }, [scrollY])

  const go = (href: string) => {
    if (!onHome) return
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        solid ? "glass border-b border-white/[0.06]" : "bg-transparent"
      )}
    >
      <div className="container flex h-[84px] items-center justify-between gap-3 sm:h-[92px]">
        <Link to="/" className="group flex items-baseline gap-2.5">
          <span className="gold-text font-display text-[2.6rem] leading-[0.9] tracking-tight drop-shadow-[0_2px_18px_rgba(198,161,91,0.35)] sm:text-[3.4rem]">
            نفحة
          </span>
          <span className="hidden text-[9px] leading-none tracking-[0.45em] text-gold/45 sm:block">
            NAFHA
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) =>
            onHome ? (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="text-[13px] text-ivory/65 transition-colors hover:text-gold-light"
              >
                {l.label}
              </button>
            ) : (
              <Link
                key={l.href}
                to="/"
                className="text-[13px] text-ivory/65 transition-colors hover:text-gold-light"
              >
                {l.label}
              </Link>
            )
          )}
        </nav>

        <button
          onClick={() => setOpen(true)}
          aria-label="السلة"
          className="relative flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-ivory transition-colors hover:border-gold/50 hover:text-gold-light"
        >
          <ShoppingBag className="size-4" />
          <span className="hidden sm:inline">السلة</span>
          {count > 0 && (
            <motion.span
              key={count}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute -left-1 -top-1 grid size-5 place-items-center rounded-full bg-gold text-[11px] font-bold text-ink"
            >
              {count}
            </motion.span>
          )}
        </button>
      </div>
      <motion.div style={{ opacity: bg }} className="h-px w-full gold-rule" />
    </motion.header>
  )
}

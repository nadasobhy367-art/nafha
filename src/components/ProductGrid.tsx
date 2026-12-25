import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Search, SlidersHorizontal } from "lucide-react"
import { Input } from "./ui/input"
import { ProductCard } from "./ProductCard"
import { Reveal } from "./Reveal"
import { categories, products, type Category } from "../data/products"
import { cn } from "../lib/utils"

type Filter = "الكل" | Category
type Sort = "مميز" | "الأقل سعراً" | "الأعلى سعراً"

export function ProductGrid() {
  const [query, setQuery] = React.useState("")
  const [filter, setFilter] = React.useState<Filter>("الكل")
  const [sort, setSort] = React.useState<Sort>("مميز")

  const list = React.useMemo(() => {
    const q = query.trim()
    let out = products.filter((p) => {
      const inCat = filter === "الكل" || p.category === filter
      if (!inCat) return false
      if (!q) return true
      const hay = [p.name, p.tagline, p.category, ...p.notes.top, ...p.notes.heart, ...p.notes.base]
        .join(" ")
        .toLowerCase()
      return hay.includes(q.toLowerCase())
    })
    if (sort === "الأقل سعراً") out = [...out].sort((a, b) => a.price - b.price)
    if (sort === "الأعلى سعراً") out = [...out].sort((a, b) => b.price - a.price)
    return out
  }, [query, filter, sort])

  return (
    <section id="shop" className="container scroll-mt-24 pb-24 pt-6 sm:pb-32">
      <Reveal className="mb-8 flex flex-col gap-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-[11px] tracking-[0.35em] text-gold/80">المتجر</p>
            <h2 className="font-display text-4xl leading-tight text-ivory sm:text-5xl">
              كل التركيبات
            </h2>
          </div>
          <p className="text-sm text-ivory/45">
            {list.length} {list.length === 1 ? "عطر" : "عطراً"} معروضاً
          </p>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {(["الكل", ...categories] as Filter[]).map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs transition-all duration-300",
                  filter === c
                    ? "border-gold bg-gold text-ink"
                    : "border-white/10 text-ivory/60 hover:border-gold/40 hover:text-ivory"
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 lg:w-64">
              <Search className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-ivory/35" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث باسم العطر أو المكوّن…"
                className="pr-11 text-xs"
                aria-label="بحث في العطور"
              />
            </div>
            <div className="relative">
              <SlidersHorizontal className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ivory/35" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                aria-label="ترتيب"
                className="h-12 appearance-none rounded-full border border-border bg-white/[0.03] py-2 pl-4 pr-10 text-xs text-ivory outline-none transition-colors hover:border-gold/40 focus:border-gold/60"
              >
                {(["مميز", "الأقل سعراً", "الأعلى سعراً"] as Sort[]).map((s) => (
                  <option key={s} value={s} className="bg-ink text-ivory">
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </Reveal>

      <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </AnimatePresence>
      </motion.div>

      {list.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-2xl border border-dashed border-white/10 py-20 text-center"
        >
          <p className="font-display text-2xl text-ivory/70">مفيش نتائج لـ «{query}»</p>
          <button
            onClick={() => {
              setQuery("")
              setFilter("الكل")
            }}
            className="mt-4 text-sm text-gold underline underline-offset-4"
          >
            إعادة ضبط البحث
          </button>
        </motion.div>
      )}
    </section>
  )
}

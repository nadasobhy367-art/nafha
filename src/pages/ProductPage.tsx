import * as React from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, Minus, Plus, ShoppingBag } from "lucide-react"
import { Badge } from "../components/ui/badge"
import { Button } from "../components/ui/button"
import { ProductCard } from "../components/ProductCard"
import { Reveal } from "../components/Reveal"
import { getProduct, priceFor, products } from "../data/products"
import { useCart } from "../store/cart"
import { egp } from "../lib/utils"

export function ProductPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const product = getProduct(slug)
  const { add, setOpen } = useCart()
  const [size, setSize] = React.useState<number>(50)
  const [qty, setQty] = React.useState(1)

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
    setSize(50)
    setQty(1)
  }, [slug])

  if (!product) {
    return (
      <div className="container flex min-h-[70svh] flex-col items-center justify-center gap-5 text-center">
        <p className="font-display text-4xl text-ivory">العطر ده مش موجود</p>
        <Button onClick={() => navigate("/")} variant="outline">
          رجوع للمتجر
        </Button>
      </div>
    )
  }

  const related = products.filter((p) => p.slug !== product.slug && p.category === product.category).slice(0, 3)
  const fallback = products.filter((p) => p.slug !== product.slug).slice(0, 3)
  const suggestions = related.length >= 2 ? related : fallback
  const price = priceFor(product, size)

  return (
    <div className="pt-[84px] sm:pt-[92px]">
      <div className="container py-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-xs text-ivory/45 transition-colors hover:text-gold-light"
        >
          <ArrowRight className="size-3.5" />
          رجوع
        </button>
      </div>

      <div className="container grid gap-10 pb-20 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-ivory"
        >
          <img
            src={product.image}
            alt={product.name}
            className="aspect-[4/5] h-full w-full object-cover"
          />
          {product.badge && (
            <Badge variant="solid" className="absolute right-4 top-4">
              {product.badge}
            </Badge>
          )}
        </motion.div>

        <div className="flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="text-[11px] tracking-[0.35em] text-gold/80">{product.category}</p>
            <h1 className="mt-3 font-display text-5xl leading-tight text-ivory sm:text-6xl">
              {product.name}
            </h1>
            <p className="mt-3 text-base text-ivory/55">{product.tagline}</p>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-display text-3xl text-gold">{egp(price)}</span>
              <span className="text-xs text-ivory/35">شامل الضريبة</span>
            </div>

            <p className="mt-6 max-w-prose text-sm leading-loose text-ivory/60">
              {product.description}
            </p>

            <div className="mt-7">
              <p className="mb-3 text-[11px] tracking-[0.25em] text-ivory/40">الحجم</p>
              <div className="flex gap-2">
                {[50, 100].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={
                      "rounded-xl border px-5 py-3 text-sm transition-all duration-300 " +
                      (size === s
                        ? "border-gold bg-gold/10 text-gold-light"
                        : "border-white/10 text-ivory/60 hover:border-gold/40")
                    }
                  >
                    {s} مل · {egp(priceFor(product, s))}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 rounded-full border border-white/15 px-1">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="grid size-9 place-items-center rounded-full text-ivory/70 transition-colors hover:bg-white/5"
                  aria-label="تقليل"
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="w-8 text-center text-sm tabular-nums">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="grid size-9 place-items-center rounded-full text-ivory/70 transition-colors hover:bg-white/5"
                  aria-label="زيادة"
                >
                  <Plus className="size-3.5" />
                </button>
              </div>
              <Button
                size="lg"
                className="flex-1 min-w-[200px]"
                onClick={() => {
                  add(product.slug, size, qty)
                  setOpen(true)
                }}
              >
                <ShoppingBag className="size-4" />
                أضف للسلة · {egp(price * qty)}
              </Button>
            </div>

            <div className="mt-10 grid gap-5 border-t border-white/10 pt-7 sm:grid-cols-3">
              {[
                ["المقدمة", product.notes.top],
                ["القلب", product.notes.heart],
                ["القاعدة", product.notes.base],
              ].map(([label, notes]) => (
                <div key={label as string}>
                  <p className="mb-2 text-[11px] tracking-[0.2em] text-gold/70">{label as string}</p>
                  <ul className="space-y-1 text-xs text-ivory/55">
                    {(notes as string[]).map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <section className="container border-t border-white/[0.07] py-20">
        <Reveal className="mb-10">
          <h2 className="font-display text-3xl text-ivory sm:text-4xl">ممكن يعجبك كمان</h2>
          <Link to="/" className="mt-2 inline-block text-xs text-gold/80 underline underline-offset-4">
            كل العطور
          </Link>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {suggestions.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  )
}

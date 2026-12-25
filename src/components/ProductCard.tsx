import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Plus } from "lucide-react"
import { Badge } from "./ui/badge"
import { useCart } from "../store/cart"
import { egp } from "../lib/utils"
import type { Product } from "../data/products"

export function ProductCard({ product }: { product: Product }) {
  const { add, setOpen } = useCart()

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-ivory">
        <Link to={`/product/${product.slug}`} className="block">
          <div className="relative aspect-[3/4] overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-silk group-hover:scale-[1.06]"
            />
            {product.badge && (
              <Badge variant="solid" className="absolute right-3 top-3 shadow-sm">
                {product.badge}
              </Badge>
            )}
          </div>
        </Link>

        <motion.div
          initial={false}
          className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-3 p-3 opacity-0 transition-all duration-400 ease-silk group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100"
        >
          <button
            onClick={() => {
              add(product.slug, 50, 1)
              setOpen(true)
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink/90 py-2.5 text-xs font-medium text-ivory backdrop-blur transition-colors hover:bg-ink"
          >
            <Plus className="size-3.5" />
            أضف للسلة · ٥٠ مل
          </button>
        </motion.div>
      </div>

      <div className="mt-3 px-1">
        <div className="flex items-baseline justify-between gap-2">
          <Link to={`/product/${product.slug}`} className="min-w-0">
            <h3 className="truncate font-display text-lg leading-tight text-ivory transition-colors group-hover:text-gold-light sm:text-xl">
              {product.name}
            </h3>
          </Link>
          <p className="shrink-0 text-xs text-gold sm:text-sm">{egp(product.price)}</p>
        </div>
        <p className="mt-1 text-[11px] tracking-wide text-ivory/40">{product.category}</p>
      </div>
    </motion.article>
  )
}

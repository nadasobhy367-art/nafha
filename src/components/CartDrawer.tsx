import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "./ui/sheet"
import { Button } from "./ui/button"
import { useCart } from "../store/cart"
import { getProduct, priceFor } from "../data/products"
import { egp } from "../lib/utils"

const FREE_SHIPPING = 1200

export function CartDrawer() {
  const { lines, open, setOpen, setQty, remove, subtotal, clear } = useCart()
  const [placed, setPlaced] = React.useState(false)

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : 60

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="left" className="flex w-full flex-col gap-0 p-0 sm:max-w-[420px]">
        <SheetHeader className="border-b border-ink/10 px-6 py-5">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="size-5 text-gold-deep" />
            سلة الشراء
          </SheetTitle>
          <SheetDescription>
            {lines.length === 0 ? "السلة فاضية لسه" : `${lines.length} عطر في السلة`}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {lines.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <div className="grid size-16 place-items-center rounded-full bg-ink/[0.04]">
                <ShoppingBag className="size-7 text-ink/25" />
              </div>
              <p className="text-sm text-ink/50">لسه مضفتش أي عطر. اختار من المتجر وابدأ.</p>
              <Button variant="ivory" className="bg-ink text-ivory hover:bg-ink-soft" onClick={() => setOpen(false)}>
                رجوع للمتجر
              </Button>
            </div>
          )}

          <AnimatePresence initial={false}>
            {lines.map((line) => {
              const p = getProduct(line.slug)
              if (!p) return null
              return (
                <motion.div
                  key={`${line.slug}-${line.size}`}
                  layout
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex gap-3 border-b border-ink/[0.07] py-4 last:border-0"
                >
                  <Link
                    to={`/product/${p.slug}`}
                    onClick={() => setOpen(false)}
                    className="size-20 shrink-0 overflow-hidden rounded-lg bg-ink/5"
                  >
                    <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display text-lg leading-tight text-ink">{p.name}</p>
                        <p className="mt-0.5 text-[11px] text-ink/45">
                          {p.category} · {line.size} مل
                        </p>
                      </div>
                      <button
                        onClick={() => remove(line.slug, line.size)}
                        aria-label="حذف"
                        className="rounded-full p-1.5 text-ink/30 transition-colors hover:bg-ink/5 hover:text-ink/70"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center gap-1 rounded-full border border-ink/15">
                        <button
                          onClick={() => setQty(line.slug, line.size, line.qty - 1)}
                          className="grid size-7 place-items-center rounded-full text-ink/60 transition-colors hover:bg-ink/5"
                          aria-label="تقليل"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="w-6 text-center text-xs tabular-nums text-ink">{line.qty}</span>
                        <button
                          onClick={() => setQty(line.slug, line.size, line.qty + 1)}
                          className="grid size-7 place-items-center rounded-full text-ink/60 transition-colors hover:bg-ink/5"
                          aria-label="زيادة"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                      <p className="text-sm font-medium text-ink">
                        {egp(priceFor(p, line.size) * line.qty)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        {lines.length > 0 && (
          <div className="border-t border-ink/10 bg-ivory px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-ink/60">
                <span>المجموع</span>
                <span className="tabular-nums">{egp(subtotal)}</span>
              </div>
              <div className="flex justify-between text-ink/60">
                <span>الشحن</span>
                <span>{shipping === 0 ? "مجاني" : egp(shipping)}</span>
              </div>
              {shipping > 0 && (
                <p className="text-[11px] text-gold-deep">
                  باقي {egp(FREE_SHIPPING - subtotal)} وتوصيل مجاني
                </p>
              )}
              <div className="flex justify-between border-t border-ink/10 pt-3 text-base font-medium text-ink">
                <span>الإجمالي</span>
                <span className="tabular-nums">{egp(subtotal + shipping)}</span>
              </div>
            </div>

            <Button
              className="mt-4 w-full bg-ink text-ivory hover:bg-ink-soft"
              size="lg"
              variant="ivory"
              onClick={() => setPlaced(true)}
            >
              إتمام الطلب
            </Button>

            <AnimatePresence>
              {placed && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 rounded-lg bg-gold/15 px-3 py-2 text-center text-[11px] leading-relaxed text-gold-deep"
                >
                  ده متجر تجريبي للعرض فقط — مش هيتعمل أي دفع أو شحن حقيقي.
                </motion.p>
              )}
            </AnimatePresence>

            <button
              onClick={() => {
                clear()
                setPlaced(false)
              }}
              className="mt-3 w-full text-center text-[11px] text-ink/40 underline underline-offset-4 hover:text-ink/70"
            >
              تفريغ السلة
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}

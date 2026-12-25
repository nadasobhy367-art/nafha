import * as React from "react"
import { Link } from "react-router-dom"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowLeft, Sparkles, Star } from "lucide-react"
import { Button } from "./ui/button"

export function Hero() {
  const ref = React.useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"])
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, 0])

  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" })

  const ease = [0.22, 1, 0.36, 1] as const

  return (
    <section ref={ref} className="relative overflow-hidden pt-[84px] sm:pt-[92px]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 right-1/4 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(198,161,91,0.16),transparent_65%)] blur-2xl" />
        <div className="absolute bottom-0 left-0 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(198,161,91,0.10),transparent_65%)] blur-2xl" />
      </div>

      <div className="container relative grid min-h-[calc(100svh-92px)] items-center gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-16">
        <motion.div style={{ opacity: fade }}>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-white/[0.03] px-4 py-1.5 text-[11px] tracking-[0.18em] text-gold-light"
          >
            <Sparkles className="size-3.5" />
            مجموعة شتاء 2026
          </motion.div>

          <h1 className="font-display text-[clamp(2.9rem,7.5vw,5.6rem)] leading-[0.98] tracking-tight">
            <motion.span
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease }}
              className="block text-ivory"
            >
              عطرٌ يبقى
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.34, ease }}
              className="block gold-text"
            >
              بعد أن تمرّ
            </motion.span>
          </h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.6, ease }}
            style={{ transformOrigin: "right" }}
            className="my-7 h-px w-36 gold-rule"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="max-w-lg text-balance text-base leading-relaxed text-ivory/60 sm:text-lg"
          >
            عطور شرقية وفرنسية وعود، مختارة بعناية ومعبّأة بكميات صغيرة. ثلاث مجموعات واثنا عشر
            تركيباً.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
          >
            <Button size="lg" onClick={() => scrollTo("#shop")}>
              تسوّق المجموعة
              <ArrowLeft className="size-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => scrollTo("#categories")}>
              تعرّف على المجموعات
            </Button>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-7"
          >
            {[
              ["12", "تركيبة"],
              ["3", "مجموعات"],
              ["48", "ساعة ثبات"],
            ].map(([n, label]) => (
              <div key={label}>
                <dt className="font-display text-2xl text-gold-light sm:text-3xl">{n}</dt>
                <dd className="mt-1 text-[11px] tracking-[0.15em] text-ivory/40">{label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div style={{ y: imgY }} className="relative mx-auto w-full max-w-[360px] lg:max-w-[430px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.3, ease }}
            className="relative"
          >
            <div className="absolute -inset-6 rounded-[36px] bg-[radial-gradient(circle_at_50%_40%,rgba(198,161,91,0.22),transparent_70%)] blur-xl" />
            <Link
              to="/product/nafhat-aldhahab"
              className="group relative block overflow-hidden rounded-[28px] border border-gold/20 bg-ink-soft shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]"
            >
              <img
                src="p/hero.jpg"
                alt="نفحة الذهب — زعفران وعنبر"
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-silk group-hover:scale-[1.04]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-5 pt-16">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] tracking-[0.3em] text-gold/80">الأكثر مبيعاً</p>
                    <p className="mt-1 font-display text-2xl text-ivory">نفحة الذهب</p>
                  </div>
                  <span className="flex items-center gap-1 rounded-full bg-gold px-3 py-1 text-[11px] font-medium text-ink">
                    <Star className="size-3" /> 4.9
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="absolute -left-3 top-8 rounded-2xl border border-gold/25 bg-ink/85 px-4 py-3 backdrop-blur sm:-left-6"
          >
            <p className="text-[10px] tracking-[0.2em] text-ivory/40">يبدأ من</p>
            <p className="font-display text-lg text-gold-light">980 ج.م</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

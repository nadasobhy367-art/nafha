import { motion } from "framer-motion"
import { Truck, BadgeCheck, Gift } from "lucide-react"
import { Hero } from "../components/Hero"
import { Categories } from "../components/Categories"
import { ProductGrid } from "../components/ProductGrid"
import { Reveal } from "../components/Reveal"

const features = [
  { icon: Truck, title: "توصيل خلال ٤٨ ساعة", text: "للقاهرة والجيزة، وباقي المحافظات في ٣ أيام." },
  { icon: BadgeCheck, title: "أصلي ومضمون", text: "كل قارورة بختامها، مع إمكانية الاستبدال خلال ١٤ يوم." },
  { icon: Gift, title: "تغليف هدايا", text: "تغليف أسود وذهبي مع كارت إهداء بالاسم، مجاناً." },
]

export function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <ProductGrid />

      <section id="why" className="scroll-mt-24 border-y border-white/[0.07] bg-ink-soft/40 py-20 sm:py-24">
        <div className="container">
          <Reveal className="mb-12 text-center">
            <p className="mb-3 text-[11px] tracking-[0.35em] text-gold/80">لماذا نفحة</p>
            <h2 className="font-display text-4xl text-ivory sm:text-5xl">تفاصيل صغيرة بتفرق</h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.1}>
                <div className="group h-full rounded-2xl border border-white/[0.07] bg-white/[0.02] p-7 transition-colors duration-500 hover:border-gold/30 hover:bg-white/[0.04]">
                  <div className="mb-5 grid size-12 place-items-center rounded-full border border-gold/25 bg-gold/10 text-gold">
                    <f.icon className="size-5" />
                  </div>
                  <h3 className="font-display text-2xl text-ivory">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/50">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-24 text-center sm:py-32">
        <Reveal>
          <motion.p className="mx-auto max-w-3xl font-display text-3xl leading-snug text-balance text-ivory sm:text-5xl">
            «العطر مش حاجة بتتشاف،
            <span className="gold-text"> هو آخر حاجة بتفضل في الأوضة</span> بعد ما تمشي.»
          </motion.p>
          <div className="mx-auto my-8 h-px w-24 gold-rule" />
          <p className="text-[11px] tracking-[0.3em] text-ivory/40">فلسفة نفحة</p>
        </Reveal>
      </section>
    </>
  )
}

import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"
import { Reveal } from "./Reveal"

const items = [
  { title: "شرقي", desc: "زعفران، عنبر، ورد ومسك", image: "p/cat-sharqi.jpg" },
  { title: "فرنسي", desc: "أناقة خفيفة وياسمين", image: "p/cat-faransi.jpg" },
  { title: "عود", desc: "عود ثقيل ودخان ودفء", image: "p/cat-oud.jpg" },
]

export function Categories() {
  return (
    <section id="categories" className="container scroll-mt-24 py-20 sm:py-28">
      <Reveal className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 text-[11px] tracking-[0.35em] text-gold/80">المجموعات</p>
          <h2 className="font-display text-4xl leading-tight text-ivory sm:text-5xl">
            ثلاث عائلات عطرية
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-ivory/50">
          اختر العائلة اللي تناسبك، وكل مجموعة لها تركيباتها الخاصة وثباتها المختلف.
        </p>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-3">
        {items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.1}>
            <Link
              to={`/#shop`}
              className="group relative block overflow-hidden rounded-2xl border border-white/[0.07]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <motion.img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover opacity-80 transition-all duration-700 ease-silk group-hover:scale-105 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                <div>
                  <h3 className="font-display text-2xl text-ivory">{item.title}</h3>
                  <p className="mt-1 text-xs text-ivory/55">{item.desc}</p>
                </div>
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-gold/40 text-gold transition-all duration-500 group-hover:bg-gold group-hover:text-ink">
                  <ArrowLeft className="size-4" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

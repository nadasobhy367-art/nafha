import { Link } from "react-router-dom"
import { AtSign, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-ink-soft/60">
      <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl text-ivory">نفحة</span>
            <span className="text-[10px] tracking-[0.35em] text-gold/70">NAFHA</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/45">
            متجر عطور شرقية وفرنسية وعود. تجربة تسوّق عربية، بتصميم بسيط وسريع على الموبايل.
          </p>
          <p className="mt-6 text-[11px] leading-relaxed text-ivory/30">
            هذا الموقع نموذج تجريبي (Demo) لعرض مهارات تطوير الواجهات. المنتجات والأسعار غير حقيقية،
            ولا يتم أي دفع أو شحن.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-[11px] tracking-[0.3em] text-gold/80">المتجر</h4>
          <ul className="space-y-2.5 text-sm text-ivory/55">
            <li>
              <Link to="/" className="transition-colors hover:text-ivory">
                الرئيسية
              </Link>
            </li>
            <li>
              <Link to="/" className="transition-colors hover:text-ivory">
                كل العطور
              </Link>
            </li>
            <li>
              <Link to="/" className="transition-colors hover:text-ivory">
                المجموعات
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-[11px] tracking-[0.3em] text-gold/80">تواصل</h4>
          <ul className="space-y-2.5 text-sm text-ivory/55">
            <li className="flex items-center gap-2">
              <Mail className="size-3.5 text-gold/60" /> hello@nafha.demo
            </li>
            <li className="flex items-center gap-2">
              <AtSign className="size-3.5 text-gold/60" /> @nafha.store
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/[0.06] py-6">
        <div className="container flex flex-col items-center justify-between gap-3 text-[11px] text-ivory/35 sm:flex-row">
          <p>© ٢٠٢٦ نفحة — كل الحقوق محفوظة.</p>
          <p>
            تصميم وتطوير{" "}
            <a
              href="https://nadasobhy367-art.github.io/portfolio/"
              target="_blank"
              rel="noreferrer"
              className="text-gold/80 underline underline-offset-4 hover:text-gold-light"
            >
              ندى صبحي
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

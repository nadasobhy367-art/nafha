import { useEffect } from "react"
import { Route, Routes, useLocation } from "react-router-dom"
import { CartProvider } from "./store/cart"
import { Nav } from "./components/Nav"
import { Footer } from "./components/Footer"
import { CartDrawer } from "./components/CartDrawer"
import { Home } from "./pages/Home"
import { ProductPage } from "./pages/ProductPage"

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (pathname === "/") window.scrollTo({ top: 0 })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <CartProvider>
      <div className="flex min-h-svh flex-col">
        <ScrollToTop />
        <Nav />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:slug" element={<ProductPage />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  )
}

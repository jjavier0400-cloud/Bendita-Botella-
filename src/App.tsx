import { useEffect, useMemo, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AgeGate } from './components/AgeGate'
import { Catalog } from './components/Catalog'
import { Combos } from './components/Combos'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { HowToOrder } from './components/HowToOrder'
import { MiniCart } from './components/MiniCart'
import { StickyCartBar } from './components/StickyCartBar'
import { VipSpotlight } from './components/VipSpotlight'
import { PRODUCTS, type Category } from './data/catalog'
import { CartProvider, useCart } from './hooks/useCart'
import { AGE_STORAGE_KEY } from './lib/cart'
import { buildWhatsAppUrl } from './lib/whatsapp'

gsap.registerPlugin(ScrollTrigger)

function Storefront() {
  const { count } = useCart()
  const [ageOk, setAgeOk] = useState(() => localStorage.getItem(AGE_STORAGE_KEY) === 'yes')
  const [cartOpen, setCartOpen] = useState(false)
  const [category, setCategory] = useState<'Todos' | Category>('Todos')
  const [query, setQuery] = useState('')
  const [vipOnly, setVipOnly] = useState(false)

  const reduceMotion = useMemo(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  useEffect(() => {
    document.body.classList.toggle('has-cart-bar', count > 0 && !cartOpen)
    return () => document.body.classList.remove('has-cart-bar')
  }, [count, cartOpen])

  useEffect(() => {
    if (!ageOk || reduceMotion) {
      document.querySelectorAll('.reveal').forEach((node) => {
        ;(node as HTMLElement).style.opacity = '1'
        ;(node as HTMLElement).style.transform = 'none'
      })
      return
    }

    const ctx = gsap.context(() => {
      gsap.from('.hero-copy > *', {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power2.out',
      })
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {
        gsap.to(element, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
          },
        })
      })
    })

    return () => ctx.revert()
  }, [ageOk, reduceMotion, category, query, vipOnly])

  function scrollToCatalog() {
    document.getElementById('catalogo')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  function handleWhatsApp() {
    if (count > 0) {
      setCartOpen(true)
      return
    }
    window.open(
      buildWhatsAppUrl('Hola, Bendita Botella. Quiero hacer un pedido.'),
      '_blank',
      'noopener,noreferrer',
    )
  }

  function viewVip() {
    setVipOnly(true)
    setCategory('Todos')
    setQuery('')
    scrollToCatalog()
  }

  function selectVip(productId: string) {
    const product = PRODUCTS.find((item) => item.id === productId)
    setVipOnly(true)
    setCategory('Todos')
    setQuery(product?.name ?? '')
    scrollToCatalog()
  }

  return (
    <>
      {!ageOk ? <AgeGate onVerified={() => setAgeOk(true)} /> : null}
      <Header onOpenCart={() => setCartOpen(true)} />
      <Hero onWhatsApp={handleWhatsApp} />
      <Combos />
      <Catalog
        category={category}
        query={query}
        vipOnly={vipOnly}
        onCategory={setCategory}
        onQuery={(value) => {
          setVipOnly(false)
          setQuery(value)
        }}
        onClearVip={() => setVipOnly(false)}
      />
      <VipSpotlight onViewVip={viewVip} onSelect={selectVip} />
      <HowToOrder />
      <Footer />
      <StickyCartBar visible={!cartOpen} onOpen={() => setCartOpen(true)} />
      <MiniCart open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}

export default function App() {
  return (
    <CartProvider>
      <Storefront />
    </CartProvider>
  )
}

import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { PRICES } from './storeData'

function buyNow(priceId){
  // Client-side redirect to Stripe Checkout (simple)
  window.location.href = `https://checkout.stripe.com/pay/${priceId}`;
}

function ProductCard({p}) {
  return (
    <div className="store-card card">
      <h3>{p.title}</h3>
      <p className="price">{p.displayPrice}</p>
      <button onClick={()=>buyNow(p.priceId)} className="buy-btn">Buy Now</button>
    </div>
  )
}

function App(){
  const [cart] = useState([]) // cart placeholder (extendable)

  const products = [
    { id: 'mixta', title: 'Mixtape A', priceId: PRICES.MIXTAPE_A, displayPrice: '$5' },
    { id: 'mixtb', title: 'Mixtape B', priceId: PRICES.MIXTAPE_B, displayPrice: '$7' },
    { id: 'mixtc', title: 'Mixtape C', priceId: PRICES.MIXTAPE_C, displayPrice: '$10' },
    { id: 'tee', title: 'They Krave Tee', priceId: PRICES.TSHIRT, displayPrice: '$15' },
    { id: 'hood', title: 'KRAVE Hoodie', priceId: PRICES.HOODIE, displayPrice: '$25' },
    { id: 'phood', title: 'Premium Hoodie', priceId: PRICES.PREMIUM_HOODIE, displayPrice: '$40' },
    { id: 'poster', title: 'Poster', priceId: PRICES.POSTER, displayPrice: '$10' },
    { id: 'sticker', title: 'Sticker Pack', priceId: PRICES.STICKER, displayPrice: '$3' }
  ]

  return (
    <div className="app">
      <header className="site-header">
        <img src="/assets/header-logo.png" alt="They Krave" className="logo"/>
        <h1>They Krave For Me Radio — Store</h1>
      </header>

      <main>
        <section className="store-grid">
          {products.map(p=> <ProductCard key={p.id} p={p} />)}
        </section>

        <section className="services">
          <h2>Artist Services</h2>
          <div className="store-grid">
            <ProductCard p={{title:'Homepage Post', priceId:PRICES.HOMEPAGE_POST, displayPrice:'$50'}}/>
            <ProductCard p={{title:'Interview', priceId:PRICES.INTERVIEW, displayPrice:'$75'}}/>
            <ProductCard p={{title:'Spotlight', priceId:PRICES.SPOTLIGHT, displayPrice:'$100'}}/>
            <ProductCard p={{title:'Rotation', priceId:PRICES.ROTATION, displayPrice:'$100'}}/>
          </div>
        </section>

        <footer className="site-footer">
          <p>© They Krave For Me Radio</p>
        </footer>
      </main>
    </div>
  )
}

const root = createRoot(document.getElementById('root'))
root.render(<App />)

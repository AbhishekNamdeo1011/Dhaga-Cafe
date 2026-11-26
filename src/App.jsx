import React from 'react'
import cafe from './cafes/active.js'
import Brand from './components/Brand.jsx'
import Header from './components/Header.jsx'
import useMotion from './hooks/useMotion.js'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Featured from './sections/Featured.jsx'
import Menu from './sections/Menu.jsx'
import Services from './sections/Services.jsx'
import Gallery from './sections/Gallery.jsx'
import Guests from './sections/Guests.jsx'
import Reservations from './sections/Reservations.jsx'
import Visit from './sections/Visit.jsx'
export default function App() {
  useMotion()
  return (
    <div id="top">
      <a className="skip" href="#menu">
        {cafe.ui.skip}
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Featured />
        <Menu />
        <Services />
        <Gallery />
        <Guests />
        <Reservations />
        <Visit />
      </main>
      <footer className="flex items-center justify-between flex-wrap gap-5">
        <Brand />
        <a className="textlink" href="#top">
          {cafe.ui.back}
        </a>
      </footer>
    </div>
  )
}

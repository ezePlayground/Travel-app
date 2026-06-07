import HeaderNav from './components/HeaderNav'
import Hero from './components/Hero'
import Overview from './components/Overview'
import ItineraryTimeline from './components/ItineraryTimeline'
import PlacesSection from './components/PlacesSection'
import DrivingNotes from './components/DrivingNotes'
import LocalTips from './components/LocalTips'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-stonepaper text-ink">
      <a
        href="#overview"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-forest focus:shadow-card"
      >
        Saltar al contenido
      </a>
      <HeaderNav />
      <main>
        <Hero />
        <Overview />
        <ItineraryTimeline />
        <PlacesSection />
        <DrivingNotes />
        <LocalTips />
      </main>
      <Footer />
    </div>
  )
}

export default App

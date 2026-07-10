import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Booking from './components/Booking.jsx'
import Beats from './components/Beats.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-base">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Booking />
        <Beats />
      </main>
      <Footer />
    </div>
  )
}

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Chips from './components/Chips'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Chips />
      </main>
      <Footer />
    </div>
  )
}
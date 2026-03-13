import Header from './components/Header'
import Hero from './components/Hero'
import Process from './components/Process'
import About from './components/About'
import Packages from './components/Packages'
import ExtraServices from './components/ExtraServices'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <main>
        <Hero />
        <Process />
        <About />
        <Packages />
        <ExtraServices />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App

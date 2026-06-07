import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Gallery from './components/Gallery'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        {/*
          A hero a fenti komponensben "fixed" pozícióban van rögzítve.
          Ez a térkitöltő ugyanakkora helyet biztosít a normál dokumentum-
          folyamban, mint a hero magassága — így amikor a felhasználó
          továbbgörget, a kép a helyén marad ("megáll"), a következő szekció
          pedig fölécsúszik, mintha a teljes oldalt görgetnénk.
        */}
        <div aria-hidden="true" className="h-screen w-full" />

        <div className="relative z-10 rounded-t-[2.5rem] bg-zinc-950 shadow-[0_-40px_80px_-20px_rgba(0,0,0,0.6)]">
          <Gallery />
          <About />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  )
}

export default App

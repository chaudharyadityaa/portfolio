import BackgroundCanvas from './components/BackgroundCanvas.tsx'
import FloatingControls from './components/FloatingControls.tsx'
import Footer from './components/Footer.tsx'
import Navbar from './components/Navbar.tsx'
import Preloader from './components/Preloader.tsx'
import ScrollProgress from './components/ScrollProgress.tsx'
import ScrollToTop from './components/ScrollToTop.tsx'
import SectionDivider from './components/SectionDivider.tsx'
import SmoothScroll from './components/SmoothScroll.tsx'
import TechMarquee from './components/TechMarquee.tsx'
import { useMagneticButtons } from './hooks/useMagneticButtons.ts'
import About from './sections/About.tsx'
import Contact from './sections/Contact.tsx'
import Experience from './sections/Experience.tsx'
import Hero from './sections/Hero.tsx'
import Projects from './sections/Projects.tsx'
import Skills from './sections/Skills.tsx'

export default function App() {
  useMagneticButtons()

  return (
    <>
      <Preloader />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-volt focus:px-4 focus:py-2 focus:text-ink-950"
      >
        Skip to content
      </a>
      <BackgroundCanvas />
      <SmoothScroll />
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <SectionDivider />
        <Experience />
        <TechMarquee />
        <Skills />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
      <FloatingControls />
    </>
  )
}
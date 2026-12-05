import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import LanguageBar from './components/LanguageBar.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Work from './components/Work.jsx';
import { Tools, Timeline, Contact, Footer } from './components/Closing.jsx';
import { MotionProvider, MotionToggle } from './components/motion.jsx';

export default function App() {
  return (
    <MotionProvider>
      <Nav />
      <main id="main">
        <Hero />
        <LanguageBar />
        <Work />
        <Services />
        <About />
        <Tools />
        <Timeline />
        <Contact />
      </main>
      <Footer />
      <MotionToggle />
    </MotionProvider>
  );
}

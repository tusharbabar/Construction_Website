import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Services from './components/Services';
import Comparison from './components/Comparison';
import Projects from './components/Projects';
import Estimator from './components/Estimator';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWidget from './components/FloatingWidget';
import './App.css';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
      easing: 'ease-out-cubic',
      offset: 50,
    });
  }, []);

  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Comparison />
        <Projects />
        <Estimator />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingWidget />
    </div>
  );
}

export default App;

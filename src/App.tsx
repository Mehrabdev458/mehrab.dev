
import { ThemeProvider } from './context/ThemeContext';
import { LoadingScreen } from './components/LoadingScreen';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { ScrollToTop } from './components/ScrollToTop';

// Sections
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Services } from './sections/Services';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { Testimonials } from './sections/Testimonials';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';

function App() {
  return (
    <ThemeProvider>
      {/* Premium Loading Screen */}
      <LoadingScreen />
      
      {/* Custom Cursor Glow Effect */}
      <CustomCursor />
      
      {/* Main Layout */}
      <div className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen transition-colors duration-300 antialiased overflow-x-hidden">
        
        {/* Sticky frosted glass navbar */}
        <Navbar />

        {/* Portfolio Sections */}
        <main>
          <Hero />
          <About />
          <Skills />
          <Services />
          <Experience />
          <Projects />
          <Testimonials />
          <Contact />
        </main>

        {/* Detailed footer */}
        <Footer />

        {/* Back to top button */}
        <ScrollToTop />
        
      </div>
    </ThemeProvider>
  );
}

export default App;

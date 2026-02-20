import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Destinations } from './components/Destinations';
import { WhyChooseUs } from './components/WhyChooseUs';
import { TourPackages } from './components/TourPackages';
import { Reviews } from './components/Reviews';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/sonner';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
          <Header />
          <main>
            <Hero />
            <Destinations />
            <WhyChooseUs />
            <TourPackages />
            <Reviews />
            <About />
            <Contact />
          </main>
          <Footer />
          <Toaster position="top-right" richColors />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

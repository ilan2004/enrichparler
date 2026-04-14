import './index.css';
import Header from './components/Header';
import Hero from './components/Hero';
import StatsBanner from './components/StatsBanner';
import PackagesSlider from './components/PackagesSlider';
import StickyCards from './components/StickyCards';
import AboutUs from './components/AboutUs';
import Testimonials from './components/Testimonials';
import ExperienceGrid from './components/ExperienceGrid';
import BlogSection from './components/BlogSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <StatsBanner />
        <PackagesSlider />
        <StickyCards />
        <AboutUs />
        <Testimonials />
        <ExperienceGrid />
        <BlogSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}

export default App;

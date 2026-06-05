import Nav from './components/Nav';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import About from './components/About';
import Programs from './components/Programs';
import Timeline from './components/Timeline';
import Gallery from './components/Gallery';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import MapSection from './components/MapSection';
import Partners from './components/Partners';
import News from './components/News';
import FAQ from './components/FAQ';
import GetInvolved from './components/GetInvolved';
import ContactStrip from './components/ContactStrip';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

export default function App() {
  return (
    <div className="site">
      <Nav />
      <Hero />
      <StatsBar />
      <About />
      <Programs />
      <Timeline />
      <Gallery />
      <Team />
      <Testimonials />
      <MapSection />
      <Partners />
      <News />
      <FAQ />
      <GetInvolved />
      <ContactStrip />
      <Footer />
      <BackToTop />
    </div>
  );
}

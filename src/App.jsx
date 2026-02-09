import Hero from './components/Hero';
import NavBar from './components/Navbar';
import ProductViewer from './components/ProductViewer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import Showcase from './components/Showcase';
import Performace from './components/Performace';
import Features from './components/Features';
import Footer from './components/Footer';
import Highlights from './components/Highlights';

gsap.registerPlugin(ScrollTrigger);

function App() {
  return (
    <main>
      <NavBar />
      <Hero />
      <ProductViewer />
      <Showcase />
      <Performace />
      <Features />
      <Highlights />
      <Footer />
    </main>
  );
}

export default App;

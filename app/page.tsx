import {Header } from '../components/Header';
import { HeroSlider } from '../components/HeroSlider';
import {About} from "../components/About";
import { Departments } from '../components/Departments';
import { News } from '../components/News';
import { Research } from '../components/Research';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSlider />
      <About />
      <Departments />
      <Research />
      <News />
      <Contact />
      <Footer />
    </div>
  );
}

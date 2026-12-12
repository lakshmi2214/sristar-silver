import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import About from '../pages/About';
import Products from '../pages/Products';
import Process from '../pages/Process';
import SilverRate from '../pages/SilverRate';
import WhyChooseUs from '../pages/WhyChooseUs';
import Branches from '../pages/Branches';
import Contact from '../pages/Contact';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/what-we-buy" element={<Products />} />
      <Route path="/process" element={<Process />} />
      <Route path="/silver-rate" element={<SilverRate />} />
      <Route path="/why-choose-us" element={<WhyChooseUs />} />
      <Route path="/branches" element={<Branches />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}

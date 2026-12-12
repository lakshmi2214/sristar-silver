import ScrollToTop from '../components/ScrollToTop';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

export default function MainLayout({ children }) {
  return (
    <>
      <ScrollToTop />
      <header className="ss-header">
        <Navbar />
      </header>
      <main>{children}</main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import Advantages from '../components/Advantages';
import ComparisonTable from '../components/ComparisonTable';
import HowToRent from '../components/HowToRent';
import ElectricFleet from '../components/ElectricFleet';
import ImportExport from '../components/ImportExport';
import BePartner from '../components/BePartner';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Categories />
      <Advantages />
      <ComparisonTable />
      <HowToRent />
      <ElectricFleet />
      <ImportExport />
      <BePartner />
      <FAQ />
      <Footer />
    </div>
  );
}

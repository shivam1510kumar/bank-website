import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';

import AccountsSection from './components/AccountsSection';
import ContactSection from './components/ContactSection';
import FeaturesSection from './components/FeaturesSection';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import NewsTicker from './components/NewsTicker';
import ServicesSection from './components/ServicesSection';
import Together from './components/Together';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <NewsTicker />
              <Together />
              <AccountsSection />
              <FeaturesSection />
              <ServicesSection />
              <ContactSection />
              <Footer />
            </>
          }
        />

      </Routes>
    </Router>
  );
}

export default App;

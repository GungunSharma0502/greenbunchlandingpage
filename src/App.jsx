import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Components/Home';
import Footer from './Components/Footer';
import Privacy from './Components/PrivacyPolicy';
import TermsAndConditions from './Components/TermsAndConditions';
import ScrollToTop from './Components/ScrollToTop';
import Contact from './Components/Contact';
import './App.css'
function App(){
  return(
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
           <Route path="/privacy-policy" element={<Privacy />} />
           <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </Router>
    </>
  )
}

export default App;

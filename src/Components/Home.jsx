import BeginSection from "./BeginSection";
import Features from "./GreenBunchFeatures";

import HeroSection from "./HeroSection";

import Statistics from "./Statistics";

import Testimonials from "./Testimonials";
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function Home(){
  return(
    <>
   
    <HeroSection/>
    <Statistics/>
    <Features/>
    
    <BeginSection/>
    <Testimonials/>
    
   
    </>
  )
}
export default Home;
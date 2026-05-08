// import { useState } from 'react'
import Banner from "./Components/Home/Banner";
import Body from "./Components/Home/Body";
import Subject from "./Components/Home/Subject";
import Schooltime from "./Components/Home/schooltime";
import Certificate from "./Components/Home/Certificate";
import Carousel from "./Components/Home/Carousel";
import Stats from "./Components/Home/stats";
import FacilitySection from "./Components/Home/FacilitySection";
import Footer from "./Components/Home/FooterSection";

function App() {
  return (
    <div>
      <Banner />
      <Body />
      <Subject />
      <Schooltime />
      <Certificate />
      <Carousel />
      <Stats />
      <FacilitySection />
      <Footer />
    </div>
  );
}

export default App;

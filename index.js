import React from "react";
import Navbar from "../components/navbar"; // go up one level
import Hero from "../components/hero";
import Carousel from "../components/carousel";
import About from "../components/about";
import Services from "../components/services";
import Contact from "../components/contact";
import Footer from "../components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Carousel />
      <About />
      <Services />
      <Contact />
      <Footer />
    </>
  );
}

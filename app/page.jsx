import AboutZento from "@/components/AboutZento";
import Hero from "@/components/home/Hero";
import Pricing from "@/components/home/Pricing";
import StickyBar from "@/components/StickyBar";
import React from "react";

const page = () => {
  return (
    <div>
      <Hero />
      <Pricing />
      <AboutZento />
      {/* <StickyBar /> */}
    </div>
  );
};

export default page;

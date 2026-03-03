"use client";
import React, { useRef } from "react";
import placeholder from "../../public/placeholder.png";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import CustomBtn from "../CustomBtn";
import { product } from "@/api";

const Hero = () => {
  const item = product;

  const nameParts = item.name.split(" ");
  const firstPart = nameParts[0];
  const secondPart = nameParts.slice(1).join(" ");

  useGSAP(() => {
    const el = "#hero-product-image";

    gsap.to(el, {
      scale: 1,
      opacity: 1,
      duration: 1.4,
      ease: "elastic.out(1, 0.4)",
    });

    function float() {
      gsap.to(el, {
        x: gsap.utils.random(-10, 10),
        y: gsap.utils.random(-15, 15),
        rotation: gsap.utils.random(-3, 3),
        duration: gsap.utils.random(2, 3.5),
        ease: "sine.inOut",
        onComplete: float,
      });
    }

    float();

    gsap.fromTo(
      "#hero .stagger",
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        delay: 0.5,
        stagger: 0.3,
        ease: "power4.out",
      },
    );
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden mesh bg-background dark:bg-background-dark text-black dark:text-white py-20"
    >
      {/* <!-- Background Decorative Text (Large Typography) --> */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none overflow-hidden bg-transparent lg:font-bold">
        <h2 className="hero-title text-[20vw] opacity-[0.03] dark:opacity-[0.01]  whitespace-nowrap leading-none uppercase text-charcoal dark:text-white">
          OFFICIAL STORE
        </h2>
        <h2 className="hero-title text-[20vw] opacity-[0.03] dark:opacity-[0.01]  whitespace-nowrap leading-none uppercase text-charcoal dark:text-white">
          zento bd
        </h2>
      </div>

      {/* <!-- BEGIN: Hero Content --> */}
      <section className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 items-center justify-items-center text-center">
        {/* <!-- Main Heading (Split layout effect via typography) --> */}
        <div className="relative w-full mb-4">
          <h1 className=" stagger opacity-0 hero-title text-4xl xs:text-5xl  sm:text-7xl md:text-8xl xl:text-[10rem] uppercase font-black tracking-tighter leading-none  text-charcoal dark:text-white">
            <span className="">{firstPart} </span>
            <span className="text-primary">{secondPart}</span>
          </h1>
        </div>

        {/* <!-- Centered Product Image Container --> */}
        <div className="relative group my-8 w-70 md:w-100">
          <Image
            alt="Aura One Premium Headphones"
            height="auto"
            width="auto"
            className="w-full h-full scale-0 opacity-0 relative  aspect-square object-cover rounded-2xl drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)] "
            id="hero-product-image"
            src={item.image}
          />
        </div>

        {/* <!-- CTA and Subtext --> */}
        <div
          className="flex flex-col items-center gap-8  "
          data-purpose="hero-cta-area"
        >
          <p className="stagger opacity-0 max-w-md text-gray-600 text-sm md:text-base leading-relaxed font-medium tracking-wide uppercase">
            {item.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 items-center stagger opacity-0">
            <CustomBtn
              text={`Order Now - tk${item.price}`}
              className={`flex items-center `}
            />
            <a
              href="#about"
              className="text-xs uppercase tracking-widest font-bold border-b border-black/20 pb-1 hover:border-orange-500 transition-colors text-black dark:text-white"
            >
              View Specs
            </a>
          </div>
        </div>
      </section>
      {/* <!-- END: Hero Content --> */}
    </section>
  );
};

export default Hero;

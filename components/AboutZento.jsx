import React from "react";
import Container from "./Container";
import { FaBoxOpen, FaThumbsUp, FaTruck, FaHeadset } from "react-icons/fa";

const AboutZento = () => {
  const features = [
    {
      icon: <FaBoxOpen />,
      title: "Wide Product Range",
      desc: "Explore a variety of products carefully selected to meet your everyday needs.",
    },
    {
      icon: <FaThumbsUp />,
      title: "Quality You Can Trust",
      desc: "We focus on delivering reliable products with consistent quality.",
    },
    {
      icon: <FaTruck />,
      title: "Fast Delivery",
      desc: "Quick and secure delivery to ensure a smooth shopping experience.",
    },
    {
      icon: <FaHeadset />,
      title: "Friendly Support",
      desc: "Our team is always here to help with your questions and concerns.",
    },
  ];

  return (
    <section className="py-20 bg-white dark:bg-slate-900/50">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-black mb-4">
            Why Choose <span className="text-primary">ZentoBD</span>?
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Premium sound. Trusted service. Unmatched experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-8 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 hover:border-primary/50 transition-colors group flex flex-col h-full"
            >
              <div className="w-14 aspect-square  bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                <span className="material-symbols-outlined text-3xl">
                  {feature.icon}
                </span>
              </div>

              <h4 className="text-xl font-bold mb-3 grow ">{feature.title}</h4>

              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default AboutZento;

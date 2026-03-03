import { product } from "@/api";
import React from "react";
import Container from "../Container";

const Pricing = () => {
  const item = product;
  return (
    <section className="py-12 bg-white dark:bg-black capitalize">
      <Container
        className={`flex flex-col md:flex-row items-center justify-between p-3 xs:p-5 sm:p-8 bg-background dark:bg-background-dark rounded-3xl border border-primary/10 shadow-sm`}
      >
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <p className="text-primary font-bold mb-1">
            Limited Time Launch Offer
          </p>
          <h3 className="text-2xl font-bold">Get {item.discount}% off today</h3>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right">
            <span className="text-slate-400 line-through text-lg">
              tk {item.price}
            </span>
            <div className="text-4xl font-black text-slate-900 dark:text-white">
              tk {item.priceAfterDiscount}
            </div>
          </div>
          <div className="bg-primary text-white px-4 py-2 rounded-xl font-black transform rotate-3">
            -{item.discount}%
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Pricing;

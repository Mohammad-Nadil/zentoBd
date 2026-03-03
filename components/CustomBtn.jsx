import React from "react";

const CustomBtn = ({ children, text, className, onClick, type }) => {
  return (
    <button
      type={`${type || "button"}`}
      onClick={onClick}
      className={`bg-linear-to-br from-primary to-primary/40 hover:scale-105 transition-all duration-300 ease-in-out px-8 py-5 rounded-full text-white font-bold capitalize tracking-widest text-xs hover:animate-pulse ${className}`}
    >
      {children || text}
    </button>
  );
};

export default CustomBtn;


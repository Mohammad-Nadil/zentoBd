import React from "react";

const Container = ({ children, className }) => {
  return (
    <div
      className={`max-w-7xl mx-auto px-3 sm:px-6 lg:px-8  relative ${className}`}
    >
      {children}
    </div>
  );
};

export default Container;

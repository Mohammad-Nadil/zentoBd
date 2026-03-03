import React from "react";

const StickyBar = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 lg:hidden z-50">
      <div className="glass-effect rounded-2xl p-4 shadow-2xl border border-primary/20 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">
            Total Price
          </span>
          <span className="text-xl font-black">$299.00</span>
        </div>
        <button className="px-8 py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/30">
          Order Now
        </button>
      </div>
    </div>
  );
};

export default StickyBar;

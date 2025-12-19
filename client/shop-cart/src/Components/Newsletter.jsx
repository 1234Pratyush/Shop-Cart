import React from "react";

const Newsletter = () => {
  return (
    <section className="w-full my-14 flex justify-center ">
      <div className="w-full max-w-6xl px-6">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold">Join Newsletter</h2>

          <p className="text-sm text-slate-600 mt-2">
            Subscribe to get exclusive deals, new arrivals, and insider updates
            delivered <br /> straight to your inbox every week.
          </p>

          {/* Input with Button */}
          <div className="mt-10 flex justify-center">
            <div className="relative w-full max-w-md ">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full rounded-full border border-gray-300 py-4 
                pl-5 pr-36 text-sm bg-slate-100 outline-none "
              />

              <button className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-green-500 px-5 py-3 text-sm font-semibold cursor-pointer hover:scale-105 text-white  transition">
                Get Updates
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;

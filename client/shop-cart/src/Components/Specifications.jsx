import React from "react";

const specifications = [
  {
    id: 1,
    title: "Free Shipping",
    description:
      "Enjoy fast, free delivery on every order — no conditions, just reliable doorstep.",
    bg: "bg-[#05DF7210]",
  },
  {
    id: 2,
    title: "7 Days Easy Return",
    description: "Change your mind? No worries. Return any item within 7 days.",
    bg: "bg-[#FF890410]",
  },
  {
    id: 3,
    title: "24/7 Customer Support",
    description:
      "Our support team is always available to help you with any queries.",
    bg: "bg-[#A684FF10]",
  },
];

const Specifications = () => {
  return (
    <section className="w-full my-14 flex justify-center">
      <div className="w-full max-w-6xl px-6">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold">Our Specifications</h2>

          <p className="text-sm text-slate-600 mt-2">
            We offer top-tier service and convenience to ensure your shopping
            experience is <br></br>smooth, secure, and completely hassle-free.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 cursor-pointer">
          {specifications.map((item) => (
            <div
              key={item.id}
              className={`rounded-xl p-6 text-center transition hover:shadow-md ${item.bg}`}
            >
              <h3 className="text-lg font-semibold text-gray-800">
                {item.title}
              </h3>

              <p className="text-sm text-slate-600 mt-3 ">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specifications;

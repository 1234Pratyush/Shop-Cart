import React from "react";

const Main = () => {
  return (
    <main className="mt-10 px-6">
      <div className="flex gap-6">
        {/* Left Big Section */}
        <div className="w-2/3 h-[420px] rounded-xl  bg-[var(--color-green-200)] mx-8 "></div>

        {/* Right Side Sections */}
        <div className="w-1/4 flex flex-col gap-6">
          <div className="h-[200px] rounded-xl  bg-[var(--color-orange-200)]">
          </div>
          <div className="h-[200px] rounded-xl  bg-[var(--color-blue-200)]"></div>
        </div>
      </div>
    </main>
  );
};

export default Main;

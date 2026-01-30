import React from "react";
import { CornerDownRight } from "lucide-react";

const Navbar = () => {
  return (
    <div className="p-8 px-15 flex items-center justify-between">
      <h1 className="uppercase bg-black text-white border-black w-fit rounded-4xl p-2 px-3 text-[15px] tracking-wide">
        Target audience
      </h1>
      <button className="flex gap-1 hover:cursor-pointer uppercase text-[15px] tracking-wider  rounded-4xl p-2">
        <CornerDownRight />
        digital banking platform
      </button>
    </div>
  );
};

export default Navbar;

import React from "react";
import { ArrowUpRight } from "lucide-react";
const LeftContent = () => {
  return (
    <div className="flex flex-col justify-between h-full w-[25%]">
      <div className="">
        <h1 className="text-[45px]/13 font-bold pb-5">
          Prospective customer segmentation
        </h1>
        <p className="text-gray-800">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odio totam
          magni eveniet sapiente voluptates libero amet voluptatibus quis illo
          blanditiis.
        </p>
      </div>
      <div></div>
      <ArrowUpRight size={75} />
    </div>
  );
};

export default LeftContent;

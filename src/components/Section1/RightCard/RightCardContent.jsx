import React from "react";
import { ArrowRight } from "lucide-react";
const RightCardContent = (props) => {
  return (
    <div>
      <div className="absolute top-0 left-0 h-full w-full  p-7 flex flex-col justify-between">
        <h2 className="bg-white rounded-full h-10 w-10 flex justify-center items-center text-xl">
          {props.id + 1}
        </h2>
        <div>
          <p className="mb-9 text-lg leading-5 text-white">
            {props.intro ||
              "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cumque,iste ut! Nam dolorum, natus at rem dolorem ex neque! Quasi."}
          </p>
          <div className="flex justify-between">
            <button className="bg-blue-600 text-white font-semibold px-7 py-2 rounded-full whitespace-nowrap">
              {props.tag || "Satisfied"}
            </button>
            <button className="bg-blue-600 text-white font-semibold px-7 py-2 rounded-full">
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;

import React from "react";

import RightCardContent from "./RightCardContent";

const RightCard = (props) => {
  return (
    <div
      id="scroll"
      className="h-[95%] shrink-0 rounded-4xl m-2.5 w-[30%] overflow-hidden relative  border"
    >
      <img
        className="h-full w-full object-cover"
        src={
          props.img.img ||
          "https://images.unsplash.com/photo-1579047917338-a6a69144fe63?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z29vZCUyMGpvYnxlbnwwfHwwfHx8MA%3D%3D"
        }
        alt=""
      />
      <RightCardContent
        id={props.id}
        tag={props.img.tag}
        intro={props.img.intro}
      />
    </div>
  );
};

export default RightCard;

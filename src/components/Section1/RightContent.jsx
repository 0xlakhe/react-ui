import React from "react";
import RightCard from "./RightCard/RightCard";

const RightContent = (props) => {
  return (
    <div id="right" className="flex overflow-x-auto gap-2 w-[75%]">
      {props.users.map(function (items, idx) {
        return <RightCard key={idx} id={idx} img={items} />;
      })}
    </div>
  );
};

export default RightContent;

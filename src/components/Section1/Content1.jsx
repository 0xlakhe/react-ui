import React from "react";
import LeftContent from "./LeftContent";
import RightContent from "./RightContent";

const Content1 = (props) => {
  return (
    <div className="h-[90vh] flex justify-between p-10 px-15 gap-10 ">
      <LeftContent />
      <RightContent users={props.users} />
    </div>
  );
};

export default Content1;

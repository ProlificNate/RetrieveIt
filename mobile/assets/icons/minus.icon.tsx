import React from "react";
import { BaseComponentProps } from "@/types";
// import { setPropertyValue } from "@/lib/utils/setDefaultValue";

const Minus: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className={className}
    >
      <path
        d="M2.91602 7H11.0827"
        // stroke={setPropertyValue(className, "stroke", "#007DFB").property}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Minus;

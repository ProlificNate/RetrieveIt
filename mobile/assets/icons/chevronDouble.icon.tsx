import React from "react";

import { BaseComponentProps } from "@/types";

const ChevronDouble: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className={className}
    >
      <path
        d="M8.66667 11.3333L12 8L8.66667 4.66667M4 11.3333L7.33333 8L4 4.66667"
        stroke="#007DFB"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ChevronDouble;

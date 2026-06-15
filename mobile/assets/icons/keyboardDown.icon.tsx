import React from "react";

import { BaseComponentProps } from "@/types";

const KeyboardDownIcon: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M7.5 11.25L15 18.75L22.5 11.25"
        stroke="#101828"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default KeyboardDownIcon;

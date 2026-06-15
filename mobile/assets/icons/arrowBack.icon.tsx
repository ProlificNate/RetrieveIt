import React from "react";

import { BaseComponentProps } from "@/types";

const ArrowBack: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="30"
      height="31"
      viewBox="0 0 30 31"
      fill="none"
    >
      <path
        d="M25 14.25H9.7875L16.775 7.2625L15 5.5L5 15.5L15 25.5L16.7625 23.7375L9.7875 16.75H25V14.25Z"
        fill="#282828"
      />
    </svg>
  );
};

export default ArrowBack;

import React from "react";

import { BaseComponentProps } from "@/types";

const Expand: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="8"
      height="12"
      viewBox="0 0 8 12"
      fill="none"
      className={className}
    >
      <path
        d="M7.70508 6L1.70508 0L0.295078 1.41L4.87508 6L0.295078 10.59L1.70508 12L7.70508 6Z"
        // fill="#191C1F"
      />
    </svg>
  );
};

export default Expand;

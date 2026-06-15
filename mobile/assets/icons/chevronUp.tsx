import React from "react";
import { BaseComponentProps } from "@/types";

const ChevronUp: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="8"
      viewBox="0 0 12 8"
      fill="none"
      className={className}
    >
      <path
        d="M10.59 0.294922L6 4.87492L1.41 0.294922L0 1.70492L6 7.70492L12 1.70492L10.59 0.294922Z"
        // fill="#191C1F"
      />
    </svg>
  );
};

export default ChevronUp;

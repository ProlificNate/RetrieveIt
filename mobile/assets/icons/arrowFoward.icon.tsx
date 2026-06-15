import React from "react";
import { BaseComponentProps } from "@/types";
import { setPropertyValue } from "@/lib/utils/setDefaultValue";

const ArrowForwardIcon: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <g clipPath="url(#clip0_6503_33026)">
        <path
          d="M8.58997 16.59L13.17 12L8.58997 7.41L9.99997 6L16 12L9.99997 18L8.58997 16.59Z"
          fill={setPropertyValue(className, "fill", "#6F6F6F").property}
        />
      </g>
      <defs>
        <clipPath id="clip0_6503_33026">
          <rect width="24" height="24" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default ArrowForwardIcon;

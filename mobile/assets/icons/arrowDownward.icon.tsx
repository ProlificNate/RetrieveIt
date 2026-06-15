import React from "react";
import { BaseComponentProps } from "@/types";
import { setPropertyValue } from "@/lib/utils/setDefaultValue";

const ArrowDownwardIcon: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className={`${className}`}
    >
      <g clipPath="url(#clip0_6503_32884)">
        <path
          d="M7.41 8.58997L12 13.17L16.59 8.58997L18 9.99997L12 16L6 9.99997L7.41 8.58997Z"
          fill={setPropertyValue(className, "fill", "#6F6F6F").property}
        />
      </g>
      <defs>
        <clipPath id="clip0_6503_32884">
          <rect
            width="24"
            height="24"
            fill="white"
            transform="matrix(0 1 -1 0 24 0)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

export default ArrowDownwardIcon;

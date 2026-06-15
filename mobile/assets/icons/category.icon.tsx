import React from "react";
import { BaseComponentProps } from "@/types";

const Category: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g clipPath="url(#clip0_14278_1149)">
        <path
          d="M8.00016 1.33337C4.3135 1.33337 1.3335 4.31337 1.3335 8.00004C1.3335 11.6867 4.3135 14.6667 8.00016 14.6667C11.6868 14.6667 14.6668 11.6867 14.6668 8.00004C14.6668 4.31337 11.6868 1.33337 8.00016 1.33337ZM8.00016 13.3334C5.06016 13.3334 2.66683 10.94 2.66683 8.00004C2.66683 5.06004 5.06016 2.66671 8.00016 2.66671C10.9402 2.66671 13.3335 5.06004 13.3335 8.00004C13.3335 10.94 10.9402 13.3334 8.00016 13.3334ZM10.3935 4.66671L8.00016 7.06004L5.60683 4.66671L4.66683 5.60671L7.06016 8.00004L4.66683 10.3934L5.60683 11.3334L8.00016 8.94004L10.3935 11.3334L11.3335 10.3934L8.94016 8.00004L11.3335 5.60671L10.3935 4.66671Z"
          fill="#323232"
        />
      </g>
      <defs>
        <clipPath id="clip0_14278_1149">
          <rect width="16" height="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default Category;

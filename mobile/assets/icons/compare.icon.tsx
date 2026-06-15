import React from "react";
import { BaseComponentProps } from "@/types";

const Compare: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <g clipPath="url(#clip0_15421_1586)">
        <path
          d="M9.01 14H2V16H9.01V19L13 15L9.01 11V14ZM14.99 13V10H22V8H14.99V5L11 9L14.99 13Z"
          // fill="#191C1F"
          // fillOpacity="0.7"
        />
      </g>
      <defs>
        <clipPath id="clip0_15421_1586">
          <rect width="24" height="24" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default Compare;

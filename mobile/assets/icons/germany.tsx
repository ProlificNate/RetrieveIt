import React from "react";
import { BaseComponentProps } from "@/types";

const Germany: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className={className}
    >
      <g clipPath="url(#clip0_15404_13902)">
        <rect width="16" height="16" rx="8" fill="#F93939" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M-3.2002 10.6665H19.1998V15.9998H-3.2002V10.6665Z"
          fill="#FFDA2C"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M-3.2002 0H19.1998V5.33333H-3.2002V0Z"
          fill="#151515"
        />
      </g>
      <rect x="0.5" y="0.5" width="15" height="15" rx="7.5" stroke="white" />
      <defs>
        <clipPath id="clip0_15404_13902">
          <rect width="16" height="16" rx="8" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default Germany;

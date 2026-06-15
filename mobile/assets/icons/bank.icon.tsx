import React from "react";
import { BaseComponentProps } from "@/types";

const Bank: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      width="34"
      height="24"
      viewBox="0 0 34 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect x="0.5" y="0.5" width="33" height="23" rx="3.5" fill="#007DFB" />
      <rect x="0.5" y="0.5" width="33" height="23" rx="3.5" stroke="#F2F4F7" />
      <g clipPath="url(#clip0_360_13540)">
        <path
          d="M13.333 10.6665H11.9997V15.3332H13.333V10.6665ZM17.333 10.6665H15.9997V15.3332H17.333V10.6665ZM22.9997 16.6665H10.333V17.9998H22.9997V16.6665ZM21.333 10.6665H19.9997V15.3332H21.333V10.6665ZM16.6663 6.17317L20.1397 7.99984H13.193L16.6663 6.17317ZM16.6663 4.6665L10.333 7.99984V9.33317H22.9997V7.99984L16.6663 4.6665Z"
          fill="white"
        />
      </g>
      <defs>
        <clipPath id="clip0_360_13540">
          <rect
            width="16"
            height="16"
            fill="white"
            transform="translate(9 4)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

export default Bank;

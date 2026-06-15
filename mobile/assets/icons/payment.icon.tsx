import React from "react";
import { BaseComponentProps } from "@/types";

const PaymentIcon: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g clipPath="url(#clip0_14564_6962)">
        <path
          d="M26.667 5.33301H5.33366C3.85366 5.33301 2.68033 6.51967 2.68033 7.99967L2.66699 23.9997C2.66699 25.4797 3.85366 26.6663 5.33366 26.6663H26.667C28.147 26.6663 29.3337 25.4797 29.3337 23.9997V7.99967C29.3337 6.51967 28.147 5.33301 26.667 5.33301ZM26.667 23.9997H5.33366V15.9997H26.667V23.9997ZM26.667 10.6663H5.33366V7.99967H26.667V10.6663Z"
          fill="#FDBD7D"
        />
      </g>
      <defs>
        <clipPath id="clip0_14564_6962">
          <rect width="32" height="32" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default PaymentIcon;

import React from "react";
import { BaseComponentProps } from "@/types";

const Cameroon: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g clipPath="url(#clip0_47_6046)">
        <path
          d="M17.0667 0H-1.06666C-2.24487 0 -3.2 0.955126 -3.2 2.13333V13.8667C-3.2 15.0449 -2.24487 16 -1.06666 16H17.0667C18.2449 16 19.2 15.0449 19.2 13.8667V2.13333C19.2 0.955126 18.2449 0 17.0667 0Z"
          fill="#F93939"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M8.00008 9.33334L6.43208 10.1579L6.73075 8.41174L5.46355 7.17441L7.21608 6.92161L8.00008 5.33334L8.78408 6.92268L10.5366 7.17548L9.26728 8.41281L9.56595 10.1579"
          fill="#FFDA2C"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M-3.2 0H4.26667V16H-3.2V0Z"
          fill="#249F58"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M11.7333 0H19.2V16H11.7333V0Z"
          fill="#FFDA2C"
        />
      </g>
      <rect x="0.5" y="0.5" width="15" height="15" rx="7.5" stroke="white" />
      <defs>
        <clipPath id="clip0_47_6046">
          <rect width="16" height="16" rx="8" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default Cameroon;

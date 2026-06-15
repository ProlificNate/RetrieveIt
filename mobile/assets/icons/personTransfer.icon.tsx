import React from "react";
import { BaseComponentProps } from "@/types";

const PersonTransferIcon: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g clipPath="url(#clip0_14564_9333)">
        <path
          d="M21.987 20.6667V18.3333L18.667 21.6667L21.987 25V22.6667H29.3337V20.6667H21.987ZM26.0137 26.3333H18.667V28.3333H26.0137V30.6667L29.3337 27.3333L26.0137 24V26.3333ZM12.667 7.33333C14.1337 7.33333 15.3337 6.13333 15.3337 4.66667C15.3337 3.2 14.1337 2 12.667 2C11.2003 2 10.0003 3.2 10.0003 4.66667C10.0003 6.13333 11.2003 7.33333 12.667 7.33333ZM7.66699 11.8667L4.00033 30.6667H6.80033L9.13366 20L12.0003 22.6667V30.6667H14.667V20.6L11.9337 17.8667L12.7337 13.8667C14.467 16 17.067 17.3333 20.0003 17.3333V14.6667C17.5337 14.6667 15.4003 13.3333 14.2003 11.4L12.9337 9.26667C12.467 8.46667 11.6003 8 10.667 8C10.3337 8 10.0003 8.06667 9.66699 8.2L2.66699 11.0667V17.3333H5.33366V12.8667L7.66699 11.8667Z"
          fill="#003569"
        />
      </g>
      <defs>
        <clipPath id="clip0_14564_9333">
          <rect width="32" height="32" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default PersonTransferIcon;

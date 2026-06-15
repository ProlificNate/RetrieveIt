import React from "react";
import { BaseComponentProps } from "@/types";

const UnitedState: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className={className}
    >
      <g clipPath="url(#clip0_15404_14713)">
        <rect width="16" height="16" rx="8" fill="white" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M0 0H9.6V7.46667H0V0Z"
          fill="#1A47B8"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M9.6 0V1.06667H22.4V0H9.6ZM9.6 2.13333V3.2H22.4V2.13333H9.6ZM9.6 4.26667V5.33333H22.4V4.26667H9.6ZM9.6 6.4V7.46667H22.4V6.4H9.6ZM0 8.53333V9.6H22.4V8.53333H0ZM0 10.6667V11.7333H22.4V10.6667H0ZM0 12.8V13.8667H22.4V12.8H0ZM0 14.9333V16H22.4V14.9333H0Z"
          fill="#F93939"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M1.06641 1.06689V2.13356H2.13307V1.06689H1.06641ZM3.19974 1.06689V2.13356H4.26641V1.06689H3.19974ZM5.33307 1.06689V2.13356H6.39974V1.06689H5.33307ZM7.46641 1.06689V2.13356H8.53307V1.06689H7.46641ZM6.39974 2.13356V3.20023H7.46641V2.13356H6.39974ZM4.26641 2.13356V3.20023H5.33307V2.13356H4.26641ZM2.13307 2.13356V3.20023H3.19974V2.13356H2.13307ZM1.06641 3.20023V4.26689H2.13307V3.20023H1.06641ZM3.19974 3.20023V4.26689H4.26641V3.20023H3.19974ZM5.33307 3.20023V4.26689H6.39974V3.20023H5.33307ZM7.46641 3.20023V4.26689H8.53307V3.20023H7.46641ZM1.06641 5.33356V6.40023H2.13307V5.33356H1.06641ZM3.19974 5.33356V6.40023H4.26641V5.33356H3.19974ZM5.33307 5.33356V6.40023H6.39974V5.33356H5.33307ZM7.46641 5.33356V6.40023H8.53307V5.33356H7.46641ZM6.39974 4.26689V5.33356H7.46641V4.26689H6.39974ZM4.26641 4.26689V5.33356H5.33307V4.26689H4.26641ZM2.13307 4.26689V5.33356H3.19974V4.26689H2.13307Z"
          fill="white"
        />
      </g>
      <rect x="0.5" y="0.5" width="15" height="15" rx="7.5" stroke="white" />
      <defs>
        <clipPath id="clip0_15404_14713">
          <rect width="16" height="16" rx="8" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default UnitedState;

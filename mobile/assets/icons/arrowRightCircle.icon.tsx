import React from "react";
import { BaseComponentProps } from "@/types";
// import { setPropertyValue } from "@/lib/utils/setDefaultValue";

const ArrowRightCircle: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g id="arrow-right-circle" clipPath="url(#clip0_5946_73129)">
        <path
          id="Icon"
          d="M7.99984 5.33329L5.33317 7.99996M5.33317 7.99996L7.99984 10.6666M5.33317 7.99996H10.6665M1.33317 7.99996C1.33317 4.31806 4.31794 1.33329 7.99984 1.33329C11.6817 1.33329 14.6665 4.31806 14.6665 7.99996C14.6665 11.6819 11.6817 14.6666 7.99984 14.6666C4.31794 14.6666 1.33317 11.6819 1.33317 7.99996Z"
          stroke="#191C1F"
          strokeOpacity="0.7"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_5946_73129">
          <rect
            width="16"
            height="16"
            fill="white"
            transform="matrix(-1 0 0 -1 16 16)"
          />
        </clipPath>
      </defs>
    </svg>
    // <svg
    //   xmlns="http://www.w3.org/2000/svg"
    //   width="14"
    //   height="14"
    //   viewBox="0 0 14 14"
    //   fill="none"
    //   className={className}
    // >
    //   <path
    //     d="M2.91602 7H11.0827"
    //     // stroke={setPropertyValue(className, "stroke", "#007DFB").property}
    //     strokeWidth="2"
    //     strokeLinecap="round"
    //     strokeLinejoin="round"
    //   />
    // </svg>
  );
};

export default ArrowRightCircle;

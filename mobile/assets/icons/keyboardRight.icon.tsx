import React from "react";

import { BaseComponentProps } from "@/types";

const KeyboardRightIcon: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g clipPath="url(#clip0_6051_26143)">
        <path
          d="M10.7375 20.7375L16.4625 15L10.7375 9.2625L12.5 7.5L20 15L12.5 22.5L10.7375 20.7375Z"
          fill="#535353"
        />
      </g>
      <defs>
        <clipPath id="clip0_6051_26143">
          <rect width="30" height="30" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default KeyboardRightIcon;

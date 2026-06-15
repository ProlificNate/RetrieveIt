import React from "react";

import { BaseComponentProps } from "@/types";

const Message: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      className={className}
    >
      <g clipPath="url(#clip0_16238_6218)">
        <path
          d="M3.33329 3.33329H16.6666V13.3333H4.30829L3.33329 14.3083V3.33329ZM3.33329 1.66663C2.41663 1.66663 1.67496 2.41663 1.67496 3.33329L1.66663 18.3333L4.99996 15H16.6666C17.5833 15 18.3333 14.25 18.3333 13.3333V3.33329C18.3333 2.41663 17.5833 1.66663 16.6666 1.66663H3.33329ZM4.99996 9.99996H15V11.6666H4.99996V9.99996ZM4.99996 7.49996H15V9.16663H4.99996V7.49996ZM4.99996 4.99996H15V6.66663H4.99996V4.99996Z"
          fill="#111111"
        />
      </g>
      <defs>
        <clipPath id="clip0_16238_6218">
          <rect width="20" height="20" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default Message;

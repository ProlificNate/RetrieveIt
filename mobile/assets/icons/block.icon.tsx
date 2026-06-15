import React from "react";
import { BaseComponentProps } from "@/types";
import { setPropertyValue } from "@/lib/utils/setDefaultValue";

const BlockIcon: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 17 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${setPropertyValue(className, "fill", "#5B2A00").className}`}
    >
      <g clipPath="url(#clip0_17964_6217)">
        <path
          d="M8.50016 1.83334C4.82016 1.83334 1.8335 4.82001 1.8335 8.50001C1.8335 12.18 4.82016 15.1667 8.50016 15.1667C12.1802 15.1667 15.1668 12.18 15.1668 8.50001C15.1668 4.82001 12.1802 1.83334 8.50016 1.83334ZM3.16683 8.50001C3.16683 5.55334 5.5535 3.16668 8.50016 3.16668C9.7335 3.16668 10.8668 3.58668 11.7668 4.29334L4.2935 11.7667C3.58683 10.8667 3.16683 9.73334 3.16683 8.50001ZM8.50016 13.8333C7.26683 13.8333 6.1335 13.4133 5.2335 12.7067L12.7068 5.23334C13.4135 6.13334 13.8335 7.26668 13.8335 8.50001C13.8335 11.4467 11.4468 13.8333 8.50016 13.8333Z"
          fill={setPropertyValue(className, "fill", "#5B2A00").property}
        />
      </g>
      <defs>
        <clipPath id="clip0_17964_6217">
          <rect
            width="16"
            height="16"
            fill="white"
            transform="translate(0.5 0.5)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

export default BlockIcon;

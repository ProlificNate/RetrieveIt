import React from "react";
import { BaseComponentProps } from "@/types";
import { setPropertyValue } from "@/lib/utils/setDefaultValue";

interface AddCircleIconProps extends BaseComponentProps {}

const FlagIcon: React.FC<AddCircleIconProps> = ({ className }) => {
  return (
    <svg
      width="16"
      height="17"
      viewBox="0 0 16 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${setPropertyValue(className, "fill", "#007DFB").className}`}
    >
      <g clipPath="url(#clip0_17964_6213)">
        <path
          d="M2.6665 10.5C2.6665 10.5 3.33317 9.83334 5.33317 9.83334C7.33317 9.83334 8.6665 11.1667 10.6665 11.1667C12.6665 11.1667 13.3332 10.5 13.3332 10.5V2.50001C13.3332 2.50001 12.6665 3.16668 10.6665 3.16668C8.6665 3.16668 7.33317 1.83334 5.33317 1.83334C3.33317 1.83334 2.6665 2.50001 2.6665 2.50001V10.5ZM2.6665 10.5V15.1667"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_17964_6213">
          <rect
            width="16"
            height="16"
            fill={setPropertyValue(className, "fill", "#007DFB").property}
            transform="translate(0 0.5)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

export default FlagIcon;

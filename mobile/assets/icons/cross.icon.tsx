import React from "react";
import { BaseComponentProps } from "@/types";

const CrossIcon: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className={className}
    >
      <path
        d="M13 1L1 13M1 1L13 13"
        stroke="#191C1F"
        stroke-opacity="0.7"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};
export default CrossIcon;

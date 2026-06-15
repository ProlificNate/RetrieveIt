import { BaseComponentProps } from "@/types";
import React from "react";

const ArrowBackFilledIcon: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      className={className}
    >
      <path
        d="M25 13.75H9.7875L16.775 6.7625L15 5L5 15L15 25L16.7625 23.2375L9.7875 16.25H25V13.75Z"
        fill="currentColor"
      />
    </svg>
  );
};

export default ArrowBackFilledIcon;

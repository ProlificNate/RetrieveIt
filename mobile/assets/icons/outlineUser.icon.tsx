import { BaseComponentProps } from "@/types";
import React from "react";

const OutlineUserIcon: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="15"
      height="14"
      viewBox="0 0 15 14"
      fill="none"
      className={className}
      color="currentColor"
    >
      <path
        d="M9.68781 3.5C9.68781 4.70812 8.70844 5.6875 7.50031 5.6875C6.29219 5.6875 5.31281 4.70812 5.31281 3.5C5.31281 2.29188 6.29219 1.3125 7.50031 1.3125C8.70844 1.3125 9.68781 2.29188 9.68781 3.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.12598 11.7356C3.16699 9.35485 5.10974 7.4375 7.50031 7.4375C9.89095 7.4375 11.8337 9.35495 11.8747 11.7358C10.543 12.3468 9.06155 12.6875 7.5005 12.6875C5.93931 12.6875 4.4577 12.3468 3.12598 11.7356Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default OutlineUserIcon;

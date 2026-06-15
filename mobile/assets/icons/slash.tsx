import React from "react";
import { BaseComponentProps } from "@/types";

const Slash: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="33"
      height="32"
      viewBox="0 0 33 32"
      fill="none"
      className={className}
    >
      <path
        d="M7.07366 6.57317L25.927 25.4265M29.8337 15.9998C29.8337 23.3636 23.8641 29.3332 16.5003 29.3332C9.13653 29.3332 3.16699 23.3636 3.16699 15.9998C3.16699 8.63604 9.13653 2.6665 16.5003 2.6665C23.8641 2.6665 29.8337 8.63604 29.8337 15.9998Z"
        // stroke="#FB7E00"
        stroke-width="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Slash;

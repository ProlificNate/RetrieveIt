import React from "react";

import { BaseComponentProps } from "@/types";

const PersonalComputer: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      width="80"
      height="70"
      viewBox="0 0 80 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="80" height="70" rx="8" fill="#E6F2FF" />
      <path
        d="M53.3333 45V43.3333C55.1667 43.3333 56.65 41.8333 56.65 40L56.6667 23.3333C56.6667 21.5 55.1667 20 53.3333 20H26.6667C24.8333 20 23.3333 21.5 23.3333 23.3333V40C23.3333 41.8333 24.8333 43.3333 26.6667 43.3333V45H21.6667C20.75 45 20 45.75 20 46.6667C20 47.5833 20.75 48.3333 21.6667 48.3333H58.3333C59.25 48.3333 60 47.5833 60 46.6667C60 45.75 59.25 45 58.3333 45H53.3333ZM28.3333 23.3333H51.6667C52.5833 23.3333 53.3333 24.0833 53.3333 25V38.3333C53.3333 39.25 52.5833 40 51.6667 40H28.3333C27.4167 40 26.6667 39.25 26.6667 38.3333V25C26.6667 24.0833 27.4167 23.3333 28.3333 23.3333Z"
        fill="#007DFB"
      />
    </svg>
  );
};

export default PersonalComputer;

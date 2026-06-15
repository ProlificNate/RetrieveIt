import React from "react";
import { BaseComponentProps } from "@/types";

const AvatarIcon: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 34 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g opacity="0.7">
        <rect width="34" height="34" rx="17" fill="#A3A3A3" />
        <path
          d="M17 10.9C18.16 10.9 19.1 11.84 19.1 13C19.1 14.16 18.16 15.1 17 15.1C15.84 15.1 14.9 14.16 14.9 13C14.9 11.84 15.84 10.9 17 10.9ZM17 19.9C19.97 19.9 23.1 21.36 23.1 22V23.1H10.9V22C10.9 21.36 14.03 19.9 17 19.9ZM17 9C14.79 9 13 10.79 13 13C13 15.21 14.79 17 17 17C19.21 17 21 15.21 21 13C21 10.79 19.21 9 17 9ZM17 18C14.33 18 9 19.34 9 22V25H25V22C25 19.34 19.67 18 17 18Z"
          fill="white"
        />
      </g>
    </svg>
  );
};

export default AvatarIcon;

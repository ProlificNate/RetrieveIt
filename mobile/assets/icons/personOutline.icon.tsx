import React from "react";
import { BaseComponentProps } from "@/types";

const PersonOutlineIcon: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      width="21"
      height="22"
      viewBox="0 0 21 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g clipPath="url(#clip0_3803_56406)">
        <path
          d="M10.5 5.6625C11.515 5.6625 12.3375 6.485 12.3375 7.5C12.3375 8.515 11.515 9.3375 10.5 9.3375C9.485 9.3375 8.6625 8.515 8.6625 7.5C8.6625 6.485 9.485 5.6625 10.5 5.6625ZM10.5 13.5375C13.0988 13.5375 15.8375 14.815 15.8375 15.375V16.3375H5.1625V15.375C5.1625 14.815 7.90125 13.5375 10.5 13.5375ZM10.5 4C8.56625 4 7 5.56625 7 7.5C7 9.43375 8.56625 11 10.5 11C12.4338 11 14 9.43375 14 7.5C14 5.56625 12.4338 4 10.5 4ZM10.5 11.875C8.16375 11.875 3.5 13.0475 3.5 15.375V18H17.5V15.375C17.5 13.0475 12.8363 11.875 10.5 11.875Z"
          fill="#007DFB"
        />
      </g>
      <defs>
        <clipPath id="clip0_3803_56406">
          <rect
            width="21"
            height="21"
            fill="white"
            transform="translate(0 0.5)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

export default PersonOutlineIcon;

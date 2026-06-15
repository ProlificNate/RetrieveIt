import React from "react";
import { BaseComponentProps } from "@/types";

const DateIcon: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="15"
      height="16"
      viewBox="0 0 15 16"
      fill="none"
      className={className}
    >
      <path
        d="M12.5 2.375H11.875V1.125H10.625V2.375H4.375V1.125H3.125V2.375H2.5C1.8125 2.375 1.25 2.9375 1.25 3.625V13.625C1.25 14.3125 1.8125 14.875 2.5 14.875H12.5C13.1875 14.875 13.75 14.3125 13.75 13.625V3.625C13.75 2.9375 13.1875 2.375 12.5 2.375ZM12.5 13.625H2.5V5.5H12.5V13.625Z"
        fill="#9C9C9C"
      />
    </svg>
  );
};

export default DateIcon;

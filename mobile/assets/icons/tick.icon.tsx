import { BaseComponentProps } from "@/types";
import React from "react";

const TickIcon: React.FC<BaseComponentProps> = ({ className }) => {
  const colorClass = className?.includes("fill") ? className : "fill-white";
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${colorClass}`}
    >
      <g id="heroicons-mini/check-circle">
        <path
          id="Subtract"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M15 27C21.6274 27 27 21.6274 27 15C27 8.37258 21.6274 3 15 3C8.37258 3 3 8.37258 3 15C3 21.6274 8.37258 27 15 27ZM20.7848 12.2867C21.1503 11.7842 21.0392 11.0806 20.5367 10.7152C20.0342 10.3497 19.3306 10.4608 18.9652 10.9633L13.7395 18.1486L10.9205 15.3295C10.4812 14.8902 9.76884 14.8902 9.3295 15.3295C8.89017 15.7688 8.89017 16.4812 9.3295 16.9205L13.0795 20.6705C13.3122 20.9031 13.635 21.0223 13.963 20.9966C14.291 20.9708 14.5913 20.8028 14.7848 20.5367L20.7848 12.2867Z"
          // fill="white"
        />
      </g>
    </svg>
  );
};

export default TickIcon;

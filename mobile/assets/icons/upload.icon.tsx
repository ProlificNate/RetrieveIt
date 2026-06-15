import React from "react";
import { BaseComponentProps } from "@/types";

const Upload: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="17"
      viewBox="0 0 14 17"
      fill="none"
      className={className}
    >
      <path
        d="M4.24967 12.6667H9.74967V7.16667H13.4163L6.99967 0.75L0.583008 7.16667H4.24967V12.6667ZM0.583008 14.5H13.4163V16.3333H0.583008V14.5Z"
        fill="white"
      />
    </svg>
  );
};

export default Upload;

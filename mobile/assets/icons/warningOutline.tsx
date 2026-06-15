import React from "react";

import { BaseComponentProps } from "@/types";

const WarningOutline: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="17"
      viewBox="0 0 16 17"
      fill="none"
    >
      <path
        d="M7.99984 4.82675L13.0198 13.5001H2.97984L7.99984 4.82675ZM7.99984 2.16675L0.666504 14.8334H15.3332L7.99984 2.16675Z"
        // fill="black"
        // fill-opacity="0.54"
      />
      <path
        d="M8.6665 11.5001H7.33317V12.8334H8.6665V11.5001Z"
        // fill="black"
        // fill-opacity="0.54"
      />
      <path
        d="M8.6665 7.50008H7.33317V10.8334H8.6665V7.50008Z"
        // fill="black"
        // fill-opacity="0.54"
      />
    </svg>
  );
};

export default WarningOutline;

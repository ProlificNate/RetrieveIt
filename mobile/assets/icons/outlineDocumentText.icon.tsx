import { BaseComponentProps } from "@/types";
import React from "react";

const OutlineDocumentTextIcon: React.FC<BaseComponentProps> = ({
  className,
}) => {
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
        d="M11.875 8.3125V6.78125C11.875 5.69394 10.9936 4.8125 9.90625 4.8125H9.03125C8.66881 4.8125 8.375 4.51869 8.375 4.15625V3.28125C8.375 2.19394 7.49356 1.3125 6.40625 1.3125H5.3125M5.3125 8.75H9.6875M5.3125 10.5H7.5M6.625 1.3125H3.78125C3.41881 1.3125 3.125 1.60631 3.125 1.96875V12.0312C3.125 12.3937 3.41881 12.6875 3.78125 12.6875H11.2188C11.5812 12.6875 11.875 12.3937 11.875 12.0312V6.5625C11.875 3.66301 9.52449 1.3125 6.625 1.3125Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default OutlineDocumentTextIcon;

import React from "react";
import { BaseComponentProps } from "@/types";

const AddAlert: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="17"
      height="17"
      viewBox="0 0 17 17"
      fill="none"
    >
      <path
        d="M7.17333 14.5067C7.17333 15.24 7.76667 15.8333 8.5 15.8333C9.23333 15.8333 9.82667 15.24 9.82667 14.5067H7.17333ZM8.5 4.5C10.34 4.5 11.8333 5.99333 11.8333 7.83333V12.5H5.16667V7.83333C5.16667 5.99333 6.66 4.5 8.5 4.5ZM8.5 1.5C7.94667 1.5 7.5 1.94667 7.5 2.5V3.28C5.40667 3.73333 3.83333 5.6 3.83333 7.83333V11.8333L2.5 13.1667V13.8333H14.5V13.1667L13.1667 11.8333V7.83333C13.1667 5.6 11.5933 3.73333 9.5 3.28V2.5C9.5 1.94667 9.05333 1.5 8.5 1.5ZM9.16667 5.83333H7.83333V7.83333H5.83333V9.16667H7.83333V11.1667H9.16667V9.16667H11.1667V7.83333H9.16667V5.83333Z"
        // fill="white"
      />
    </svg>
  );
};

export default AddAlert;

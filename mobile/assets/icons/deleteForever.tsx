import React from "react";
import { BaseComponentProps } from "@/types";

const DeleteForever: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="10"
      height="13"
      viewBox="0 0 10 13"
      fill="none"
    >
      <path
        d="M6.4135 5.48L5.00016 6.89333L3.58016 5.48L2.64016 6.42L4.06016 7.83333L2.64683 9.24667L3.58683 10.1867L5.00016 8.77333L6.4135 10.1867L7.3535 9.24667L5.94016 7.83333L7.3535 6.42L6.4135 5.48ZM7.3335 1.16667L6.66683 0.5H3.3335L2.66683 1.16667H0.333496V2.5H9.66683V1.16667H7.3335ZM1.00016 11.1667C1.00016 11.9 1.60016 12.5 2.3335 12.5H7.66683C8.40016 12.5 9.00016 11.9 9.00016 11.1667V3.16667H1.00016V11.1667ZM2.3335 4.5H7.66683V11.1667H2.3335V4.5Z"
        // fill="#5B2A00"
      />
    </svg>
  );
};

export default DeleteForever;

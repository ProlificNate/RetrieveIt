import React from "react";
import { BaseComponentProps } from "@/types";

const ErrorOutline: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="15"
      viewBox="0 0 14 15"
      fill="none"
    >
      <path
        d="M6.3335 9.50004H7.66683V10.8334H6.3335V9.50004ZM6.3335 4.16671H7.66683V8.16671H6.3335V4.16671ZM6.9935 0.833374C3.3135 0.833374 0.333496 3.82004 0.333496 7.50004C0.333496 11.18 3.3135 14.1667 6.9935 14.1667C10.6802 14.1667 13.6668 11.18 13.6668 7.50004C13.6668 3.82004 10.6802 0.833374 6.9935 0.833374ZM7.00016 12.8334C4.0535 12.8334 1.66683 10.4467 1.66683 7.50004C1.66683 4.55337 4.0535 2.16671 7.00016 2.16671C9.94683 2.16671 12.3335 4.55337 12.3335 7.50004C12.3335 10.4467 9.94683 12.8334 7.00016 12.8334Z"
        // fill="white"
      />
    </svg>
  );
};

export default ErrorOutline;

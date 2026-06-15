import React from "react";
import { BaseComponentProps } from "@/types";

const TransactionIcon: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="13"
      viewBox="0 0 18 13"
      fill="none"
      className={className}
    >
      <path
        d="M6.50964 8.1665H0.667969V9.83317H6.50964V12.3332L9.83464 8.99984L6.50964 5.6665V8.1665ZM11.493 7.33317V4.83317H17.3346V3.1665H11.493V0.666504L8.16797 3.99984L11.493 7.33317Z"
        fill="#323232"
      />
    </svg>
  );
};
export default TransactionIcon;

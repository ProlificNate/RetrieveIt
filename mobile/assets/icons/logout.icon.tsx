import React from "react";
import { BaseComponentProps } from "@/types";

const LogoutIcon: React.FC<BaseComponentProps> = ({ className }) => {
  const externalFill = className?.includes("fill");
  const fillColor = externalFill ? undefined : "#191C1F";

  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className}`}
    >
      <path
        d="M11.3334 4.66667L10.3934 5.60667L12.1134 7.33333H5.33337V8.66667H12.1134L10.3934 10.3867L11.3334 11.3333L14.6667 8L11.3334 4.66667ZM2.66671 3.33333H8.00004V2H2.66671C1.93337 2 1.33337 2.6 1.33337 3.33333V12.6667C1.33337 13.4 1.93337 14 2.66671 14H8.00004V12.6667H2.66671V3.33333Z"
        fill={fillColor}
      />
    </svg>
  );
};

export default LogoutIcon;

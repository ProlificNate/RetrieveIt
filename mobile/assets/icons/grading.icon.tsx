import { BaseComponentProps } from "@/types";
import React from "react";

const GradingIcon: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="11"
      height="12"
      viewBox="0 0 11 12"
      fill="none"
      className={className}
      color="currentColor"
    >
      <path
        d="M0.833008 3.08333H10.1663V4.25H0.833008V3.08333ZM0.833008 6.58333H10.1663V5.41667H0.833008V6.58333ZM0.833008 8.91667H4.91634V7.75H0.833008V8.91667ZM0.833008 11.25H4.91634V10.0833H0.833008V11.25ZM7.48884 9.59917L6.66634 8.77083L5.84384 9.59333L7.48884 11.25L10.1663 8.57833L9.33801 7.75L7.48884 9.59917ZM0.833008 0.75V1.91667H10.1663V0.75H0.833008Z"
        fill="currentColor"
      />
    </svg>
  );
};

export default GradingIcon;

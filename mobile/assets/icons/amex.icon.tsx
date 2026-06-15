import React from "react";
import { BaseComponentProps } from "@/types";
import { setPropertyValue } from "@/lib/utils/setDefaultValue";

interface AmexIconProps extends BaseComponentProps {
  fillColor?: string;
}

const AmexIcon: React.FC<AmexIconProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="58"
      height="40"
      viewBox="0 0 58 40"
      fill="none"
      className={`${className} ${setPropertyValue(className, "fill", "#007DFB").className}`}
    >
      <rect x="0.5" y="0.5" width="57" height="39" rx="5.5" fill="#1F72CD" />
      <rect x="0.5" y="0.5" width="57" height="39" rx="5.5" stroke="#F2F4F7" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.1593 14.167L4.85742 26.2449H11.2045L11.9913 24.3192H13.7899L14.5767 26.2449H21.5631V24.7751L22.1856 26.2449H25.7995L26.422 24.7441V26.2449H40.9517L42.7184 24.3692L44.3727 26.2449L51.8355 26.2604L46.5169 20.2397L51.8355 14.167H44.4885L42.7686 16.008L41.1664 14.167H25.3601L24.0028 17.2844L22.6136 14.167H16.2798V15.5868L15.5752 14.167H10.1593ZM11.3874 15.8821H14.4812L17.998 24.0722V15.8821H21.3872L24.1034 21.7543L26.6068 15.8821H29.979V24.5488H27.9271L27.9103 17.7576L24.9188 24.5488H23.0832L20.0749 17.7576V24.5488H15.8536L15.0533 22.6058H10.7297L9.9311 24.5471H7.66936L11.3874 15.8821ZM40.2 15.8821H31.8563V24.5437H40.0708L42.7184 21.6731L45.2703 24.5437H47.938L44.0606 20.238L47.938 15.8821H45.3861L42.7519 18.7197L40.2 15.8821ZM12.8924 17.3484L11.468 20.8097H14.3153L12.8924 17.3484ZM33.9168 19.2586V17.6765V17.675H39.1229L41.3946 20.2052L39.0223 22.7492H33.9168V21.022H38.4686V19.2586H33.9168Z"
        fill="white"
      />
    </svg>
  );
};

export default AmexIcon;

import { BaseComponentProps } from "@/types";
import React from "react";

const AlertTriangleIcon: React.FC<BaseComponentProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="33"
      height="33"
      viewBox="0 0 33 33"
      fill="none"
      className={className}
    >
      <path
        d="M16.4991 11.1663V16.4996M16.4991 21.833H16.5124M14.2191 4.31296L2.92572 23.1663C2.69288 23.5695 2.56967 24.0267 2.56837 24.4923C2.56707 24.9579 2.68771 25.4158 2.91829 25.8203C3.14887 26.2249 3.48135 26.562 3.88266 26.7981C4.28397 27.0342 4.74012 27.1612 5.20572 27.1663H27.7924C28.258 27.1612 28.7141 27.0342 29.1154 26.7981C29.5168 26.562 29.8492 26.2249 30.0798 25.8203C30.3104 25.4158 30.431 24.9579 30.4297 24.4923C30.4284 24.0267 30.3052 23.5695 30.0724 23.1663L18.7791 4.31296C18.5414 3.9211 18.2067 3.59711 17.8073 3.37227C17.4079 3.14742 16.9574 3.0293 16.4991 3.0293C16.0407 3.0293 15.5902 3.14742 15.1908 3.37227C14.7914 3.59711 14.4567 3.9211 14.2191 4.31296Z"
        // stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default AlertTriangleIcon;

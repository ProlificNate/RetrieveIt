import React from "react";
import { BaseComponentProps } from "@/types";

interface AlertIconProps extends BaseComponentProps {
  name?: "warning" | "error";
}

const AlertIcon: React.FC<AlertIconProps> = ({ className, name }) => {
  const colorClass = className?.includes("fill")
    ? className
    : `fill-${
        (name === "warning" && "warning-600") ||
        (name === "error" && "error-600") ||
        "white"
      }`;
  return (
    <svg
      width="80"
      height="80"
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${colorClass}`}
    >
      <g id="jam:alert-f">
        <path
          id="Vector"
          d="M40 72.9767C21.59 72.9767 6.66669 58.0533 6.66669 39.6433C6.66669 21.2367 21.59 6.31 40 6.31C58.41 6.31 73.3334 21.2367 73.3334 39.6433C73.3334 58.0533 58.41 72.9767 40 72.9767ZM40 22.9767C39.116 22.9767 38.2681 23.3279 37.643 23.953C37.0179 24.5781 36.6667 25.4259 36.6667 26.31V42.9767C36.6667 43.8607 37.0179 44.7086 37.643 45.3337C38.2681 45.9588 39.116 46.31 40 46.31C40.8841 46.31 41.7319 45.9588 42.357 45.3337C42.9822 44.7086 43.3334 43.8607 43.3334 42.9767V26.31C43.3334 25.4259 42.9822 24.5781 42.357 23.953C41.7319 23.3279 40.8841 22.9767 40 22.9767ZM40 56.31C40.8841 56.31 41.7319 55.9588 42.357 55.3337C42.9822 54.7086 43.3334 53.8607 43.3334 52.9767C43.3334 52.0926 42.9822 51.2448 42.357 50.6196C41.7319 49.9945 40.8841 49.6433 40 49.6433C39.116 49.6433 38.2681 49.9945 37.643 50.6196C37.0179 51.2448 36.6667 52.0926 36.6667 52.9767C36.6667 53.8607 37.0179 54.7086 37.643 55.3337C38.2681 55.9588 39.116 56.31 40 56.31Z"
          // fill={name === "warning" ? "#E6AC72" : "#E64646"}
        />
      </g>
    </svg>
  );
};

export default AlertIcon;

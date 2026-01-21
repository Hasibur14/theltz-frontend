"use client";

import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

const Container = ({ children, className = "" }: ContainerProps) => {
  return (
    <div
      className={`mx-[5%] md:mx-[5%] lg:max-w-4xl xl:max-w-6xl lg:mx-auto ${className}`}
    >
      {children}
    </div>
  );
};

export default Container;

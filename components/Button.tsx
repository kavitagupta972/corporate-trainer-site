"use client";
import React from "react";

type Props = {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
};

export default function Button({ children, onClick, className }: Props) {
  return (
    <button type="button" onClick={onClick} className={className}>
      {children}
    </button>
  );
}

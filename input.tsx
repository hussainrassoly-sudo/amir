import * as React from "react";

export function Input({ className = "", ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`w-full border border-slate-300 px-4 py-2 rounded-md outline-none focus:border-slate-500 ${className}`}
      {...props}
    />
  );
}

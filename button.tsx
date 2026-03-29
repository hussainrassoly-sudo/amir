import * as React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "secondary";
  size?: "default" | "lg";
};

export function Button({
  className = "",
  variant = "default",
  size = "default",
  type = "button",
  ...props
}: ButtonProps) {
  const base = "inline-flex items-center justify-center font-medium transition rounded-md";
  const variants = {
    default: "bg-emerald-600 text-white hover:bg-emerald-700",
    outline: "border border-slate-300 bg-transparent text-slate-900 hover:bg-slate-100",
    secondary: "bg-white text-slate-900 hover:bg-slate-100",
  };
  const sizes = {
    default: "h-10 px-4 py-2",
    lg: "h-12 px-6 py-3",
  };

  return (
    <button type={type} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props} />
  );
}

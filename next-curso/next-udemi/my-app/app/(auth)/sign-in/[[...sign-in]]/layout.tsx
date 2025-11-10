import React from "react";

export default function AuthLayout({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  return (
    <div className="relative w-full h-screen bg-gradient-to-r from-amber-200 to-yellow-400">
      <div className="flex h-full w-full items-center justify-center">
        {children}
      </div>
    </div>
  );
}
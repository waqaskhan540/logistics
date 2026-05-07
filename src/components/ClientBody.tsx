"use client";

import { ReactNode } from "react";
import LoadingScreen from "./LoadingScreen";

export default function ClientBody({ children }: { children: ReactNode }) {
  return (
    <>
      <LoadingScreen />
      {children}
    </>
  );
}

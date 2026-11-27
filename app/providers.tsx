"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { ModalProvider } from "@/components/modals/ModalProvider";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ModalProvider>{children}</ModalProvider>
    </MotionConfig>
  );
}

"use client";
import React from "react";
import ReactQueryProviders from "./providers/react-query.provider";
import { TanStackDevtools } from "@tanstack/react-devtools";
import NextAuthProvider from "./providers/next-auth.provider";
import { SidebarProvider } from "./providers/sidebar-provider";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReactQueryProviders>
      <NextAuthProvider>
        {/* react-query devtools */}
        <TanStackDevtools config={{ defaultOpen: false }} />
        <SidebarProvider
          style={{ "--sidebar-width": "22.5rem" } as React.CSSProperties}
        >
          {children}
        </SidebarProvider>
      </NextAuthProvider>
    </ReactQueryProviders>
  );
}

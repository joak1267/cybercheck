"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { ToastProvider } from "@/components/ui/Toast";
import { CybercheckProvider } from "@/lib/CybercheckContext";
import { ScanTimelineModal } from "@/components/dashboard/ScanTimelineModal";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <ToastProvider>
      <CybercheckProvider>
        <div className="flex h-screen w-screen overflow-hidden bg-[#030712] text-slate-100">
          {/* Sidebar */}
          <Sidebar
            mobileOpen={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
          />

          {/* Main Content Area */}
          <div className="flex flex-col flex-1 h-full overflow-hidden">
            {children}
          </div>

          {/* Interactive Scan Timeline Modal */}
          <ScanTimelineModal />
        </div>
      </CybercheckProvider>
    </ToastProvider>
  );
}

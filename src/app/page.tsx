"use client";

import Header from "@/components/Header";
import PatientPanel from "@/components/PatientPanel";
import ScribePanel from "@/components/ScribePanel";
import CdssPanel from "@/components/CdssPanel";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-50 via-teal-50/20 to-cyan-50/10">
      <Header />

      <main className="mx-auto w-full max-w-[1920px] flex-1 px-4 py-5 lg:px-6">
        {/* Three-column desktop grid, stacks on mobile */}
        <div className="grid gap-5 lg:grid-cols-[320px_1fr_380px] xl:grid-cols-[340px_1fr_400px]">
          {/* Kolom Kiri — Konteks Pasien */}
          <PatientPanel />

          {/* Kolom Tengah — Ambient Scribe & SOAP */}
          <ScribePanel />

          {/* Kolom Kanan — AI Clinical Decision Support */}
          <CdssPanel />
        </div>
      </main>
    </div>
  );
}

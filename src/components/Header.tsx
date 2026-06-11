"use client";

import React, { useState, useEffect } from "react";
import {
  Activity,
  Calendar,
  Clock,
  Sparkles,
  Wifi,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { dataDokter, namaKlinik } from "@/lib/data";

export default function Header() {
  const [elapsed, setElapsed] = useState(252); // 4:12

  useEffect(() => {
    const t = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const ss = String(elapsed % 60).padStart(2, "0");

  const today = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="sticky top-0 z-50 w-full border-b border-teal-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1920px] items-center justify-between gap-4 px-4 lg:px-6">
        {/* ── Left: Logo + Nama Klinik ── */}
        <div className="flex items-center gap-3">
          {/* Logo bulat */}
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-teal-700 text-sm font-bold text-white shadow-md">
            <Activity className="h-5 w-5" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-sm font-semibold leading-tight text-teal-900">
              {namaKlinik}
            </h1>
            <div className="flex items-center gap-1.5">
              <Badge
                variant="outline"
                className="h-5 border-emerald-200 bg-emerald-50 px-1.5 text-[10px] font-medium text-emerald-700"
              >
                <Wifi className="mr-0.5 h-2.5 w-2.5" />
                Terhubung SatuSehat
              </Badge>
            </div>
          </div>
        </div>

        {/* ── Center / Right: Info bar ── */}
        <div className="flex items-center gap-3 lg:gap-5">
          {/* Tanggal */}
          <div className="hidden items-center gap-1.5 text-xs text-muted-foreground md:flex">
            <Calendar className="h-3.5 w-3.5 text-teal-500" />
            <span>{today}</span>
          </div>

          {/* Timer konsultasi */}
          <div className="flex items-center gap-1.5 rounded-lg border border-teal-100 bg-teal-50/60 px-3 py-1.5">
            <Clock className="h-3.5 w-3.5 text-teal-600" />
            <span className="text-xs font-medium text-teal-700">
              Durasi konsultasi{" "}
              <span className="font-mono font-bold tabular-nums">
                {mm}:{ss}
              </span>
            </span>
          </div>

          {/* Chip AI saving */}
          <div className="hidden items-center gap-1.5 rounded-lg border border-purple-200 bg-gradient-to-r from-purple-50 to-fuchsia-50 px-3 py-1.5 md:flex">
            <Sparkles className="h-3.5 w-3.5 text-purple-500" />
            <span className="text-xs font-semibold text-purple-700">
              AI menghemat ~3 menit waktu dokter
            </span>
          </div>

          {/* Dokter avatar */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 text-xs font-bold text-white shadow">
              {dataDokter.avatar}
            </div>
            <div className="hidden lg:block">
              <p className="text-xs font-semibold leading-tight text-foreground">
                {dataDokter.nama}
              </p>
              <p className="text-[10px] text-muted-foreground">
                {dataDokter.spesialisasi}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

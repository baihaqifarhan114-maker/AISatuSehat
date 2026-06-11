"use client";

import React, { useState, useCallback } from "react";
import {
  Brain,
  Check,
  X,
  Info,
  HeartPulse,
  AlertOctagon,
  Pill,
  Send,
  ShieldAlert,
  Sparkles,
  ChevronRight,
  BookOpen,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  dataDiagnosis,
  risikoASCVD,
  dataInteraksi,
  dataSaranResep,
} from "@/lib/data";
import { toast } from "sonner";

type DxStatus = "pending" | "accepted" | "rejected";

function confidenceColor(pct: number) {
  if (pct >= 75) return "from-teal-500 to-emerald-500";
  if (pct >= 50) return "from-amber-400 to-amber-500";
  return "from-slate-300 to-slate-400";
}

function confidenceTextColor(pct: number) {
  if (pct >= 75) return "text-teal-700";
  if (pct >= 50) return "text-amber-700";
  return "text-slate-600";
}

export default function CdssPanel() {
  const [dxStatuses, setDxStatuses] = useState<Record<string, DxStatus>>(
    Object.fromEntries(dataDiagnosis.map((d) => [d.id, "pending" as DxStatus]))
  );

  const [selectedRx, setSelectedRx] = useState<Record<string, boolean>>(
    Object.fromEntries(dataSaranResep.map((r) => [r.id, true]))
  );

  const handleDxAction = useCallback((id: string, action: DxStatus) => {
    setDxStatuses((prev) => ({ ...prev, [id]: action }));
    const dx = dataDiagnosis.find((d) => d.id === id);
    if (action === "accepted") {
      toast.success(`Diagnosis diterima: ${dx?.nama}`);
    } else {
      toast.info(`Diagnosis ditolak: ${dx?.nama}`);
    }
  }, []);

  const handleRxToggle = useCallback((id: string) => {
    setSelectedRx((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handleSendRx = useCallback(() => {
    const selected = dataSaranResep.filter((r) => selectedRx[r.id]);
    toast.success(`${selected.length} resep dikirim ke Farmasi via SatuSehat`, {
      description: selected.map((r) => `${r.nama} ${r.dosis}`).join(", "),
    });
  }, [selectedRx]);

  return (
    <aside className="flex flex-col gap-4">
      {/* ── Diagnosis Banding ── */}
      <Card className="border-teal-100 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Brain className="h-4 w-4 text-teal-600" />
            Diagnosis Banding
            <Badge
              variant="outline"
              className="ml-auto border-purple-200 bg-purple-50 text-[10px] font-medium text-purple-600"
            >
              <Sparkles className="mr-0.5 h-2.5 w-2.5" /> AI Suggestion
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {dataDiagnosis.map((dx) => {
            const status = dxStatuses[dx.id];
            return (
              <div
                key={dx.id}
                className={`rounded-lg border p-3 transition-all duration-300 ${
                  status === "accepted"
                    ? "border-emerald-300 bg-emerald-50"
                    : status === "rejected"
                    ? "border-slate-200 bg-slate-50 opacity-50"
                    : "border-slate-200 bg-white hover:border-teal-200 hover:shadow-sm"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      {status === "accepted" && (
                        <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      <span className="text-xs font-semibold text-foreground">
                        {dx.nama}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className="border-slate-200 bg-slate-50 text-[10px] font-mono text-muted-foreground"
                      >
                        {dx.kodeICD}
                      </Badge>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="h-3.5 w-3.5 cursor-help text-muted-foreground hover:text-teal-600 transition-colors" />
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs text-xs">
                          <p className="font-semibold mb-1">Rasional AI:</p>
                          <p>{dx.rasional}</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </div>

                  {/* Confidence */}
                  <div className="flex flex-col items-end gap-1.5">
                    <span
                      className={`text-lg font-bold tabular-nums ${confidenceTextColor(dx.keyakinan)}`}
                    >
                      {dx.keyakinan}%
                    </span>
                    <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${confidenceColor(dx.keyakinan)} transition-all duration-500`}
                        style={{ width: `${dx.keyakinan}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                {status === "pending" && (
                  <div className="mt-2.5 flex gap-2">
                    <Button
                      size="xs"
                      onClick={() => handleDxAction(dx.id, "accepted")}
                      className="flex-1 bg-emerald-600 text-white hover:bg-emerald-700 text-[11px]"
                    >
                      <Check className="mr-1 h-3 w-3" /> Terima
                    </Button>
                    <Button
                      size="xs"
                      variant="outline"
                      onClick={() => handleDxAction(dx.id, "rejected")}
                      className="flex-1 text-[11px]"
                    >
                      <X className="mr-1 h-3 w-3" /> Tolak
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* ── Skor Risiko Kardiovaskular ── */}
      <Card className="border-teal-100 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-sm">
            <HeartPulse className="h-4 w-4 text-red-500" />
            Skor Risiko Kardiovaskular
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-red-200 bg-gradient-to-r from-red-50 to-orange-50 p-4">
            {/* Gauge bar */}
            <div className="mb-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">ASCVD 10 Tahun</span>
                <span className="font-bold text-red-600">
                  {risikoASCVD.kategori}
                </span>
              </div>
              <div className="relative mt-2 h-4 w-full overflow-hidden rounded-full bg-gradient-to-r from-emerald-200 via-amber-200 to-red-300">
                <div
                  className="absolute top-0 h-full w-1 bg-foreground rounded-full shadow-md transition-all duration-700"
                  style={{ left: `${Math.min(risikoASCVD.skor * 2.5, 95)}%` }}
                />
              </div>
              <div className="mt-1 flex justify-between text-[9px] text-muted-foreground">
                <span>Rendah</span>
                <span>Sedang</span>
                <span>Tinggi</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 rounded-md bg-white/70 px-3 py-2">
              <span className="text-3xl font-extrabold text-red-600 tabular-nums">
                {risikoASCVD.skor}%
              </span>
            </div>

            <p className="mt-2 text-[10px] leading-relaxed text-muted-foreground">
              {risikoASCVD.catatan}
            </p>
            <div className="mt-1.5 flex items-center gap-1 text-[10px] text-blue-600">
              <BookOpen className="h-3 w-3" />
              <span className="font-medium">{risikoASCVD.evidens}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ── Cek Interaksi Obat ── */}
      <Card className="border-teal-100 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-sm">
            <AlertOctagon className="h-4 w-4 text-red-500" />
            Cek Interaksi Obat
          </CardTitle>
        </CardHeader>
        <CardContent>
          {dataInteraksi.map((ix, i) => (
            <div
              key={i}
              className="rounded-lg border-2 border-red-200 bg-red-50 p-3"
            >
              <div className="flex items-center gap-2">
                <AlertOctagon className="h-4 w-4 shrink-0 text-red-500" />
                <Badge className="bg-red-100 text-red-700 hover:bg-red-100 border-red-200 text-[10px] font-semibold uppercase">
                  Interaksi {ix.tingkat}
                </Badge>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-red-800">
                {ix.pesan}
              </p>
              <div className="mt-2 flex items-center gap-1 text-[10px] text-red-600">
                <ChevronRight className="h-3 w-3" />
                <span>
                  {ix.obat1} ↔ {ix.obat2}
                </span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* ── Saran e-Resep ── */}
      <Card className="border-teal-100 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Pill className="h-4 w-4 text-teal-600" />
            Saran e-Resep
            <Badge
              variant="outline"
              className="ml-auto border-purple-200 bg-purple-50 text-[10px] font-medium text-purple-600"
            >
              <Sparkles className="mr-0.5 h-2.5 w-2.5" /> AI Suggestion
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {dataSaranResep.map((rx) => (
            <label
              key={rx.id}
              className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-all ${
                selectedRx[rx.id]
                  ? "border-teal-300 bg-teal-50/50"
                  : "border-slate-200 bg-white"
              }`}
            >
              <Checkbox
                checked={selectedRx[rx.id]}
                onCheckedChange={() => handleRxToggle(rx.id)}
                className="data-[state=checked]:bg-teal-600 data-[state=checked]:border-teal-600"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-foreground">
                    {rx.nama} {rx.dosis}
                  </span>
                  {rx.isUsulanBaru && (
                    <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 border-purple-200 text-[9px] font-semibold">
                      Usulan baru
                    </Badge>
                  )}
                </div>
                <span className="text-[10px] text-muted-foreground">
                  {rx.frekuensi}
                </span>
              </div>
            </label>
          ))}

          <Button
            onClick={handleSendRx}
            className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 text-white hover:from-teal-700 hover:to-emerald-700 shadow-md"
          >
            <Send className="mr-2 h-4 w-4" />
            Kirim e-Resep ke Farmasi via SatuSehat
          </Button>
        </CardContent>
      </Card>

      {/* ── Footer: AI Disclaimer ── */}
      <div className="rounded-xl border border-teal-100 bg-teal-50/40 px-4 py-3">
        <div className="flex items-start gap-2">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
          <p className="text-[11px] leading-relaxed text-teal-800">
            <span className="font-semibold">AI bersifat augmentasi.</span>{" "}
            Keputusan klinis akhir sepenuhnya pada dokter. Semua saran AI harus
            divalidasi sesuai pedoman praktik klinis.
          </p>
        </div>
      </div>
    </aside>
  );
}

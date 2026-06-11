"use client";

import React from "react";
import {
  User,
  Heart,
  Thermometer,
  Weight,
  Wind,
  AlertTriangle,
  Pill,
  FileText,
  ShieldCheck,
  Activity,
  MessageCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  dataPasien,
  dataTandaVital,
  dataAlergi,
  dataRiwayat,
  dataObatRutin,
  keluhanUtama,
} from "@/lib/data";

const vitalIcons: Record<string, React.ReactNode> = {
  "Tekanan Darah": <Heart className="h-4 w-4" />,
  Nadi: <Activity className="h-4 w-4" />,
  Suhu: <Thermometer className="h-4 w-4" />,
  "Berat Badan": <Weight className="h-4 w-4" />,
  "SpO₂": <Wind className="h-4 w-4" />,
};

function statusColor(status: string) {
  if (status === "danger") return "text-red-600 bg-red-50 border-red-200";
  if (status === "warning") return "text-amber-600 bg-amber-50 border-amber-200";
  return "text-teal-700 bg-teal-50/50 border-teal-100";
}

function statusDot(status: string) {
  if (status === "danger") return "bg-red-500";
  if (status === "warning") return "bg-amber-500";
  return "bg-emerald-500";
}

export default function PatientPanel() {
  return (
    <aside className="flex flex-col gap-4">
      {/* ── Kartu Pasien ── */}
      <Card className="border-teal-100 shadow-sm">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-teal-100 to-cyan-100 text-teal-700">
              <User className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <CardTitle className="text-base font-semibold text-foreground">
                {dataPasien.nama}
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                {dataPasien.usia} tahun · {dataPasien.jenisKelamin}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs">
            <span className="text-muted-foreground">No. Rekam Medis</span>
            <span className="font-mono font-semibold text-foreground">
              {dataPasien.noRM}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-2 text-xs">
            <span className="text-emerald-700">{dataPasien.jaminan}</span>
            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-emerald-200 text-[10px]">
              <ShieldCheck className="mr-0.5 h-3 w-3" />
              Aktif
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* ── Tanda Vital ── */}
      <Card className="border-teal-100 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Activity className="h-4 w-4 text-teal-600" />
            Tanda Vital
            <Badge
              variant="outline"
              className="ml-auto border-slate-200 bg-slate-50 text-[10px] font-normal text-muted-foreground"
            >
              Triase perawat
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2">
            {dataTandaVital.map((v) => (
              <div
                key={v.label}
                className={`relative rounded-lg border px-3 py-2.5 ${statusColor(v.status)} ${
                  v.label === "Tekanan Darah" ? "col-span-2" : ""
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className={`inline-block h-1.5 w-1.5 rounded-full ${statusDot(v.status)}`}
                  />
                  <span className="text-[10px] uppercase tracking-wide opacity-70">
                    {v.label}
                  </span>
                </div>
                <div className="mt-1 flex items-baseline gap-1">
                  <span className="text-lg font-bold leading-none">
                    {v.nilai}
                  </span>
                  <span className="text-[10px] opacity-60">{v.satuan}</span>
                </div>
                {v.status === "danger" && (
                  <AlertTriangle className="absolute right-2 top-2 h-4 w-4 text-red-400 animate-pulse" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ── Alergi ── */}
      <div className="rounded-xl border-2 border-amber-300 bg-gradient-to-r from-amber-50 to-orange-50 px-4 py-3 shadow-sm">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-600" />
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
            Alergi
          </span>
        </div>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {dataAlergi.map((a) => (
            <Badge
              key={a.nama}
              className="border-amber-300 bg-amber-100 text-amber-800 hover:bg-amber-100 text-xs font-semibold"
            >
              {a.nama}
            </Badge>
          ))}
        </div>
      </div>

      {/* ── Riwayat ── */}
      <Card className="border-teal-100 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-sm">
            <FileText className="h-4 w-4 text-teal-600" />
            Riwayat Penyakit
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {dataRiwayat.map((r) => (
            <div
              key={r.nama}
              className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs"
            >
              <span className="font-medium text-foreground">{r.nama}</span>
              <span className="text-muted-foreground">{r.durasi}</span>
            </div>
          ))}
          <div className="mt-1 border-t border-slate-100 pt-2">
            <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              <Pill className="h-3 w-3" /> Obat Rutin
            </p>
            <div className="mt-1.5 space-y-1">
              {dataObatRutin.map((o) => (
                <div
                  key={o.nama}
                  className="flex items-center justify-between rounded-md bg-blue-50 px-3 py-1.5 text-xs"
                >
                  <span className="font-medium text-blue-800">
                    {o.nama} {o.dosis}
                  </span>
                  <span className="text-blue-500">{o.frekuensi}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ── Keluhan Utama ── */}
      <Card className="border-teal-100 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-sm">
            <MessageCircle className="h-4 w-4 text-teal-600" />
            Keluhan Utama
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-foreground italic">
            &ldquo;{keluhanUtama}&rdquo;
          </p>
        </CardContent>
      </Card>
    </aside>
  );
}

"use client";

import React, { useState, useCallback } from "react";
import {
  Mic,
  MicOff,
  Save,
  Sparkles,
  FileEdit,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { draftSOAP, dataTranskrip } from "@/lib/data";
import { toast } from "sonner";

type RecordingState = "idle" | "recording" | "done";

const soapLabels: { key: keyof typeof draftSOAP; label: string; color: string }[] = [
  { key: "subjective", label: "Subjective", color: "bg-blue-100 text-blue-700 border-blue-200" },
  { key: "objective", label: "Objective", color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
  { key: "assessment", label: "Assessment", color: "bg-purple-100 text-purple-700 border-purple-200" },
  { key: "plan", label: "Plan", color: "bg-amber-100 text-amber-700 border-amber-200" },
];

export default function ScribePanel() {
  const [recState, setRecState] = useState<RecordingState>("idle");
  const [showTranscript, setShowTranscript] = useState(false);
  const [soap, setSoap] = useState(draftSOAP);

  const handleRecord = useCallback(() => {
    if (recState === "idle") {
      setRecState("recording");
      // Simulate recording then transcript after 3 seconds
      setTimeout(() => {
        setRecState("done");
        setShowTranscript(true);
      }, 3000);
    } else if (recState === "recording") {
      setRecState("done");
      setShowTranscript(true);
    } else {
      // Reset
      setRecState("idle");
      setShowTranscript(false);
    }
  }, [recState]);

  const handleSoapChange = useCallback(
    (key: keyof typeof draftSOAP, value: string) => {
      setSoap((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const handleSave = useCallback(() => {
    toast.success("Catatan SOAP berhasil disimpan ke RME", {
      description: "Data telah tersinkronisasi dengan SatuSehat.",
    });
  }, []);

  return (
    <div className="flex flex-col gap-4">
      {/* ── Ambient Scribe ── */}
      <Card className="border-teal-100 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Mic className="h-4 w-4 text-teal-600" />
            Ambient Scribe
            <Badge
              variant="outline"
              className="ml-auto border-purple-200 bg-purple-50 text-[10px] font-medium text-purple-600"
            >
              <Sparkles className="mr-0.5 h-2.5 w-2.5" /> AI Powered
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Mic button */}
          <div className="flex flex-col items-center gap-3 py-2">
            <div className="relative">
              {recState === "recording" && (
                <span className="absolute inset-0 rounded-full bg-red-400 animate-pulse-ring" />
              )}
              <button
                onClick={handleRecord}
                className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-full shadow-lg transition-all duration-300 ${
                  recState === "recording"
                    ? "bg-red-500 text-white scale-110"
                    : recState === "done"
                    ? "bg-teal-100 text-teal-700 hover:bg-teal-200"
                    : "bg-gradient-to-br from-teal-500 to-teal-700 text-white hover:shadow-xl hover:scale-105 animate-glow"
                }`}
                aria-label={recState === "recording" ? "Hentikan Rekaman" : "Rekam Percakapan"}
              >
                {recState === "recording" ? (
                  <MicOff className="h-6 w-6" />
                ) : (
                  <Mic className="h-6 w-6" />
                )}
              </button>
            </div>

            {recState === "idle" && (
              <span className="text-sm font-medium text-teal-700">
                Rekam Percakapan
              </span>
            )}

            {recState === "recording" && (
              <div className="flex flex-col items-center gap-2">
                <div className="flex items-end gap-1">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span
                      key={i}
                      className={`inline-block w-1 rounded-full bg-red-400 ${
                        i === 0
                          ? "h-3 animate-mic-wave"
                          : i === 1
                          ? "h-5 animate-mic-wave-delay-1"
                          : i === 2
                          ? "h-7 animate-mic-wave-delay-2"
                          : i === 3
                          ? "h-5 animate-mic-wave-delay-3"
                          : "h-3 animate-mic-wave"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-medium text-red-600">
                  Merekam... Ketuk untuk berhenti
                </span>
              </div>
            )}

            {recState === "done" && (
              <span className="text-xs text-muted-foreground">
                Rekaman selesai · Ketuk untuk reset
              </span>
            )}
          </div>

          {/* Transcript */}
          {showTranscript && (
            <div className="animate-slide-up rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                <FileEdit className="h-3 w-3" /> Transkrip Percakapan
              </p>
              <div className="max-h-48 space-y-2 overflow-y-auto pr-1">
                {dataTranskrip.map((line, i) => (
                  <div key={i} className="flex gap-2 text-xs leading-relaxed">
                    <Badge
                      variant="outline"
                      className={`mt-0.5 shrink-0 text-[9px] ${
                        line.speaker === "dokter"
                          ? "border-teal-200 bg-teal-50 text-teal-700"
                          : "border-blue-200 bg-blue-50 text-blue-700"
                      }`}
                    >
                      {line.speaker === "dokter" ? "Dokter" : "Pasien"}
                    </Badge>
                    <span className="text-foreground">{line.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ── SOAP Notes ── */}
      <Card className="border-teal-100 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-sm">
            <FileEdit className="h-4 w-4 text-teal-600" />
            Catatan SOAP
            <Badge className="ml-auto border-purple-300 bg-purple-100 text-[10px] font-semibold text-purple-700 hover:bg-purple-100">
              <Sparkles className="mr-0.5 h-2.5 w-2.5" /> Draft AI
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {soapLabels.map(({ key, label, color }) => (
            <div key={key}>
              <Badge
                variant="outline"
                className={`mb-1.5 text-[10px] font-bold uppercase tracking-wider ${color}`}
              >
                {label}
              </Badge>
              <Textarea
                value={soap[key]}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                  handleSoapChange(key, e.target.value)
                }
                className="min-h-[80px] resize-none border-slate-200 bg-white text-xs leading-relaxed text-foreground focus:border-teal-300 focus:ring-teal-200"
              />
            </div>
          ))}

          <Button
            onClick={handleSave}
            className="w-full bg-gradient-to-r from-teal-600 to-teal-700 text-white hover:from-teal-700 hover:to-teal-800 shadow-md"
          >
            <Save className="mr-2 h-4 w-4" />
            Simpan ke RME
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

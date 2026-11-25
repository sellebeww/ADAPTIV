import type React from 'react';
import { ArrowRight } from 'lucide-react';
import type { AssessmentFlow } from '../useAssessmentFlow';

export const Phase7: React.FC<{ flow: AssessmentFlow }> = ({ flow }) => {
  const { session, onViewPassport, onResetSession, shown } = flow;
  return (
    <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#3F55F0] via-[#2A38B8] to-[#0F1B4A] text-white shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-md text-white">
            Fase 7 Selesai: Sesi Berhasil Diuji
          </span>
          <h2 className="text-2xl font-black text-white">
            Paspor Kemampuan Adaptiv Diterbitkan
          </h2>
          <p className="text-xs text-blue-100 max-w-xl">
            Bukti dinamis adaptabilitas {session.participant.name} kini terdaftar secara resmi dengan verifikasi QR code dan indeks terhitung.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
        <button type="button"
          onClick={onViewPassport}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-blue-50 text-[#0F1B4A] text-sm font-bold transition-all shadow-lg"
        >
          Lihat Paspor Kemampuan Lengkap
          <ArrowRight className="w-4 h-4 text-[#3F55F0]" />
        </button>
        {onResetSession && (
          <button type="button"
            onClick={onResetSession}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl border border-white/40 hover:bg-white/10 text-white text-sm font-bold transition-colors"
          >
            Mulai Sesi Baru
          </button>
        )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/20">
        <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md">
          <span className="text-xs text-blue-200 block">Indeks Adaptasi (IA)</span>
          <span className="text-2xl font-black text-white font-mono">
            {shown.adaptationIndex}
          </span>
          <span className="text-xs text-emerald-300 block font-semibold mt-0.5">
            {shown.level}
          </span>
        </div>
        <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md">
          <span className="text-xs text-blue-200 block">Selisih Transfer</span>
          <span className="text-2xl font-black text-white font-mono">
            {shown.transferGap}
          </span>
          <span className="text-xs text-blue-200 block mt-0.5">
            Tahan terhadap variasi
          </span>
        </div>
        <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md">
          <span className="text-xs text-blue-200 block">Kalibrasi Diri</span>
          <span className="text-2xl font-black text-white font-mono">
            {shown.calibration}
          </span>
          <span className="text-xs text-blue-200 block mt-0.5">
            Akurasi prediksi seimbang
          </span>
        </div>
        <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md">
          <span className="text-xs text-blue-200 block">Batas Kemampuan Teridentifikasi</span>
          <span className="text-sm font-bold text-amber-300 block capitalize mt-1 truncate">
            {shown.weakestCategory}
          </span>
          <span className="text-xs text-blue-200 block mt-0.5">
            Area target pelatihan
          </span>
        </div>
      </div>
    </div>
  );
};

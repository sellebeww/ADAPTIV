import type React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import type { AssessmentFlow } from '../useAssessmentFlow';

export const Phase0: React.FC<{ flow: AssessmentFlow }> = ({ flow }) => {
  const { session, handleNextPhase } = flow;
  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E3E8F8] shadow-xs space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#3F55F0]/10 text-[#3F55F0]">
            Fase 0: Persiapan &amp; Garis Awal
          </span>
          <h2 className="text-xl font-bold text-[#0F1B4A] mt-2">
            {session.baseTask.title}
          </h2>
          <p className="text-sm text-[#5B6585] mt-1 max-w-2xl">
            {session.baseTask.objective}
          </p>
        </div>
        <div className="text-right">
          <span className="text-xs text-[#5B6585]">Estimasi Waktu:</span>
          <div className="text-sm font-bold text-[#0F1B4A]">
            {session.baseTask.estMinutes} Menit
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="p-5 rounded-2xl bg-[#F6F8FF] border border-[#E3E8F8]">
          <h3 className="text-sm font-bold text-[#0F1B4A] flex items-center gap-2 mb-3">
            <ShieldCheck className="w-4 h-4 text-[#3F55F0]" />
            Instruksi Langkah Standar (SOP PUIL 2020)
          </h3>
          <ul className="space-y-2 text-xs text-[#0F1B4A]">
            {session.baseTask.instructions.map((ins, i) => (
              <li key={i} className="leading-relaxed">{ins}</li>
            ))}
          </ul>
        </div>

        <div className="p-5 rounded-2xl bg-[#F6F8FF] border border-[#E3E8F8] space-y-4">
          <div>
            <h4 className="text-xs font-bold text-[#0F1B4A] uppercase tracking-wider mb-2">
              Bahan &amp; Komponen yang Disiapkan
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {session.baseTask.materials.map((m, i) => (
                <span key={i} className="px-2.5 py-1 rounded-lg bg-white border border-[#E3E8F8] text-xs text-[#0F1B4A]">
                  {m}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-[#0F1B4A] uppercase tracking-wider mb-2">
              Alat Uji &amp; Keselamatan Kerja
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {session.baseTask.tools.map((t, i) => (
                <span key={i} className="px-2.5 py-1 rounded-lg bg-white border border-[#E3E8F8] text-xs text-[#3F55F0] font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-[#E3E8F8]">
        <button type="button"
          onClick={handleNextPhase}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#3F55F0] hover:bg-[#2A38B8] text-white text-sm font-semibold transition-all shadow-md shadow-[#3F55F0]/20"
        >
          Mulai Tugas Dasar (Fase 1)
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

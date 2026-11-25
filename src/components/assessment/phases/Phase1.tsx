import type React from 'react';
import { ArrowRight, FileCheck, Clock, Info } from 'lucide-react';
import type { AssessmentFlow } from '../useAssessmentFlow';

export const Phase1: React.FC<{ flow: AssessmentFlow }> = ({ flow }) => {
  const { session, handleNextPhase } = flow;
  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E3E8F8] shadow-xs space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#16A34A]/10 text-[#166534]">
            Fase 1: Pengerjaan Tugas Dasar
          </span>
          <h2 className="text-xl font-bold text-[#0F1B4A] mt-2">
            Demonstrasi Prosedur Standar Perakitan
          </h2>
          <p className="text-sm text-[#5B6585] mt-1">
            Lakukan perakitan saklar tunggal &amp; 1 lampu pada papan kerja. Unggah bukti uji tahanan isolasi dan tegangan kerja.
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F6F8FF] border border-[#E3E8F8] text-xs font-semibold text-[#0F1B4A]">
          <Clock className="w-3.5 h-3.5 text-[#3F55F0]" />
          Waktu Berjalan: 18:42
        </div>
      </div>

      {/* Evidence uploaded */}
      <div className="p-5 rounded-2xl border border-[#E3E8F8] bg-[#F6F8FF] space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#0F1B4A] uppercase tracking-wider flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-[#15803D]" />
            Bukti Pengerjaan Tugas Dasar Terverifikasi
          </span>
          <span className="text-xs text-[#166534] font-semibold bg-[#16A34A]/10 px-2 py-0.5 rounded-md">
            Baseline Lulus (Skor 3.5 / 4.0)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {session.evidence.filter(e => e.phase === 1).map((ev) => (
            <div key={ev.id} className="p-3 bg-white rounded-xl border border-[#E3E8F8] flex gap-3 items-center">
              <img
                src={ev.url}
                alt={ev.title}
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1 min-w-0">
                <h5 className="text-xs font-bold text-[#0F1B4A] truncate">{ev.title}</h5>
                <p className="text-xs text-[#5B6585] line-clamp-1">{ev.note}</p>
                <div className="text-xs text-[#3F55F0] font-mono mt-0.5">
                  V: 221.4V | Isolasi: &gt;100 MΩ
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-3">
        <Info className="w-5 h-5 text-amber-700 shrink-0" />
        <div>
          <strong>Garis Awal Tercapai:</strong> Peserta telah membuktikan mampu mengulang prosedur dasar dengan baik. Penilai kini dapat memicu <em>Perubahan Kondisi</em> untuk menguji adaptabilitas.
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-[#E3E8F8]">
        <button type="button"
          onClick={handleNextPhase}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#3F55F0] hover:bg-[#2A38B8] text-white text-sm font-semibold transition-all shadow-md shadow-[#3F55F0]/20"
        >
          Lanjut ke Perubahan Kondisi (Fase 2)
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

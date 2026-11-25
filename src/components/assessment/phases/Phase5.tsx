import type React from 'react';
import { ArrowRight } from 'lucide-react';
import type { AssessmentFlow } from '../useAssessmentFlow';
import { RoleNotice } from '../RoleNotice';

export const Phase5: React.FC<{ flow: AssessmentFlow }> = ({ flow }) => {
  const { locked, reflectionOutcome, setReflectionOutcome, reflectionWorked, setReflectionWorked, reflectionMissed, setReflectionMissed, reflectionNextTime, setReflectionNextTime, reflectionIncomplete, handleSaveReflection } = flow;
  return (
    <>
    
    <RoleNotice phase={5} flow={flow} />
    <fieldset disabled={locked(5)} className="contents min-w-0">
    <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E3E8F8] shadow-xs space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#3F55F0]/10 text-[#3F55F0]">
            Fase 5: Evaluasi Diri &amp; Metakognisi
          </span>
          <h2 className="text-xl font-bold text-[#0F1B4A] mt-2">
            Bandingkan Prediksimu dengan Kenyataan
          </h2>
          <p className="text-sm text-[#5B6585] mt-1">
            Refleksi jujur mengasah batas kemampuan dan mencegah overconfidence di tempat kerja nyata.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="as-field-3" className="block text-xs font-bold text-[#0F1B4A] uppercase tracking-wider mb-1.5">
            1. Bagaimana hasil nyata pengujian dibandingkan dengan prediksimu awal?
          </label>
          <textarea id="as-field-3"
            value={reflectionOutcome}
            onChange={(e) => setReflectionOutcome(e.target.value)}
            rows={2}
            className="w-full p-3.5 rounded-2xl border border-[#E3E8F8] bg-[#F6F8FF] text-xs text-[#0F1B4A] focus:bg-white focus:border-[#3F55F0] focus:ring-2 focus:ring-[#3F55F0]/20"
          />
        </div>

        <div>
          <label htmlFor="as-field-4" className="block text-xs font-bold text-[#0F1B4A] uppercase tracking-wider mb-1.5">
            2. Apa bagian rencana yang berjalan sukses?
          </label>
          <input id="as-field-4"
            type="text"
            value={reflectionWorked}
            onChange={(e) => setReflectionWorked(e.target.value)}
            className="w-full p-3.5 rounded-2xl border border-[#E3E8F8] bg-[#F6F8FF] text-xs text-[#0F1B4A] focus:bg-white focus:border-[#3F55F0] focus:ring-2 focus:ring-[#3F55F0]/20"
          />
        </div>

        <div>
          <label htmlFor="as-field-5" className="block text-xs font-bold text-[#0F1B4A] uppercase tracking-wider mb-1.5">
            3. Apa bagian yang meleset atau tak terduga saat praktik?
          </label>
          <input id="as-field-5"
            type="text"
            value={reflectionMissed}
            onChange={(e) => setReflectionMissed(e.target.value)}
            className="w-full p-3.5 rounded-2xl border border-[#E3E8F8] bg-[#F6F8FF] text-xs text-[#0F1B4A] focus:bg-white focus:border-[#3F55F0] focus:ring-2 focus:ring-[#3F55F0]/20"
          />
        </div>

        <div>
          <label htmlFor="as-field-6" className="block text-xs font-bold text-[#0F1B4A] uppercase tracking-wider mb-1.5">
            4. Apa yang akan kamu lakukan berbeda jika menghadapi situasi serupa di proyek berikutnya?
          </label>
          <textarea id="as-field-6"
            value={reflectionNextTime}
            onChange={(e) => setReflectionNextTime(e.target.value)}
            rows={2}
            className="w-full p-3.5 rounded-2xl border border-[#E3E8F8] bg-[#F6F8FF] text-xs text-[#0F1B4A] focus:bg-white focus:border-[#3F55F0] focus:ring-2 focus:ring-[#3F55F0]/20"
          />
        </div>
      </div>

      <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3 sm:gap-4 pt-4 border-t border-[#E3E8F8]">
        {reflectionIncomplete && (
          <span role="alert" className="text-xs font-semibold text-[#DC2626]">
            Lengkapi semua isian refleksi terlebih dahulu.
          </span>
        )}
        <button type="button"
          onClick={handleSaveReflection}
          disabled={reflectionIncomplete}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#3F55F0] hover:bg-[#2A38B8] disabled:opacity-50 disabled:hover:bg-[#3F55F0] text-white text-sm font-semibold transition-all shadow-md shadow-[#3F55F0]/20"
        >
          Simpan Refleksi &amp; Menuju Rubrik Penilai (Fase 6)
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
    </fieldset>
    
    </>
  );
};

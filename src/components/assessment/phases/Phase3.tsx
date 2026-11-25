import type React from 'react';
import { Lock } from 'lucide-react';
import type { AssessmentFlow } from '../useAssessmentFlow';
import { RoleNotice } from '../RoleNotice';

export const Phase3: React.FC<{ flow: AssessmentFlow }> = ({ flow }) => {
  const { locked, changeSummary, setChangeSummary, mainRisk, setMainRisk, plan, setPlan, confidence, setConfidence, predictionIncomplete, handleLockPrediction } = flow;
  return (
    <>
    
    <RoleNotice phase={3} flow={flow} />
    <fieldset disabled={locked(3)} className="contents min-w-0">
    <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E3E8F8] shadow-xs space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#3F55F0]/10 text-[#3F55F0]">
            Fase 3: Prediksi Terstruktur Sebelum Tindakan
          </span>
          <h2 className="text-xl font-bold text-[#0F1B4A] mt-2">
            Apa yang Akan Terjadi Ketika Kondisi Berubah?
          </h2>
          <p className="text-sm text-[#5B6585] mt-1">
            Jawab 4 pertanyaan metakognitif di bawah ini. Jawaban akan <strong>dikunci permanen</strong> dan dicap waktu sebelum Anda boleh menyentuh peralatan.
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#F6F8FF] border border-[#E3E8F8] text-xs font-semibold text-[#3F55F0]">
          <Lock className="w-3.5 h-3.5" />
          Sistem Anti-Cheat Timestamp
        </div>
      </div>

      <div className="space-y-4">
        
        {/* 1. Apa yang berubah */}
        <div>
          <label htmlFor="as-field-0" className="block text-xs font-bold text-[#0F1B4A] uppercase tracking-wider mb-1.5">
            1. Apa saja yang berubah dari konfigurasi awal?
          </label>
          <textarea id="as-field-0"
            value={changeSummary}
            onChange={(e) => setChangeSummary(e.target.value)}
            rows={2}
            className="w-full p-3.5 rounded-2xl border border-[#E3E8F8] bg-[#F6F8FF] text-xs text-[#0F1B4A] focus:bg-white focus:border-[#3F55F0] focus:ring-2 focus:ring-[#3F55F0]/20 transition-all"
            placeholder="Jelaskan komponen dan alur sirkuit yang berubah..."
          />
        </div>

        {/* 2. Risiko Terbesar */}
        <div>
          <label htmlFor="as-field-1" className="block text-xs font-bold text-[#0F1B4A] uppercase tracking-wider mb-1.5">
            2. Apa risiko bahaya / kegagalan teknis terbesar jika salah pasang?
          </label>
          <textarea id="as-field-1"
            rows={2}
            value={mainRisk}
            onChange={(e) => setMainRisk(e.target.value)}
            className="w-full p-3.5 rounded-2xl border border-[#E3E8F8] bg-[#F6F8FF] text-xs text-[#0F1B4A] focus:bg-white focus:border-[#3F55F0] focus:ring-2 focus:ring-[#3F55F0]/20 transition-all"
            placeholder="Contoh: Korsleting fasa-nol pada terminal strapping atau lampu mati total..."
          />
        </div>

        {/* 3. Rencana Penyesuaian */}
        <div>
          <label htmlFor="as-field-2" className="block text-xs font-bold text-[#0F1B4A] uppercase tracking-wider mb-1.5">
            3. Apa rencana langkah penyesuaianmu?
          </label>
          <textarea id="as-field-2"
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            rows={3}
            className="w-full p-3.5 rounded-2xl border border-[#E3E8F8] bg-[#F6F8FF] text-xs text-[#0F1B4A] focus:bg-white focus:border-[#3F55F0] focus:ring-2 focus:ring-[#3F55F0]/20 transition-all"
            placeholder="Langkah 1, langkah 2, langkah 3..."
          />
        </div>

        {/* 4. Tingkat Keyakinan (Kalibrasi Diri) */}
        <div className="p-4 rounded-2xl bg-[#F6F8FF] border border-[#E3E8F8] space-y-2">
          <div className="flex items-center justify-between">
            <span id="lbl-keyakinan" className="text-xs font-bold text-[#0F1B4A] uppercase tracking-wider">
              4. Seberapa yakin kamu dengan rencanamu? (Untuk mengukur Kalibrasi Diri)
            </span>
            <span className="text-xs font-extrabold text-[#3F55F0] bg-white px-2.5 py-0.5 rounded-lg border border-[#E3E8F8]">
              Skala {confidence} / 5
            </span>
          </div>
          <div role="group" aria-labelledby="lbl-keyakinan" className="grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setConfidence(level)}
                aria-pressed={confidence === level}
                className={`py-2 rounded-xl text-xs font-bold transition-all ${
                  confidence === level
                    ? 'bg-[#3F55F0] text-white shadow-sm'
                    : 'bg-white text-[#5B6585] border border-[#E3E8F8] hover:border-[#3F55F0]'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
          <div className="flex justify-between text-xs text-[#5B6585]" aria-hidden>
            <span>1 = Ragu</span>
            <span>5 = Sangat yakin</span>
          </div>
        </div>

      </div>

      <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#E3E8F8]">
        <span className={`text-xs ${predictionIncomplete ? 'font-semibold text-[#DC2626]' : 'text-[#5B6585]'}`} role={predictionIncomplete ? 'alert' : undefined}>
          {predictionIncomplete
            ? 'Lengkapi semua isian prediksi sebelum mengunci.'
            : 'Setelah dikirim, jawaban tidak dapat disunting kembali.'}
        </span>
        <button type="button"
          onClick={handleLockPrediction}
          disabled={predictionIncomplete}
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap px-6 py-3 rounded-2xl bg-[#3F55F0] hover:bg-[#2A38B8] disabled:opacity-50 disabled:hover:bg-[#3F55F0] text-white text-sm font-semibold transition-all shadow-md shadow-[#3F55F0]/20"
        >
          <Lock className="w-4 h-4" />
          Kunci &amp; Kirim Prediksi
        </button>
      </div>
    </div>
    </fieldset>
    
    </>
  );
};

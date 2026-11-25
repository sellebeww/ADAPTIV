import type React from 'react';
import { ArrowRight, Upload, Lightbulb } from 'lucide-react';
import type { AssessmentFlow } from '../useAssessmentFlow';

export const Phase4: React.FC<{ flow: AssessmentFlow }> = ({ flow }) => {
  const { session, setActiveHintModal, handleNextPhase } = flow;
  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E3E8F8] shadow-xs space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#4A8BFF]/15 text-[#3F55F0]">
            Fase 4: Eksekusi Penyesuaian Variasi Tugas
          </span>
          <h2 className="text-xl font-bold text-[#0F1B4A] mt-2">
            Lakukan Modifikasi Sirkuit di Papan Praktik
          </h2>
          <p className="text-sm text-[#5B6585] mt-1">
            Laksanakan rencana penyesuaianmu. Jika menemui jalan buntu, Anda boleh membuka <strong>Petunjuk Bertingkat</strong> (memengaruhi sub-skor kemandirian).
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900">
            Petunjuk Terbuka: {session.openedHintIds.length} / 3
          </span>
        </div>
      </div>

      {/* Tiered Hints Accordion / Cards */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-[#0F1B4A] uppercase tracking-wider flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-[#F59E0B]" />
          Sistem Petunjuk Bertingkat (Tiered Scaffolding)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {session.variation.hints.map((hint) => {
            const isOpened = session.openedHintIds.includes(hint.id);
            return (
              <div
                key={hint.id}
                className={`p-4 rounded-2xl border transition-all ${
                  isOpened
                    ? 'bg-amber-50/50 border-amber-200'
                    : 'bg-[#F6F8FF] border-[#E3E8F8] hover:border-[#3F55F0]/40'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-[#0F1B4A]">
                    {hint.levelTitle}
                  </span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-white border border-[#E3E8F8] text-[#DC2626]">
                    -{hint.penalty} Kemandirian
                  </span>
                </div>

                {isOpened ? (
                  <p className="text-xs text-[#0F1B4A] leading-relaxed pt-1 border-t border-amber-200/60">
                    {hint.text}
                  </p>
                ) : (
                  <div className="space-y-2 pt-1">
                    <p className="text-xs text-[#5B6585]">
                      Terkunci. Buka jika Anda membutuhkan panduan teknis.
                    </p>
                    <button type="button"
                      onClick={() => setActiveHintModal(hint.id)}
                      className="w-full py-2 px-3 rounded-xl bg-white border border-[#E3E8F8] hover:border-[#3F55F0] text-xs font-semibold text-[#3F55F0] transition-colors"
                    >
                      Buka Petunjuk Ini
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Evidence Upload Section for Variation */}
      <div className="p-5 rounded-2xl bg-[#F6F8FF] border border-[#E3E8F8] space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#0F1B4A] uppercase tracking-wider flex items-center gap-2">
            <Upload className="w-4 h-4 text-[#3F55F0]" />
            Bukti Pengerjaan Variasi Tugas
          </span>
          <span className="text-xs text-[#5B6585]">
            Foto/Video hasil wiring saklar tukar
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-white border border-[#E3E8F8] flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80"
              alt="Bukti Variasi"
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-[#0F1B4A] truncate">
                Hasil Modifikasi Saklar Tukar 2 Titik
              </div>
              <div className="text-xs text-[#5B6585]">
                Pengujian kontinuitas 0.02 Ω lulus
              </div>
            </div>
          </div>

          <div className="border-2 border-dashed border-[#E3E8F8] rounded-xl p-4 flex flex-col items-center justify-center text-center hover:bg-white transition-colors cursor-pointer">
            <Upload className="w-5 h-5 text-[#5B6585] mb-1" />
            <span className="text-xs font-semibold text-[#3F55F0]">Unggah Foto/Video Tambahan</span>
            <span className="text-xs text-[#5B6585]">Maks 100MB (Kompresi otomatis)</span>
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-[#E3E8F8]">
        <button type="button"
          onClick={handleNextPhase}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#3F55F0] hover:bg-[#2A38B8] text-white text-sm font-semibold transition-all shadow-md shadow-[#3F55F0]/20"
        >
          Lanjut ke Evaluasi Diri (Fase 5)
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

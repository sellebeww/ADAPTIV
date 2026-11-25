import type React from 'react';
import { AlertTriangle } from 'lucide-react';
import type { AssessmentFlow } from './useAssessmentFlow';

/** Konfirmasi sebelum membuka petunjuk bertingkat (mengurangi skor Kemandirian). */
export const HintModal: React.FC<{ flow: AssessmentFlow }> = ({ flow }) => {
  const { activeHintModal, setActiveHintModal, handleOpenHint } = flow;
  return (
    <>
  {activeHintModal && (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F1B4A]/60 backdrop-blur-xs animate-in fade-in">
      <div className="w-full max-w-md p-6 bg-white rounded-3xl shadow-2xl border border-[#E3E8F8] space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-base font-bold text-[#0F1B4A]">
            Peringatan Pengurangan Skor Kemandirian
          </h3>
          <p className="text-xs text-[#5B6585] mt-1 leading-relaxed">
            Membuka petunjuk ini akan tercatat dalam log audit sesi dan mengurangi sub-skor dimensi <strong>Kemandirian</strong>. Apakah Anda yakin ingin membuka petunjuk teknis ini?
          </p>
        </div>
        <div className="flex items-center justify-end gap-2 pt-2">
          <button type="button"
            onClick={() => setActiveHintModal(null)}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-[#5B6585] hover:bg-[#F6F8FF]"
          >
            Batalkan
          </button>
          <button type="button"
            onClick={() => handleOpenHint(activeHintModal)}
            className="px-4 py-2 rounded-xl bg-[#3F55F0] hover:bg-[#2A38B8] text-white text-xs font-semibold"
          >
            Ya, Buka Petunjuk
          </button>
        </div>
      </div>
    </div>
  )}
    </>
  );
};

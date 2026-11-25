import type React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion, } from 'motion/react';
import type { AssessmentFlow } from '../useAssessmentFlow';

export const Phase2: React.FC<{ flow: AssessmentFlow }> = ({ flow }) => {
  const { session, handleNextPhase } = flow;
  return (
    <motion.div 
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#0F1B4A] via-[#1E2888] to-[#2A38B8] text-white shadow-2xl relative overflow-hidden space-y-6 border border-[#4A8BFF]/40"
    >
      
      {/* Subtle Dynamic Arrow Motif Background */}
      <div className="absolute right-0 bottom-0 opacity-15 pointer-events-none translate-x-12 translate-y-12 animate-pulse">
        <img
          src="/brand/adaptiv-symbol-nobg.png"
          alt="Arrow Motif"
          className="w-96 h-96 object-contain"
        />
      </div>

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-[#4A8BFF]">
          <Sparkles className="w-4 h-4 text-[#4A8BFF] animate-pulse" />
          Fase 2: Dynamic Assessment Trigger
        </div>
        <div className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
          Validasi Sistem: Tepat 1 Kondisi Diubah
        </div>
      </div>

      {/* Card "Situasi Berubah" */}
      <div className="relative z-10 p-6 sm:p-8 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#4A8BFF] text-[#0F1B4A] flex items-center justify-center font-black text-2xl shadow-lg">
            2
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#4A8BFF]">
              Situasi Lapangan Berubah!
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              {session.variation.changedCondition}
            </h3>
          </div>
        </div>

        <p className="text-sm text-blue-100/90 leading-relaxed max-w-3xl">
          <strong>Relevansi Dunia Kerja:</strong> {session.variation.relevanceReason}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-white/10 text-xs">
          <div className="p-3 rounded-xl bg-black/20">
            <span className="text-blue-200 block text-[11px] uppercase font-bold">Kategori Variasi</span>
            <span className="font-semibold text-white capitalize">{session.variation.changeCategory}</span>
          </div>
          <div className="p-3 rounded-xl bg-black/20">
            <span className="text-blue-200 block text-[11px] uppercase font-bold">Tingkat Kesulitan</span>
            <span className="font-semibold text-white">Level {session.variation.difficulty} dari 5</span>
          </div>
          <div className="p-3 rounded-xl bg-black/20">
            <span className="text-blue-200 block text-[11px] uppercase font-bold">Aturan Penilaian</span>
            <span className="font-semibold text-white">Prediksi Wajib Terkunci Dahulu</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <div className="text-xs text-blue-200">
          <em>Ingat: Jangan langsung bertindak. Rumuskan prediksimu pada Fase 3.</em>
        </div>
        <button type="button"
          onClick={handleNextPhase}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#4A8BFF] hover:bg-white text-[#0F1B4A] text-sm font-bold transition-all shadow-lg shadow-[#4A8BFF]/30 hover:scale-105"
        >
          Masuk ke Lembar Prediksi (Fase 3)
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </motion.div>
  );
};

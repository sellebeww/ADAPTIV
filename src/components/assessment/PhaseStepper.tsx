import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { AssessmentFlow } from './useAssessmentFlow';

/** Kepala sesi (peserta, penilai) dan stepper fase. */
export const PhaseStepper: React.FC<{ flow: AssessmentFlow }> = ({ flow }) => {
  const { session, onUpdateSession, reached, phasesList } = flow;
  return (
  <div className="p-4 sm:p-6 rounded-3xl bg-white border border-[#E3E8F8] shadow-xs">
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#E3E8F8]">
      <div className="flex items-center gap-3">
        <div className="w-16 h-16 rounded-2xl bg-[#3F55F0]/10 flex items-center justify-center text-[#3F55F0] font-bold text-2xl">
          TITL
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#3F55F0] uppercase tracking-wider">
              Sesi Penilaian Adaptiv # {session.id}
            </span>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#16A34A]/10 text-[#166534]">
              {session.status.toUpperCase()}
            </span>
          </div>
          <h1 className="text-lg sm:text-xl font-bold text-[#0F1B4A]">
            {session.competency.name}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-[#5B6585]">
        <span className="font-semibold text-[#0F1B4A]">Peserta:</span> {session.participant.name} ({session.participant.class})
        <span className="mx-1">•</span>
        <span className="font-semibold text-[#0F1B4A]">Penilai:</span> {session.assessor.name}
      </div>
    </div>

    {/* 8-Phase Visual Flow Connected by Dynamic Curve Motif */}
    <div className="mt-5 overflow-x-auto px-4 pt-3 pb-5">
      <div className="flex items-start min-w-260 justify-between">
        {phasesList.map((p, idx) => {
          const isCurrent = session.currentPhase === p.phase;
          const isPassed = session.currentPhase > p.phase;
          return (
            <React.Fragment key={p.phase}>
              <button type="button"
                onClick={() => onUpdateSession({ ...session, currentPhase: p.phase })}
                disabled={p.phase > reached}
                aria-current={isCurrent ? 'step' : undefined}
                className={`flex flex-col items-center gap-2.5 transition-all text-center focus:outline-hidden ${
                  isCurrent
                    ? 'scale-105 font-bold text-[#3F55F0]'
                    : isPassed
                    ? 'text-[#15803D] hover:text-[#0F1B4A]'
                    : 'text-[#5B6585]'
                } disabled:opacity-60 disabled:cursor-not-allowed`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold transition-all ${
                    isCurrent
                      ? 'bg-[#3F55F0] text-white shadow-md shadow-[#3F55F0]/30 ring-4 ring-[#4A8BFF]/20'
                      : isPassed
                      ? 'bg-[#16A34A] text-white'
                      : 'bg-[#F6F8FF] text-[#5B6585] border border-[#E3E8F8]'
                  }`}
                >
                  {isPassed ? <CheckCircle2 className="w-5 h-5" /> : p.phase}
                </div>
                <span className="text-xs whitespace-nowrap">{p.label}</span>
              </button>
              {idx < phasesList.length - 1 && (
                <div className="flex-1 min-w-8 mx-3 mt-[22px] h-1 rounded-full bg-[#E3E8F8] relative overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#3F55F0] to-[#4A8BFF] transition-all duration-300"
                    style={{
                      width: session.currentPhase > p.phase ? '100%' : '0%'
                    }}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  </div>
  );
};

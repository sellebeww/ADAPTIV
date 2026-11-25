import type React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { RUBRIC_DIMENSIONS, calculateAdaptationIndex, getAdaptationLevel } from '../../../utils/scoring';
import type { AssessmentFlow } from '../useAssessmentFlow';
import { RoleNotice } from '../RoleNotice';

export const Phase6: React.FC<{ flow: AssessmentFlow }> = ({ flow }) => {
  const { locked, currentScores, handleScoreChange, handleRationaleChange, missingRationale, handleFinalizeEvaluation } = flow;
  return (
    <>
    
    <RoleNotice phase={6} flow={flow} />
    <fieldset disabled={locked(6)} className="contents min-w-0">
    <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E3E8F8] shadow-xs space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#16A34A]/10 text-[#166534]">
            Fase 6: Pengisian Rubrik &amp; Umpan Balik Penilai
          </span>
          <h2 className="text-xl font-bold text-[#0F1B4A] mt-2">
            Rubrik 5 Dimensi Adaptabilitas (Skala 0 - 4)
          </h2>
          <p className="text-sm text-[#5B6585] mt-1">
            Wajib sertakan alasan tertulis bila memberikan skor 0 atau 4 sesuai Bagian 7.7.
          </p>
        </div>

        {/* Realtime Live Calculated Adaptation Index Badge */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-[#3F55F0] to-[#2A38B8] text-white text-center shadow-lg">
          <span className="text-[11px] uppercase font-bold tracking-wider text-blue-200">
            Indeks Adaptasi (IA)
          </span>
          <div className="text-2xl font-black font-mono">
            {calculateAdaptationIndex(currentScores)} / 100
          </div>
        </div>
      </div>

      {/* 2-Column Layout: Rubric Dimension Scorers (Left) & Sticky Live Radar Scorecard (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Rubric Dimensions (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {RUBRIC_DIMENSIONS.map((dim, idx) => {
            const currentScoreObj = currentScores[idx];
            const scoreVal = currentScoreObj?.score ?? 0;

            return (
              <div
                key={dim.key}
                className="p-5 rounded-2xl bg-[#F6F8FF] border border-[#E3E8F8] space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-[#0F1B4A] flex items-center gap-2">
                      {dim.label}
                      <span className="text-xs font-semibold text-[#3F55F0] bg-white px-2 py-0.5 rounded-md border border-[#E3E8F8]">
                        Bobot {Math.round(dim.weight * 100)}%
                      </span>
                    </h4>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {[0, 1, 2, 3, 4].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => handleScoreChange(idx, num)}
                        className={`w-9 h-9 rounded-xl text-xs font-bold transition-all ${
                          scoreVal === num
                            ? 'bg-[#3F55F0] text-white shadow-md scale-105'
                            : 'bg-white text-[#5B6585] border border-[#E3E8F8] hover:border-[#3F55F0]'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Active Descriptor */}
                <div className="p-3 rounded-xl bg-white border border-[#E3E8F8] text-xs text-[#0F1B4A] leading-relaxed">
                  <span className="font-bold text-[#3F55F0]">Deskriptor Nilai {scoreVal}: </span>
                  {dim.descriptors[scoreVal]}
                </div>

                {/* Rationale if 0 or 4 */}
                {(scoreVal === 0 || scoreVal === 4) && (
                  <div className="pt-2">
                    <label htmlFor={`rationale-${idx}`} className="block text-[11px] font-bold text-[#DC2626] uppercase mb-1">
                      Alasan Tertulis Wajib (Skor {scoreVal}):
                    </label>
                    <input id={`rationale-${idx}`}
                      type="text"
                      value={currentScoreObj?.rationale ?? ''}
                      onChange={(e) => handleRationaleChange(idx, e.target.value)}
                      aria-invalid={!currentScoreObj?.rationale?.trim()}
                      className="w-full p-2.5 rounded-xl border border-red-200 bg-red-50/30 text-xs text-[#0F1B4A]"
                      placeholder="Tuliskan justifikasi detail..."
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Column: Sticky Live Radar Scorecard (4 cols) */}
        <div className="lg:col-span-4 sticky top-24 p-5 rounded-2xl bg-white border border-[#E3E8F8] shadow-sm space-y-4 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#5B6585] block">
            Visualisasi Live Radar Sesi
          </span>

          {/* Dynamic SVG Radar */}
          <div className="w-44 h-44 mx-auto relative flex items-center justify-center">
            <svg
              viewBox="0 0 160 160"
              className="w-full h-full overflow-visible"
              role="img"
              aria-label={`Radar skor rubrik: ${currentScores.map((c) => `${c.label} ${c.score} dari 4`).join(', ')}`}
            >
              {[0.25, 0.5, 0.75, 1.0].map((scale, sIdx) => {
                const pts = [0, 1, 2, 3, 4].map(i => {
                  const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
                  const r = scale * 55;
                  return `${80 + r * Math.cos(angle)},${80 + r * Math.sin(angle)}`;
                }).join(' ');
                return (
                  <polygon
                    key={sIdx}
                    points={pts}
                    fill="none"
                    stroke="#E3E8F8"
                    strokeWidth="1"
                  />
                );
              })}

              <polygon
                points={[
                  currentScores.find(s => s.key === 'prediksi')?.score ?? 0,
                  currentScores.find(s => s.key === 'penyesuaian')?.score ?? 0,
                  currentScores.find(s => s.key === 'hasil')?.score ?? 0,
                  currentScores.find(s => s.key === 'kemandirian')?.score ?? 0,
                  currentScores.find(s => s.key === 'evaluasi')?.score ?? 0
                ].map((score, i) => {
                  const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
                  const r = (score / 4) * 55;
                  return `${80 + r * Math.cos(angle)},${80 + r * Math.sin(angle)}`;
                }).join(' ')}
                fill="#4A8BFF"
                fillOpacity="0.3"
                stroke="#3F55F0"
                strokeWidth="2"
                className="transition-all duration-300"
              />
            </svg>
          </div>

          <div className="p-3 bg-[#F6F8FF] rounded-xl border border-[#E3E8F8] text-xs">
            <div className="text-xs font-semibold text-[#5B6585]">Prediksi Tingkat:</div>
            <div className="font-bold text-[#3F55F0]">
              {getAdaptationLevel(calculateAdaptationIndex(currentScores))}
            </div>
          </div>

          <button type="button"
            onClick={handleFinalizeEvaluation}
            disabled={missingRationale > 0}
            className="w-full py-3 px-4 rounded-xl bg-[#16A34A] hover:bg-emerald-700 disabled:opacity-50 disabled:hover:bg-[#16A34A] text-white text-xs font-bold transition-all shadow-md shadow-emerald-500/20 flex items-center justify-center gap-1.5"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Terbitkan Paspor (Fase 7)</span>
          </button>
          {missingRationale > 0 && (
            <p role="alert" className="text-xs font-semibold text-[#DC2626]">
              Isi alasan tertulis untuk {missingRationale} dimensi bernilai 0 atau 4.
            </p>
          )}
        </div>

      </div>
    </div>
    </fieldset>
    
    </>
  );
};

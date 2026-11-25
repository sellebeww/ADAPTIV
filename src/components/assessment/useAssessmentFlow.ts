/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import type { AssessmentPhase, AssessmentSession as SessionType, UserRole, RubricDimensionScore } from '../../types/adaptiv';
import {
  computeSessionResult,
  describeResult,
  suggestIndependenceScore,
  BASE_TASK_SCORE,
} from '../../utils/scoring';

export interface AssessmentSessionProps {
  session: SessionType;
  onUpdateSession: (updated: SessionType) => void;
  currentRole: UserRole;
  onViewPassport: () => void;
  onResetSession?: () => void;
  onSwitchRole?: (role: UserRole) => void;
}

/** State dan handler sesi penilaian; komponen fase hanya menampilkan dan memanggil ini. */
export function useAssessmentFlow({
  session,
  onUpdateSession,
  currentRole,
  onViewPassport,
  onResetSession,
  onSwitchRole
}: AssessmentSessionProps) {
  const [activeHintModal, setActiveHintModal] = useState<string | null>(null);
  // Highest phase reached; the stepper never jumps past it so a session cannot skip to the passport without a result.
  const [furthest, setFurthest] = useState<number>(session.currentPhase);
  const reached = Math.max(furthest, session.currentPhase);

  const ROLE_FOR: Partial<Record<number, { role: UserRole; label: string }>> = {
    3: { role: 'peserta', label: 'Siswa SMK (Peserta)' },
    5: { role: 'peserta', label: 'Siswa SMK (Peserta)' },
    6: { role: 'penilai', label: 'Guru Produktif (Penilai)' }
  };
  const locked = (phase: number) => {
    const need = ROLE_FOR[phase];
    return !!need && currentRole !== need.role && currentRole !== 'super_admin';
  };
  
  // Prediction Form State
  const [changeSummary, setChangeSummary] = useState(
    session.prediction?.changeSummary || 
    'Sirkuit kendali diubah dari saklar tunggal 1 titik menjadi saklar tukar (SPDT) 2 titik kendali untuk lampu yang sama.'
  );
  const [mainRisk, setMainRisk] = useState(
    session.prediction?.mainRisk || 
    'Tertukarnya kawat terminal common dengan strapping terminal yang memicu hubung singkat atau lampu hanya menyala di satu sisi.'
  );
  const [plan, setPlan] = useState(
    session.prediction?.plan || 
    '1. Putus suplai daya di MCB. 2. Tarik dua kawat strapping 1.5mm². 3. Ganti fiting/saklar ke unit SPDT. 4. Uji kontinuitas tanpa tegangan.'
  );
  const [confidence, setConfidence] = useState<number>(session.prediction?.confidence || 4);

  // Reflection Form State
  const [reflectionOutcome, setReflectionOutcome] = useState(
    session.reflection?.outcomeVsPrediction || 
    'Lampu berhasil dikendalikan dari kedua saklar tukar secara independen sesuai prediksi awal.'
  );
  const [reflectionWorked, setReflectionWorked] = useState(
    session.reflection?.worked || 
    'Pemasangan dua kabel strapping dan penguncian baut terminal berjalan tanpa trip pengaman.'
  );
  const [reflectionMissed, setReflectionMissed] = useState(
    session.reflection?.missed || 
    'Sempat terjadi gesekan isolasi kawat saat ditarik ke pipa konduit yang penuh.'
  );
  const [reflectionNextTime, setReflectionNextTime] = useState(
    session.reflection?.nextTime || 
    'Akan menggunakan kawat pancing dan pelumas kabel khusus instalatur listrik.'
  );

  // Rubric Scores State (for Assessor)
  const [manualScores, setCurrentScores] = useState<RubricDimensionScore[]>(
    session.scores || [
      { key: 'prediksi', label: 'Ketepatan Prediksi', weight: 0.20, score: 3, rationale: 'Prediksi alur strapping kawat sangat tepat.' },
      { key: 'penyesuaian', label: 'Kualitas Penyesuaian', weight: 0.30, score: 4, rationale: 'Pengerjaan rapi sesuai standar PUIL 2020.' },
      { key: 'hasil', label: 'Hasil Kerja Variasi', weight: 0.25, score: 3, rationale: 'Kedua titik kendali berfungsi prima.' },
      { key: 'kemandirian', label: 'Kemandirian', weight: 0.15, score: 3, rationale: 'Hanya menggunakan 1 pertanyaan pemandu.' },
      { key: 'evaluasi', label: 'Evaluasi Diri', weight: 0.10, score: 4, rationale: 'Refleksi tajam pada hambatan penarikan kawat.' }
    ]
  );

  const phasesList: { phase: AssessmentPhase; label: string }[] = [
    { phase: 0, label: '0. Persiapan' },
    { phase: 1, label: '1. Tugas Dasar' },
    { phase: 2, label: '2. Situasi Berubah' },
    { phase: 3, label: '3. Prediksi' },
    { phase: 4, label: '4. Penyesuaian' },
    { phase: 5, label: '5. Evaluasi Diri' },
    { phase: 6, label: '6. Penilaian Rubrik' },
    { phase: 7, label: '7. Paspor Siap' }
  ];

  const handleNextPhase = () => {
    if (session.currentPhase < 7) {
      const nextPhase = (session.currentPhase + 1) as AssessmentPhase;
      setFurthest((f) => Math.max(f, nextPhase));
      onUpdateSession({
        ...session,
        currentPhase: nextPhase,
        status: nextPhase === 7 ? 'selesai' : 'berjalan'
      });
    }
  };

  const predictionIncomplete = [changeSummary, mainRisk, plan].some((v) => !v.trim());
  const reflectionIncomplete = [reflectionOutcome, reflectionWorked, reflectionMissed, reflectionNextTime].some((v) => !v.trim());

  const handleLockPrediction = () => {
    if (predictionIncomplete) return;
    const updatedPrediction = {
      changeSummary,
      expectedEffects: [
        { category: 'Sirkuit', description: 'Memerlukan 2 titik saklar tukar (SPDT)' },
        { category: 'Kabeling', description: 'Penambahan 2 kawat strapping dalam pipa konduit' }
      ],
      mainRisk,
      plan,
      confidence,
      lockedAt: new Date().toISOString()
    };
    onUpdateSession({
      ...session,
      prediction: updatedPrediction,
      currentPhase: 4
    });
    setFurthest((f) => Math.max(f, 4));
  };

  const handleOpenHint = (hintId: string) => {
    if (!session.openedHintIds.includes(hintId)) {
      onUpdateSession({
        ...session,
        openedHintIds: [...session.openedHintIds, hintId]
      });
    }
    setActiveHintModal(null);
  };

  const handleSaveReflection = () => {
    if (reflectionIncomplete) return;
    const updatedReflection = {
      outcomeVsPrediction: reflectionOutcome,
      worked: reflectionWorked,
      missed: reflectionMissed,
      nextTime: reflectionNextTime,
      submittedAt: new Date().toISOString()
    };
    onUpdateSession({
      ...session,
      reflection: updatedReflection,
      currentPhase: 6
    });
    setFurthest((f) => Math.max(f, 6));
  };

  // Skor Kemandirian mengikuti penalti petunjuk yang dibuka sampai penilai mengubahnya sendiri.
  const [independenceOverridden, setIndependenceOverridden] = useState(Boolean(session.scores));
  const suggestedIndependence = suggestIndependenceScore(session.variation.hints, session.openedHintIds);
  const currentScores = manualScores.map((c) =>
    c.key === 'kemandirian' && !independenceOverridden
      ? { ...c, score: suggestedIndependence, rationale: `Membuka ${session.openedHintIds.length} dari ${session.variation.hints.length} petunjuk.` }
      : c
  );

  const handleScoreChange = (index: number, newScore: number) => {
    if (manualScores[index].key === 'kemandirian') setIndependenceOverridden(true);
    setCurrentScores(currentScores.map((c, i) => (i === index ? { ...c, score: newScore } : c)));
  };

  const handleRationaleChange = (index: number, rationale: string) => {
    if (manualScores[index].key === 'kemandirian') setIndependenceOverridden(true);
    setCurrentScores(currentScores.map((c, i) => (i === index ? { ...c, rationale } : c)));
  };

  const missingRationale = currentScores.filter((c) => (c.score === 0 || c.score === 4) && !(c.rationale ?? '').trim()).length;

  const handleFinalizeEvaluation = () => {
    if (missingRationale > 0) return;
    const calculatedResult = computeSessionResult(
      currentScores,
      BASE_TASK_SCORE,
      session.prediction?.confidence || confidence,
      session.variation.changeCategory
    );

    onUpdateSession({
      ...session,
      scores: currentScores,
      result: calculatedResult,
      currentPhase: 7,
      status: 'selesai'
    });
    setFurthest(7);
  };

  const shown = describeResult(session.result);

  return {
    session,
    onUpdateSession,
    currentRole,
    onViewPassport,
    onResetSession,
    onSwitchRole,
    activeHintModal,
    setActiveHintModal,
    furthest,
    setFurthest,
    reached,
    ROLE_FOR,
    locked,
    changeSummary,
    setChangeSummary,
    mainRisk,
    setMainRisk,
    plan,
    setPlan,
    confidence,
    setConfidence,
    reflectionOutcome,
    setReflectionOutcome,
    reflectionWorked,
    setReflectionWorked,
    reflectionMissed,
    setReflectionMissed,
    reflectionNextTime,
    setReflectionNextTime,
    manualScores,
    setCurrentScores,
    phasesList,
    handleNextPhase,
    predictionIncomplete,
    reflectionIncomplete,
    handleLockPrediction,
    handleOpenHint,
    handleSaveReflection,
    independenceOverridden,
    setIndependenceOverridden,
    suggestedIndependence,
    currentScores,
    handleScoreChange,
    handleRationaleChange,
    missingRationale,
    handleFinalizeEvaluation,
    shown
  };
}

export type AssessmentFlow = ReturnType<typeof useAssessmentFlow>;

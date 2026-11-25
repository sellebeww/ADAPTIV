import type React from 'react';
import type { AssessmentFlow } from './useAssessmentFlow';

/** Pemberitahuan bahwa fase ini diisi peran lain; tombol mengganti peran simulasi. */
export const RoleNotice: React.FC<{ phase: number; flow: AssessmentFlow }> = ({ phase, flow }) => {
  const { ROLE_FOR, locked, onSwitchRole } = flow;
  const need = ROLE_FOR[phase];
  if (!need || !locked(phase)) return null;
  return (
    <div role="status" className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-sm text-amber-900">
      <span>Fase ini diisi oleh <strong>{need.label}</strong>. Peran aktif saat ini hanya bisa melihat.</span>
      {onSwitchRole && (
        <button type="button" onClick={() => onSwitchRole(need.role)} className="shrink-0 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold">
          Ganti ke peran ini
        </button>
      )}
    </div>
  );
};

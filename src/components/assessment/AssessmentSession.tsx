/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAssessmentFlow, type AssessmentSessionProps } from './useAssessmentFlow';
import { PhaseStepper } from './PhaseStepper';
import { HintModal } from './HintModal';
import { Phase0 } from './phases/Phase0';
import { Phase1 } from './phases/Phase1';
import { Phase2 } from './phases/Phase2';
import { Phase3 } from './phases/Phase3';
import { Phase4 } from './phases/Phase4';
import { Phase5 } from './phases/Phase5';
import { Phase6 } from './phases/Phase6';
import { Phase7 } from './phases/Phase7';

const PHASES = [Phase0, Phase1, Phase2, Phase3, Phase4, Phase5, Phase6, Phase7];

export const AssessmentSession: React.FC<AssessmentSessionProps> = (props) => {
  const flow = useAssessmentFlow(props);
  const Phase = PHASES[flow.session.currentPhase];

  return (
    <div className="space-y-6">
      <PhaseStepper flow={flow} />

      {/* Animated Dynamic Phase Container */}
      <AnimatePresence mode="wait">
        <motion.div
          key={flow.session.currentPhase}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.22 }}
        >
          <Phase flow={flow} />
        </motion.div>
      </AnimatePresence>

      <HintModal flow={flow} />
    </div>
  );
};

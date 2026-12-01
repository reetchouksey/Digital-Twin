import React from 'react';
import { Html } from '@react-three/drei';
import { SAMPLE_MACHINES, MachineData } from '../../data/content';

interface DataTagsProps {
  activeMachineId?: string | null;
  onSelectMachine?: (machine: MachineData | null) => void;
  visible?: boolean;
  theme?: 'dark' | 'light';
  simulatedAlertId?: string | null;
}

export const DataTags: React.FC<DataTagsProps> = ({
  activeMachineId,
  onSelectMachine,
  visible = true,
  theme = 'dark',
  simulatedAlertId = null,
}) => {
  if (!visible) return null;

  const isLight = theme === 'light';
  // Display floating labels
  const displayedMachines = SAMPLE_MACHINES.slice(0, 5);

  return (
    <group>
      {displayedMachines.map((m, idx) => {
        const isSelected = activeMachineId === m.id;
        const isSimulatedAlert = simulatedAlertId === m.id;
        const statusColor = isSimulatedAlert
          ? 'bg-[#FF4D4D]'
          : m.status === 'running'
            ? isLight
              ? 'bg-[#0284C7]'
              : 'bg-[#B6FF3B]'
            : m.status === 'alert'
              ? 'bg-[#FF4D4D]'
              : 'bg-[#FFB020]';

        return (
          <group
            key={`tag-${m.id}`}
            position={[m.coordinates[0], m.coordinates[1] + 1.9, m.coordinates[2]]}
          >
            <Html center distanceFactor={16} className="pointer-events-auto select-none">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectMachine?.(isSelected ? null : m);
                }}
                className={`
                  flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] tracking-wider uppercase
                  transition-all duration-200 border whitespace-nowrap cursor-pointer shadow-md
                  ${isSimulatedAlert
                    ? 'bg-red-600 border-red-500 text-white animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.7)]'
                    : isSelected
                      ? isLight
                        ? 'bg-slate-900 border-[#0284C7] text-white shadow-[0_0_15px_rgba(2,132,199,0.4)]'
                        : 'bg-[#161922] border-[#B6FF3B] text-[#B6FF3B] shadow-[0_0_15px_rgba(182,255,59,0.3)]'
                      : isLight
                        ? 'bg-white/95 border-black/15 text-slate-800 hover:border-[#0284C7] hover:text-[#0284C7]'
                        : 'bg-[#0A0B0D]/90 border-white/15 text-white/80 hover:border-[#B6FF3B] hover:text-white'
                  }
                `}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${statusColor} ${isSimulatedAlert ? 'animate-ping' : 'animate-pulse'}`} />
                <span>[ 00{idx + 1} ]</span>
                <span className="font-semibold">{isSimulatedAlert ? 'STOPPAGE ALERT' : m.name.split(' ')[0]}</span>
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
};
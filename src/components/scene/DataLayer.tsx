import React from 'react';
import { Html } from '@react-three/drei';
import { SAMPLE_MACHINES, MachineData } from '../../data/content';

interface DataLayerProps {
  activeMachineId?: string | null;
  onSelectMachine?: (machine: MachineData | null) => void;
  visible?: boolean;
}

export const DataLayer: React.FC<DataLayerProps> = ({
  activeMachineId,
  onSelectMachine,
  visible = true,
}) => {
  if (!visible) return null;

  return (
    <group>
      {SAMPLE_MACHINES.map((m) => {
        const isSelected = activeMachineId === m.id;
        const statusBg =
          m.status === 'running'
            ? 'bg-twin-green'
            : m.status === 'alert'
            ? 'bg-twin-danger'
            : 'bg-twin-amber';
        const statusBorder =
          m.status === 'running'
            ? 'border-twin-green/40'
            : m.status === 'alert'
            ? 'border-twin-danger/50'
            : 'border-twin-amber/40';

        return (
          <group
            key={m.id}
            position={[m.coordinates[0], m.coordinates[1] + 1.85, m.coordinates[2]]}
          >
            <Html
              center
              distanceFactor={16}
              className="pointer-events-auto select-none"
            >
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectMachine?.(isSelected ? null : m);
                }}
                className={`
                  cursor-pointer px-2.5 py-1.5 rounded-md border font-mono text-[11px] whitespace-nowrap
                  transition-all duration-200 transform hover:scale-105 shadow-lg
                  ${isSelected
                    ? 'bg-twin-graphite/95 border-twin-cyan text-twin-white shadow-glow-cyan ring-1 ring-twin-cyan'
                    : 'bg-twin-graphite/85 border-white/10 text-twin-white/90 hover:border-twin-cyan/50 hover:bg-twin-graphite'}
                `}
              >
                {/* Header Row */}
                <div className="flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${statusBg} animate-pulse`} />
                  <span className="font-semibold text-xs tracking-tight">{m.name.split(' ')[0]} {m.name.split(' ')[1] || ''}</span>
                  <span className="text-[9px] text-twin-muted ml-0.5">[{m.status.toUpperCase()}]</span>
                </div>

                {/* Mini Metric & Bar */}
                <div className="mt-1 flex items-center gap-1.5 pt-1 border-t border-white/5">
                  <div className="w-12 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${statusBg}`}
                      style={{ width: `${m.load}%` }}
                    />
                  </div>
                  <span className="text-[9px] text-twin-cyan">{m.temp}</span>
                </div>
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
};


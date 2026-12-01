import React, { useState } from 'react';
import { SAMPLE_MACHINES, MachineData } from '../../data/content';
import { Activity, Thermometer, AlertOctagon, CheckCircle2, BellRing, Wrench, ShieldAlert } from 'lucide-react';

interface LiveMonitoringProps {
  activeMachineId?: string | null;
  onHoverMachine: (id: string | null) => void;
  onSelectMachine: (machine: MachineData | null) => void;
  simulatedAlertId?: string | null;
  onToggleSimulatedAlert?: (id: string | null) => void;
}

export const LiveMonitoring: React.FC<LiveMonitoringProps> = ({
  activeMachineId,
  onHoverMachine,
  onSelectMachine,
  simulatedAlertId = null,
  onToggleSimulatedAlert,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'running' | 'idle' | 'alert'>('all');

  // If a simulated alert is active on machine m1, override its status
  const machines = SAMPLE_MACHINES.map((m) => {
    if (m.id === simulatedAlertId) {
      return {
        ...m,
        status: 'alert' as const,
        temp: '89.4°C (OVERHEAT)',
        throughput: '0 units/hr (PAUSED)',
        vibration: 'Alert',
      };
    }
    return m;
  });

  const filteredMachines = machines.filter(
    (m) => selectedFilter === 'all' || m.status === selectedFilter
  );

  const activeMachine = machines.find((m) => m.id === activeMachineId) || machines[0];
  const isAlertActive = Boolean(simulatedAlertId);

  const handleTriggerFault = () => {
    if (isAlertActive) {
      onToggleSimulatedAlert?.(null);
    } else {
      onToggleSimulatedAlert?.('m1'); // Trigger breakdown alert on Machining Line 01
      onSelectMachine(machines[0]);
    }
  };

  return (
    <section id="live-monitoring" className="relative py-20 sm:py-28 lg:py-40 px-4 sm:px-8 lg:px-12 pointer-events-none"> {/* responsive fix */}
      <div className="max-w-6xl mx-auto pointer-events-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono tracking-widest text-slate-500 dark:text-white/50 uppercase mb-8 pb-4 border-b border-black/[0.08] dark:border-white/[0.08] gap-4">
          <div className="flex items-center gap-3">
            <span>[ 004 ] Live Operations &amp; Downtime Protection</span>
          </div>

          <div className="flex flex-wrap items-center gap-3"> {/* responsive fix */}
            {/* Interactive Alert Simulation Button */}
            <button
              type="button"
              onClick={handleTriggerFault}
              className={`
                flex items-center gap-2 px-4 py-2.5 min-h-[44px] lg:min-h-[34px] lg:py-1.5 rounded-full font-mono text-xs font-bold transition-all shadow-sm border cursor-pointer
                ${isAlertActive
                  ? 'bg-red-500 text-white border-red-600 animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.5)]'
                  : 'bg-red-500/10 dark:bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30 hover:bg-red-500/25'
                }
              `} /* responsive fix */
            >
              <AlertOctagon className="w-3.5 h-3.5" />
              <span>{isAlertActive ? 'Clear Stoppage Alert' : 'Test Breakdown Alert'}</span>
            </button>

            <span className={`flex items-center gap-2 font-bold ${isAlertActive ? 'text-red-500' : 'text-[#65A30D] dark:text-[#B6FF3B]'}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${isAlertActive ? 'bg-red-500' : 'bg-[#65A30D] dark:bg-[#B6FF3B]'} animate-ping`} />
              {isAlertActive ? 'STOPPAGE ALERT ACTIVE' : 'Live View Active'}
            </span>
          </div>
        </div>

        {/* Breakdown Notification Explanatory Banner */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-white/95 dark:bg-[#11141D]/95 border border-black/[0.08] dark:border-white/10 backdrop-blur-2xl shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-red-600 dark:text-red-400 uppercase">
                <BellRing className="w-4 h-4 animate-bounce" />
                <span>Instant Stoppage &amp; Downtime Alert System</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-[#F2F2EE]">
                Prevent costly stoppages. Spot issues in seconds.
              </h3>
              <p className="text-sm text-slate-600 dark:text-white/70 font-body leading-relaxed">
                When a station slows down, overheats, or stops unexpectedly, your 3D view immediately highlights the affected unit in <span className="font-bold text-red-500">flashing red</span> and notifies your response team before delays spread across the shift.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-2 font-mono text-xs">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-black/40 border border-black/5 dark:border-white/10">
                <ShieldAlert className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span className="text-slate-800 dark:text-white/90">Immediate stoppage &amp; delay detection</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-black/40 border border-black/5 dark:border-white/10">
                <Wrench className="w-4 h-4 text-[#65A30D] dark:text-[#B6FF3B] flex-shrink-0" />
                <span className="text-slate-800 dark:text-white/90">Instant alerts via SMS, Slack &amp; Email</span>
              </div>
            </div>
          </div>
        </div>

        {/* Big Sample Metric Counters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 pb-12 sm:pb-16 border-b border-black/[0.08] dark:border-white/[0.08]"> {/* responsive fix */}
          <div className="p-5 sm:p-6 lg:p-7 rounded-2xl bg-white/95 dark:bg-[#11141D]/95 backdrop-blur-xl border border-black/[0.08] dark:border-white/10 shadow-lg"> {/* responsive fix */}
            <div className="text-xs font-mono text-slate-500 dark:text-white/50 mb-2 uppercase tracking-wider flex flex-wrap items-center gap-2">
              <span>Active Stations</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/5 text-slate-600 dark:text-white/60">[ SAMPLE ]</span>
            </div>
            <div className="text-[clamp(2.5rem,4.5vw,4.5rem)] font-display font-extrabold tracking-tight text-slate-900 dark:text-[#F2F2EE] leading-none"> {/* responsive fix */}
              {isAlertActive ? '07' : '08'}<span className="text-lg sm:text-xl lg:text-2xl text-slate-400 dark:text-white/40 font-mono font-normal"> / 08</span>
            </div>
            <div className={`text-xs font-mono font-bold mt-3 ${isAlertActive ? 'text-amber-500' : 'text-[#65A30D] dark:text-[#B6FF3B]'}`}>
              {isAlertActive ? '1 STATION PAUSED FOR SAFETY' : 'ALL LINES OPERATING'}
            </div>
          </div>

          <div className="p-5 sm:p-6 lg:p-7 rounded-2xl bg-white/95 dark:bg-[#11141D]/95 backdrop-blur-xl border border-black/[0.08] dark:border-white/10 shadow-lg"> {/* responsive fix */}
            <div className="text-xs font-mono text-slate-500 dark:text-white/50 mb-2 uppercase tracking-wider flex flex-wrap items-center gap-2">
              <span>Hourly Output</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/5 text-slate-600 dark:text-white/60">[ SAMPLE ]</span>
            </div>
            <div className="text-[clamp(2.5rem,4.5vw,4.5rem)] font-display font-extrabold tracking-tight text-slate-900 dark:text-[#F2F2EE] leading-none"> {/* responsive fix */}
              {isAlertActive ? '340' : '482'}<span className="text-lg sm:text-xl lg:text-2xl text-slate-400 dark:text-white/40 font-mono font-normal"> units/hr</span>
            </div>
            <div className="text-xs font-mono text-slate-600 dark:text-white/60 mt-3">
              {isAlertActive ? 'LINE PACE REDUCED' : 'ON TARGET FOR SHIFT'}
            </div>
          </div>

          <div className="p-5 sm:p-6 lg:p-7 rounded-2xl bg-white/95 dark:bg-[#11141D]/95 backdrop-blur-xl border border-black/[0.08] dark:border-white/10 shadow-lg"> {/* responsive fix */}
            <div className="text-xs font-mono text-slate-500 dark:text-white/50 mb-2 uppercase tracking-wider flex flex-wrap items-center gap-2">
              <span>Unplanned Stoppages</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/5 text-slate-600 dark:text-white/60">[ SAMPLE ]</span>
            </div>
            <div className={`text-[clamp(2.5rem,4.5vw,4.5rem)] font-display font-extrabold tracking-tight leading-none ${isAlertActive ? 'text-red-500 animate-pulse' : 'text-slate-900 dark:text-[#F2F2EE]'}`}> {/* responsive fix */}
              {isAlertActive ? '01' : '00'}<span className="text-lg sm:text-xl lg:text-2xl text-slate-400 dark:text-white/40 font-mono font-normal"> ALERTS</span>
            </div>
            <div className={`text-xs font-mono font-bold mt-3 ${isAlertActive ? 'text-red-500' : 'text-slate-600 dark:text-white/60'}`}>
              {isAlertActive ? 'ACTION NEEDED: LINE 01' : 'SMOOTH OPERATIONS'}
            </div>
          </div>
        </div>

        {/* Emergency Simulated Incident Pop-up Banner */}
        {isAlertActive && (
          <div className="mt-8 p-6 sm:p-8 rounded-3xl bg-red-500/10 dark:bg-red-500/15 border-2 border-red-500 text-slate-900 dark:text-white animate-in slide-in-from-top duration-300 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-red-500 text-white flex items-center justify-center flex-shrink-0 animate-bounce">
                  <AlertOctagon className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-red-600 dark:text-red-400 uppercase">
                    <span>Attention Required</span>
                    <span className="px-2 py-0.5 rounded bg-red-500 text-white text-[10px]">Machining Line 01</span>
                  </div>
                  <h4 className="text-xl sm:text-2xl font-display font-bold mt-1">
                    Unexpected Line Stoppage: Overheating Detected
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-white/80 mt-1">
                    Station temperature reached <span className="font-bold text-red-500">89.4°C</span> (above normal limit) and output paused. Highlighted in red in the 3D overview above.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleSimulatedAlert?.(null)}
                  className="px-5 py-3 min-h-[44px] rounded-full bg-red-600 text-white hover:bg-red-700 font-mono text-xs font-bold transition-all shadow-md flex items-center gap-2 cursor-pointer" /* responsive fix */
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Acknowledge &amp; Clear Alert</span>
                </button>
              </div>
            </div>

            {/* Incident Response Timeline */}
            <div className="mt-6 pt-4 border-t border-red-500/20 grid grid-cols-1 sm:grid-cols-4 gap-4 font-mono text-[11px]">
              <div>
                <span className="text-red-500 font-bold">[ Step 1 ]</span> Delay Detected Immediately
              </div>
              <div>
                <span className="text-red-500 font-bold">[ Step 2 ]</span> 3D Map Flagged in Red
              </div>
              <div>
                <span className="text-red-500 font-bold">[ Step 3 ]</span> Upstream Flow Paused
              </div>
              <div>
                <span className="text-red-500 font-bold">[ Step 4 ]</span> Floor Lead Notified (SMS)
              </div>
            </div>
          </div>
        )}

        {/* Station List & Business Overview Grid */}
        <div className="pt-12 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"> {/* responsive fix */}
          {/* Stations List (Left) */}
          <div className="lg:col-span-7 p-4 sm:p-6 lg:p-8 rounded-3xl bg-white/95 dark:bg-[#11141D]/95 backdrop-blur-2xl border border-black/[0.08] dark:border-white/10 shadow-2xl space-y-4"> {/* responsive fix */}
            <div className="flex flex-wrap items-center gap-2 mb-6"> {/* responsive fix */}
              {(['all', 'running', 'idle', 'alert'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`
                    px-3.5 py-2 min-h-[44px] lg:min-h-[30px] lg:py-1 lg:px-3 text-xs font-mono uppercase tracking-wider rounded-full transition-all border
                    ${selectedFilter === filter
                      ? 'bg-[#B6FF3B] border-[#B6FF3B] text-[#0A0B0D] font-bold shadow-sm'
                      : 'bg-transparent border-black/10 dark:border-white/10 text-slate-600 dark:text-white/60 hover:border-black/30 dark:hover:border-white/30 hover:text-slate-900 dark:hover:text-white'}
                  `} /* responsive fix */
                >
                  {filter} {filter === 'alert' && isAlertActive && '(1)'}
                </button>
              ))}
            </div>

            <div className="divide-y divide-black/[0.08] dark:divide-white/[0.08]">
              {filteredMachines.map((m) => {
                const isHovered = activeMachineId === m.id;
                const isThisAlert = m.status === 'alert';
                const statusDot = isThisAlert
                  ? 'bg-red-500 animate-ping'
                  : m.status === 'running'
                    ? 'bg-[#65A30D] dark:bg-[#B6FF3B]'
                    : 'bg-[#FFB020]';

                return (
                  <div
                    key={m.id}
                    onMouseEnter={() => onHoverMachine(m.id)}
                    onMouseLeave={() => onHoverMachine(null)}
                    onClick={() => onSelectMachine(m)}
                    className={`
                      py-3.5 px-3 min-h-[44px] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer transition-all duration-200
                      ${isThisAlert ? 'bg-red-500/10 dark:bg-red-500/20 border border-red-500/40 text-red-500' : isHovered ? 'text-[#65A30D] dark:text-[#B6FF3B] bg-black/5 dark:bg-white/5' : 'text-slate-800 dark:text-white/80 hover:text-slate-900 dark:hover:text-white'}
                    `} /* responsive fix */
                  >
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3"> {/* responsive fix */}
                      <span className={`w-2 h-2 rounded-full flex-shrink-0 ${statusDot}`} />
                      <span className="font-display font-bold text-base sm:text-lg lg:text-xl tracking-tight"> {/* responsive fix */}
                        {m.name}
                      </span>
                      {isThisAlert && (
                        <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-red-500 text-white whitespace-nowrap">
                          ATTENTION NEEDED
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 sm:gap-6 font-mono text-xs text-slate-500 dark:text-white/50 pl-4 sm:pl-0"> {/* responsive fix */}
                      <span className={isThisAlert ? 'text-red-500 font-bold' : ''}>{m.temp}</span>
                      <span>{m.load}% capacity</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active Station Business View (Right) */}
          <div className="lg:col-span-5 p-5 sm:p-6 lg:p-8 rounded-3xl bg-white/95 dark:bg-[#151926]/95 backdrop-blur-2xl border border-black/[0.08] dark:border-white/10 shadow-2xl lg:sticky lg:top-28"> {/* responsive fix */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-slate-500 dark:text-white/40 uppercase">Station Overview</span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase ${activeMachine.status === 'alert' ? 'bg-red-500 text-white animate-pulse' : 'bg-black/5 dark:bg-white/10 text-slate-700 dark:text-white/80'}`}>
                {activeMachine.status}
              </span>
            </div>
            <h4 className="text-2xl font-display font-bold text-slate-900 dark:text-[#F2F2EE] mb-2">{activeMachine.name}</h4>
            <p className="text-xs text-slate-600 dark:text-white/60 font-body mb-6">{activeMachine.description}</p>

            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between py-2 border-b border-black/[0.06] dark:border-white/[0.06]">
                <span className="text-slate-500 dark:text-white/50 flex items-center gap-2"><Thermometer className="w-3.5 h-3.5 text-[#65A30D] dark:text-[#B6FF3B]" /> Operating Temp</span>
                <span className={`font-bold ${activeMachine.status === 'alert' ? 'text-red-500' : 'text-slate-900 dark:text-[#F2F2EE]'}`}>{activeMachine.temp}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-black/[0.06] dark:border-white/[0.06]">
                <span className="text-slate-500 dark:text-white/50 flex items-center gap-2"><Activity className="w-3.5 h-3.5 text-[#65A30D] dark:text-[#B6FF3B]" /> Capacity Used</span>
                <span className="font-bold text-slate-900 dark:text-[#F2F2EE]">{activeMachine.load}%</span>
              </div>
              <div className="flex justify-between py-2 border-b border-black/[0.06] dark:border-white/[0.06]">
                <span className="text-slate-500 dark:text-white/50 flex items-center gap-2"><Activity className="w-3.5 h-3.5 text-[#65A30D] dark:text-[#B6FF3B]" /> Hourly Output</span>
                <span className={`font-bold ${activeMachine.status === 'alert' ? 'text-red-500' : 'text-slate-900 dark:text-[#F2F2EE]'}`}>{activeMachine.throughput}</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-black/[0.08] dark:border-white/[0.08] flex justify-between text-[10px] font-mono text-slate-500 dark:text-white/40">
              <span>STATUS: {activeMachine.status.toUpperCase()}</span>
              <span className={activeMachine.status === 'alert' ? 'text-red-500 font-bold' : 'text-[#65A30D] dark:text-[#B6FF3B] font-bold'}>
                {activeMachine.status === 'alert' ? 'STOPPAGE HIGHLIGHTED' : 'VIEWING STATION'}
              </span>
            </div>
          </div>
        </div>

        {/* 3-Step Breakdown Response Workflow Cards */}
        <div className="mt-16 pt-12 border-t border-black/[0.08] dark:border-white/[0.08]">
          <div className="text-xs font-mono text-slate-500 dark:text-white/40 uppercase tracking-widest mb-4">
            [ Rapid Response Workflow ]
          </div>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-[#F2F2EE] mb-8">
            When an interruption happens, your team gets three immediate safeguards:
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white/95 dark:bg-[#11141D]/90 backdrop-blur-xl border border-black/[0.08] dark:border-white/10 shadow-lg">
              <div className="w-8 h-8 rounded-full bg-red-500/10 text-red-500 font-mono text-xs font-bold flex items-center justify-center mb-4">
                01
              </div>
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-[#F2F2EE] mb-2">
                Clear Visual Highlight in 3D
              </h4>
              <p className="text-xs text-slate-600 dark:text-white/60 font-body leading-relaxed">
                Supervisors see which exact station needs attention right on the 3D floor map without searching through reports.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/95 dark:bg-[#11141D]/90 backdrop-blur-xl border border-black/[0.08] dark:border-white/10 shadow-lg">
              <div className="w-8 h-8 rounded-full bg-[#65A30D]/10 dark:bg-[#B6FF3B]/10 text-[#65A30D] dark:text-[#B6FF3B] font-mono text-xs font-bold flex items-center justify-center mb-4">
                02
              </div>
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-[#F2F2EE] mb-2">
                Clear Issue Summary
              </h4>
              <p className="text-xs text-slate-600 dark:text-white/60 font-body leading-relaxed">
                Teams know immediately whether a delay is due to overheating, capacity overload, or material waiting, saving valuable recovery time.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/95 dark:bg-[#11141D]/90 backdrop-blur-xl border border-black/[0.08] dark:border-white/10 shadow-lg">
              <div className="w-8 h-8 rounded-full bg-blue-500/10 text-blue-500 font-mono text-xs font-bold flex items-center justify-center mb-4">
                03
              </div>
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-[#F2F2EE] mb-2">
                Fast Team Dispatch &amp; Protection
              </h4>
              <p className="text-xs text-slate-600 dark:text-white/60 font-body leading-relaxed">
                Floor leads receive instant SMS or Slack notifications while connected lines slow smoothly to protect output quality.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

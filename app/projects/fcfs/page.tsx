"use client";
import React, { useState, useMemo, useCallback } from "react";

// --- Type Definitions ---
type IconProps = React.SVGProps<SVGSVGElement>;

interface Process {
  id: number;
  name: string;
  at: number; // Arrival Time
  bt: number; // Burst Time
  ct: number; // Completion Time (calculated)
  tat: number; // Turnaround Time (calculated)
  wt: number; // Waiting Time (calculated)
}

interface Metrics {
  avgWt: number;
  avgTat: number;
}

interface GanttBlock {
  name: string;
  start: number;
  end: number;
  color: string;
}

// --- Icons (for chunky styling) ---
const Cpu = (props: IconProps) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="5" y="5" width="14" height="14" rx="2" ry="2" />
    <path d="M9 9h6v6H9z" />
    <path d="M15 1v2" />
    <path d="M15 21v2" />
    <path d="M1 15h2" />
    <path d="M21 15h2" />
    <path d="M1 9h2" />
    <path d="M21 9h2" />
    <path d="M9 1v2" />
    <path d="M9 21v2" />
  </svg>
);

const Trash = (props: IconProps) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 6h18" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

const Award = (props: IconProps) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="8" r="7" />
    <polyline points="8.21 13.89 12 16 15.79 13.89" />
  </svg>
);

// --- Colors for Gantt Chart Blocks ---
const COLOR_PALETTE = [
  "bg-red-500",
  "bg-green-500",
  "bg-blue-500",
  "bg-yellow-500",
  "bg-purple-500",
  "bg-teal-500",
  "bg-orange-500",
  "bg-pink-500",
];

// --- FCFS Calculation Logic ---

const calculateFCFS = (
  processes: Process[]
): {
  calculatedProcesses: Process[];
  metrics: Metrics;
  gantt: GanttBlock[];
} => {
  if (!processes.length) {
    return {
      calculatedProcesses: [],
      metrics: { avgWt: 0, avgTat: 0 },
      gantt: [],
    };
  }

  // 1. Sort by Arrival Time (FCFS)
  const sortedProcesses = [...processes].sort(
    (a, b) => a.at - b.at || a.id - b.id
  );

  let currentTime = 0;
  let totalWt = 0;
  let totalTat = 0;
  const calculatedProcesses: Process[] = [];
  const gantt: GanttBlock[] = [];

  // Determine which color corresponds to which process ID
  const colorMap = new Map<number, string>();

  sortedProcesses.forEach((p, index) => {
    // 2. FCFS Calculation
    const start = Math.max(currentTime, p.at);
    const ct = start + p.bt;
    const tat = ct - p.at;
    const wt = start - p.at;

    // Update total metrics
    totalWt += wt;
    totalTat += tat;

    // Get/Assign color
    if (!colorMap.has(p.id)) {
      colorMap.set(p.id, COLOR_PALETTE[colorMap.size % COLOR_PALETTE.length]);
    }
    const color = colorMap.get(p.id)!;

    // 3. Gantt Chart Data (Handle Idle Time)
    if (start > currentTime) {
      gantt.push({
        name: "IDLE",
        start: currentTime,
        end: start,
        color: "bg-gray-400",
      });
    }

    gantt.push({
      name: p.name,
      start: start,
      end: ct,
      color: color,
    });

    calculatedProcesses.push({
      ...p,
      ct: ct,
      tat: tat,
      wt: wt,
    });

    // Update current time for the next process
    currentTime = ct;
  });

  // 4. Calculate Averages
  const numProcesses = processes.length;
  const metrics: Metrics = {
    avgWt: totalWt / numProcesses,
    avgTat: totalTat / numProcesses,
  };

  return { calculatedProcesses, metrics, gantt };
};

// --- Input Form Component ---

const ProcessInput: React.FC<{
  onAdd: (at: number, bt: number) => void;
  onClear: () => void;
}> = ({ onAdd, onClear }) => {
  const [arrival, setArrival] = useState<number | "">("");
  const [burst, setBurst] = useState<number | "">("");

  const handleAdd = () => {
    if (arrival !== "" && burst !== "" && arrival >= 0 && burst > 0) {
      onAdd(Number(arrival), Number(burst));
      setArrival("");
      setBurst("");
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-[8px_8px_0px_rgba(0,0,0,0.8)] border-4 border-black w-full">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-dashed pb-2">
        Add New Process
      </h3>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-semibold mb-1 text-gray-600">
            Arrival Time (AT)
          </label>
          <input
            type="number"
            min="0"
            value={arrival}
            onChange={(e) =>
              setArrival(
                e.target.value === ""
                  ? ""
                  : Math.max(0, parseInt(e.target.value))
              )
            }
            // FIX: Input text color changed to black for contrast
            className="w-full p-3 rounded-xl border-2 border-black focus:outline-none focus:ring-2 focus:ring-red-500 font-mono text-lg text-black placeholder-gray-500 shadow-inner"
            placeholder="e.g., 0, 5"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1 text-gray-600">
            Burst Time (BT)
          </label>
          <input
            type="number"
            min="1"
            value={burst}
            onChange={(e) =>
              setBurst(
                e.target.value === ""
                  ? ""
                  : Math.max(1, parseInt(e.target.value))
              )
            }
            // FIX: Input text color changed to black for contrast
            className="w-full p-3 rounded-xl border-2 border-black focus:outline-none focus:ring-2 focus:ring-red-500 font-mono text-lg text-black placeholder-gray-500 shadow-inner"
            placeholder="e.g., 10, 4"
          />
        </div>
      </div>
      <div className="flex space-x-4">
        <button
          onClick={handleAdd}
          disabled={arrival === "" || burst === "" || Number(burst) <= 0}
          className="flex-1 flex items-center justify-center p-3 text-xl font-bold text-white bg-green-500 rounded-xl border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,0.8)] 
                                transition duration-200 hover:bg-green-600 active:shadow-none active:translate-x-1 active:translate-y-1 disabled:bg-gray-400 disabled:shadow-none disabled:active:translate-x-0 disabled:active:translate-y-0"
        >
          + Add Process
        </button>
        <button
          onClick={onClear}
          className="flex-1 flex items-center justify-center p-3 text-xl font-bold text-white bg-red-500 rounded-xl border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,0.8)] 
                                transition duration-200 hover:bg-red-600 active:shadow-none active:translate-x-1 active:translate-y-1"
        >
          <Trash className="w-5 h-5 mr-2" /> Clear All
        </button>
      </div>
    </div>
  );
};

// --- Process Table Component ---

const ProcessTable: React.FC<{
  processes: Process[];
  onDelete: (id: number) => void;
  calculatedProcesses: Process[];
  gantt: GanttBlock[];
}> = ({ processes, onDelete, calculatedProcesses }) => {
  // Map calculated data to original data for display, ensuring sort order is by name/id for consistency
  const sortedCalculated = [...calculatedProcesses].sort((a, b) => a.id - b.id);
  const processMap = new Map(sortedCalculated.map((p) => [p.id, p]));

  const getProcessResult = useCallback(
    (id: number, field: keyof Process) => {
      return processMap.get(id)?.[field] ?? "";
    },
    [processMap]
  );

  if (!processes.length) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-[8px_8px_0px_rgba(0,0,0,0.8)] border-4 border-black h-80 flex flex-col items-center justify-center w-full">
        <h3 className="text-3xl font-extrabold text-gray-500">
          Add a process to begin the simulation!
        </h3>
        <p className="text-lg text-gray-400 mt-2">
          Enter Arrival Time (AT) and Burst Time (BT) above.
        </p>
      </div>
    );
  }

  const headers = ["NAME", "AT", "BT", "CT", "TAT", "WT", "ACTION"];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-[8px_8px_0px_rgba(0,0,0,0.8)] border-4 border-black w-full overflow-x-auto">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-dashed pb-2">
        Process List & Results
      </h3>
      <table className="min-w-full table-auto border-collapse">
        <thead>
          <tr className="text-left bg-gray-100 border-b-2 border-black">
            {headers.map((header) => (
              <th
                key={header}
                className="p-2 text-sm font-extrabold text-gray-700 whitespace-nowrap"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[...processes]
            .sort((a, b) => a.id - b.id)
            .map((p) => {
              const calculated = processMap.get(p.id);
              return (
                <tr
                  key={p.id}
                  className="border-b border-gray-200 hover:bg-yellow-50"
                >
                  <td className="p-2 font-bold text-indigo-700">{p.name}</td>
                  <td className="p-2 font-mono text-gray-900">{p.at}</td>
                  <td className="p-2 font-mono text-gray-900">{p.bt}</td>
                  <td className="p-2 font-mono text-green-700 font-bold">
                    {calculated?.ct ?? ""}
                  </td>
                  <td className="p-2 font-mono text-red-700 font-bold">
                    {calculated?.tat ?? ""}
                  </td>
                  <td className="p-2 font-mono text-blue-700 font-bold">
                    {calculated?.wt ?? ""}
                  </td>
                  <td className="p-2">
                    <button
                      onClick={() => onDelete(p.id)}
                      className="p-1 bg-red-100 rounded-full text-red-600 hover:bg-red-500 hover:text-white transition"
                      title="Delete Process"
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
};

// --- Metrics Component ---

const MetricsDisplay: React.FC<{ metrics: Metrics }> = ({ metrics }) => (
  <div className="bg-yellow-200 p-6 rounded-2xl shadow-[8px_8px_0px_rgba(0,0,0,0.8)] border-4 border-black grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
    <h3 className="md:col-span-2 text-2xl font-bold text-gray-800 mb-4 flex items-center">
      <Award className="w-6 h-6 mr-2 text-orange-600" /> Average Metrics
    </h3>

    <div className="bg-white p-4 rounded-xl border-2 border-black shadow-inner">
      <p className="text-lg font-semibold text-gray-600">
        Avg. Waiting Time (WT)
      </p>
      <p className="text-4xl font-extrabold text-indigo-700 mt-1">
        {metrics.avgWt.toFixed(2)} ms
      </p>
    </div>

    <div className="bg-white p-4 rounded-xl border-2 border-black shadow-inner">
      <p className="text-lg font-semibold text-gray-600">
        Avg. Turnaround Time (TAT)
      </p>
      <p className="text-4xl font-extrabold text-indigo-700 mt-1">
        {metrics.avgTat.toFixed(2)} ms
      </p>
    </div>
  </div>
);

// --- Gantt Chart Component ---

const GanttChart: React.FC<{ gantt: GanttBlock[]; totalTime: number }> = ({
  gantt,
  totalTime,
}) => {
  if (!gantt.length) {
    return null;
  }

  // Determine the maximum scale for the chart
  const maxTime =
    totalTime > 20
      ? totalTime + (totalTime % 5 === 0 ? 0 : 5 - (totalTime % 5))
      : 20;
  const scaleFactor = 100 / maxTime; // 100% width

  // Calculate markers (e.g., every 5 units)
  const markers = Array.from(
    { length: Math.floor(maxTime / 5) + 1 },
    (_, i) => i * 5
  );

  return (
    <div className="bg-white p-6 rounded-2xl shadow-[8px_8px_0px_rgba(0,0,0,0.8)] border-4 border-black mt-8">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-dashed pb-2">
        Gantt Chart (Execution Order)
      </h3>
      <div className="overflow-x-auto">
        <div
          className="relative h-20"
          style={{ width: `${maxTime * scaleFactor * 2}px`, minWidth: "100%" }}
        >
          {gantt.map((block, index) => (
            <div
              key={index}
              className={`absolute h-10 top-0 text-white flex items-center justify-center text-sm font-bold border-r-2 border-black ${block.color} transition-all duration-500 ease-out`}
              style={{
                left: `${block.start * scaleFactor * 2}%`,
                width: `${(block.end - block.start) * scaleFactor * 2}%`,
              }}
            >
              {block.name}
            </div>
          ))}
          {/* Time Scale Markers */}
          <div className="absolute top-10 w-full h-10">
            {markers
              .filter((m) => m <= maxTime)
              .map((time) => (
                <div
                  key={time}
                  className="absolute h-full border-l border-gray-500 text-xs text-gray-600 pt-1"
                  style={{
                    left: `${time * scaleFactor * 2}%`,
                    transform: "translateX(-50%)",
                  }}
                >
                  {time}
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---
const FCFSSimulator = () => {
  const [processes, setProcesses] = useState<Process[]>([]);
  const [nextId, setNextId] = useState(1);

  // --- Core Logic Hook (Recalculates on process change) ---
  const simulationResults = useMemo(() => {
    return calculateFCFS(processes);
  }, [processes]);

  const { calculatedProcesses, metrics, gantt } = simulationResults;

  const totalTime = gantt.length > 0 ? gantt[gantt.length - 1].end : 0;

  // --- Handlers ---

  const handleAddProcess = (at: number, bt: number) => {
    const newProcess: Process = {
      id: nextId,
      name: `P${nextId}`,
      at,
      bt,
      ct: 0,
      tat: 0,
      wt: 0, // Will be calculated in useMemo
    };
    setProcesses((prev) => [...prev, newProcess]);
    setNextId((prev) => prev + 1);
  };

  const handleDeleteProcess = (id: number) => {
    setProcesses((prev) => prev.filter((p) => p.id !== id));
  };

  const handleClearAll = () => {
    setProcesses([]);
    setNextId(1); // Reset ID counter
  };

  return (
    <div className="min-h-screen bg-yellow-100 p-4 md:p-10 font-sans antialiased">
      <header className="text-center mb-10 pt-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-900 border-b-8 border-black pb-4 inline-block">
          <Cpu className="w-10 h-10 inline-block mr-3 text-red-600" /> FCFS
          Scheduler Simulator
        </h1>
        <p className="text-lg md:text-xl text-gray-700 mt-4">
          First-Come, First-Served (FCFS) CPU Scheduling Visualization.
        </p>
      </header>

      <div className="max-w-7xl mx-auto space-y-8">
        {/* 1. INPUT AND PROCESS LIST (Moved to the top) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ProcessInput onAdd={handleAddProcess} onClear={handleClearAll} />
          <ProcessTable
            processes={processes}
            onDelete={handleDeleteProcess}
            calculatedProcesses={calculatedProcesses}
            gantt={gantt}
          />
        </div>

        {/* 2. METRICS (Displayed only if processes exist) */}
        {processes.length > 0 && <MetricsDisplay metrics={metrics} />}

        {/* 3. GANTT CHART (Displayed only if processes exist) */}
        {processes.length > 0 && (
          <GanttChart gantt={gantt} totalTime={totalTime} />
        )}
      </div>

      <footer className="text-center mt-20 p-4 text-gray-500">
        <p>© 2024 FCFS Simulator by Dheyan. Built with React and Tailwind.</p>
      </footer>
    </div>
  );
};

export default FCFSSimulator;

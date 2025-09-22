import { useState } from 'react';
import { Process, SchedulingAlgorithm, SchedulingResult } from '@/types/scheduling';
import { ProcessForm } from '@/components/ProcessForm';
import { AlgorithmSelector } from '@/components/AlgorithmSelector';
import { GanttChart } from '@/components/GanttChart';
import { PerformanceMetrics } from '@/components/PerformanceMetrics';
import { fcfsScheduling, sjfScheduling, roundRobinScheduling, priorityScheduling, srtfScheduling } from '@/lib/schedulingAlgorithms';
import { Cpu, BarChart3 } from 'lucide-react';

const Index = () => {
  const [processes, setProcesses] = useState<Process[]>([]);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<SchedulingAlgorithm>('FCFS');
  const [timeQuantum, setTimeQuantum] = useState(2);
  const [result, setResult] = useState<SchedulingResult | null>(null);

  const executeScheduling = () => {
    if (processes.length === 0) return;

    let schedulingResult: SchedulingResult;

    switch (selectedAlgorithm) {
      case 'FCFS':
        schedulingResult = fcfsScheduling(processes);
        break;
      case 'SJF':
        schedulingResult = sjfScheduling(processes);
        break;
      case 'RR':
        schedulingResult = roundRobinScheduling(processes, timeQuantum);
        break;
      case 'Priority':
        schedulingResult = priorityScheduling(processes);
        break;
      case 'SRTF':
        schedulingResult = srtfScheduling(processes);
        break;
      default:
        return;
    }

    setResult(schedulingResult);
  };

  const getAlgorithmName = (algorithm: SchedulingAlgorithm): string => {
    const names = {
      FCFS: 'First Come First Serve',
      SJF: 'Shortest Job First',
      RR: `Round Robin (Quantum: ${timeQuantum})`,
      Priority: 'Priority Scheduling',
      SRTF: 'Shortest Remaining Time First',
    };
    return names[algorithm];
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <Cpu className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-3xl font-bold text-foreground">CPU Scheduling Simulator</h1>
              <p className="text-muted-foreground">Visualize and compare different CPU scheduling algorithms</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Process Management */}
        <ProcessForm processes={processes} onProcessesChange={setProcesses} />

        {/* Algorithm Selection */}
        <AlgorithmSelector
          selectedAlgorithm={selectedAlgorithm}
          onAlgorithmChange={setSelectedAlgorithm}
          timeQuantum={timeQuantum}
          onTimeQuantumChange={setTimeQuantum}
          onExecute={executeScheduling}
          hasProcesses={processes.length > 0}
        />

        {/* Results */}
        {result && (
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <BarChart3 className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold text-foreground">Execution Results</h2>
            </div>

            {/* Gantt Chart */}
            <GanttChart 
              ganttChart={result.ganttChart} 
              title={`${getAlgorithmName(selectedAlgorithm)} - Gantt Chart`}
            />

            {/* Performance Metrics */}
            <PerformanceMetrics 
              result={result} 
              algorithmName={getAlgorithmName(selectedAlgorithm)}
            />
          </div>
        )}

        {/* Instructions */}
        {processes.length === 0 && (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto space-y-4">
              <Cpu className="w-16 h-16 text-primary mx-auto" />
              <h3 className="text-xl font-semibold text-foreground">Get Started</h3>
              <p className="text-muted-foreground">
                Add some processes above or load sample data to begin simulating CPU scheduling algorithms.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;

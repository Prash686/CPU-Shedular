import { useState } from 'react';
import { useScheduling } from '@/contexts/SchedulingContext';
import { AlgorithmSelector } from '@/components/AlgorithmSelector';
import { GanttChart } from '@/components/GanttChart';
import { PerformanceMetrics } from '@/components/PerformanceMetrics';
import { fcfsScheduling, sjfScheduling, roundRobinScheduling, priorityScheduling, srtfScheduling } from '@/lib/schedulingAlgorithms';
import { SchedulingResult } from '@/types/scheduling';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, RotateCcw, AlertCircle, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Simulation = () => {
  const { 
    processes, 
    selectedAlgorithm, 
    setSelectedAlgorithm, 
    timeQuantum, 
    setTimeQuantum,
    addResult 
  } = useScheduling();
  
  const [currentResult, setCurrentResult] = useState<SchedulingResult | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);

  const executeScheduling = async () => {
    if (processes.length === 0) return;

    setIsExecuting(true);
    
    // Simulate execution delay for better UX
    await new Promise(resolve => setTimeout(resolve, 500));

    let schedulingResult: SchedulingResult;
    let algorithmName: string;

    switch (selectedAlgorithm) {
      case 'FCFS':
        schedulingResult = fcfsScheduling(processes);
        algorithmName = 'First Come First Serve';
        break;
      case 'SJF':
        schedulingResult = sjfScheduling(processes);
        algorithmName = 'Shortest Job First';
        break;
      case 'RR':
        schedulingResult = roundRobinScheduling(processes, timeQuantum);
        algorithmName = `Round Robin (Quantum: ${timeQuantum})`;
        break;
      case 'Priority':
        schedulingResult = priorityScheduling(processes);
        algorithmName = 'Priority Scheduling';
        break;
      case 'SRTF':
        schedulingResult = srtfScheduling(processes);
        algorithmName = 'Shortest Remaining Time First';
        break;
      default:
        setIsExecuting(false);
        return;
    }

    setCurrentResult(schedulingResult);
    addResult(schedulingResult, algorithmName);
    setIsExecuting(false);
  };

  const resetSimulation = () => {
    setCurrentResult(null);
  };

  const getAlgorithmName = (): string => {
    const names = {
      FCFS: 'First Come First Serve',
      SJF: 'Shortest Job First',
      RR: `Round Robin (Quantum: ${timeQuantum})`,
      Priority: 'Priority Scheduling',
      SRTF: 'Shortest Remaining Time First',
    };
    return names[selectedAlgorithm];
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Play className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold text-foreground">Simulation</h1>
            <p className="text-muted-foreground">Execute and analyze CPU scheduling algorithms</p>
          </div>
        </div>
        {currentResult && (
          <Button onClick={resetSimulation} variant="outline" className="flex items-center gap-2">
            <RotateCcw className="w-4 h-4" />
            Reset Simulation
          </Button>
        )}
      </div>

      {/* Process Status */}
      <Card className="bg-gradient-card border-border">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {processes.length > 0 ? (
                <CheckCircle className="w-6 h-6 text-green-500" />
              ) : (
                <AlertCircle className="w-6 h-6 text-yellow-500" />
              )}
              <div>
                <h3 className="font-semibold text-foreground">
                  {processes.length > 0 ? 'Ready to Simulate' : 'No Processes Available'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {processes.length > 0 
                    ? `${processes.length} processes loaded and ready for scheduling`
                    : 'Add processes to begin simulation'
                  }
                </p>
              </div>
            </div>
            {processes.length === 0 && (
              <Link to="/processes">
                <Button>Add Processes</Button>
              </Link>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Algorithm Selection */}
      <AlgorithmSelector
        selectedAlgorithm={selectedAlgorithm}
        onAlgorithmChange={setSelectedAlgorithm}
        timeQuantum={timeQuantum}
        onTimeQuantumChange={setTimeQuantum}
        onExecute={executeScheduling}
        hasProcesses={processes.length > 0}
      />

      {/* Execution Status */}
      {isExecuting && (
        <Card className="bg-gradient-card border-border border-primary/50">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
              <div>
                <h3 className="font-semibold text-foreground">Executing {getAlgorithmName()}</h3>
                <p className="text-sm text-muted-foreground">Processing {processes.length} processes...</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Results */}
      {currentResult && !isExecuting && (
        <div className="space-y-8 animate-scale-in">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-green-500" />
            <h2 className="text-2xl font-bold text-foreground">Execution Results</h2>
          </div>

          {/* Gantt Chart */}
          <GanttChart 
            ganttChart={currentResult.ganttChart} 
            title={`${getAlgorithmName()} - Gantt Chart`}
          />

          {/* Performance Metrics */}
          <PerformanceMetrics 
            result={currentResult} 
            algorithmName={getAlgorithmName()}
          />
        </div>
      )}

      {/* Empty State */}
      {!currentResult && !isExecuting && processes.length > 0 && (
        <Card className="bg-gradient-card border-border">
          <CardContent className="py-12">
            <div className="text-center">
              <Play className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Ready to Execute</h3>
              <p className="text-muted-foreground mb-6">
                Select an algorithm above and click execute to run the simulation
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Simulation;
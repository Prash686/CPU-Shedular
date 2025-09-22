import { SchedulingAlgorithm } from '@/types/scheduling';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, Zap, RotateCcw, Star, Timer } from 'lucide-react';

interface AlgorithmSelectorProps {
  selectedAlgorithm: SchedulingAlgorithm;
  onAlgorithmChange: (algorithm: SchedulingAlgorithm) => void;
  timeQuantum: number;
  onTimeQuantumChange: (quantum: number) => void;
  onExecute: () => void;
  hasProcesses: boolean;
}

const algorithms = [
  { 
    value: 'FCFS' as SchedulingAlgorithm, 
    name: 'First Come First Serve', 
    icon: Clock,
    description: 'Processes are executed in arrival order'
  },
  { 
    value: 'SJF' as SchedulingAlgorithm, 
    name: 'Shortest Job First', 
    icon: Zap,
    description: 'Shortest burst time process first'
  },
  { 
    value: 'RR' as SchedulingAlgorithm, 
    name: 'Round Robin', 
    icon: RotateCcw,
    description: 'Time-sharing with fixed time quantum'
  },
  { 
    value: 'Priority' as SchedulingAlgorithm, 
    name: 'Priority Scheduling', 
    icon: Star,
    description: 'Higher priority processes first'
  },
  { 
    value: 'SRTF' as SchedulingAlgorithm, 
    name: 'Shortest Remaining Time First', 
    icon: Timer,
    description: 'Preemptive shortest job first'
  },
];

export const AlgorithmSelector = ({ 
  selectedAlgorithm, 
  onAlgorithmChange, 
  timeQuantum, 
  onTimeQuantumChange, 
  onExecute,
  hasProcesses 
}: AlgorithmSelectorProps) => {
  return (
    <Card className="bg-gradient-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Scheduling Algorithm</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {algorithms.map((algorithm) => {
            const Icon = algorithm.icon;
            const isSelected = selectedAlgorithm === algorithm.value;
            
            return (
              <button
                key={algorithm.value}
                onClick={() => onAlgorithmChange(algorithm.value)}
                className={`p-4 rounded-lg border transition-all text-left ${
                  isSelected 
                    ? 'bg-primary text-primary-foreground border-primary shadow-lg' 
                    : 'bg-secondary text-foreground border-border hover:bg-secondary/80'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{algorithm.name}</span>
                </div>
                <p className={`text-sm ${isSelected ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                  {algorithm.description}
                </p>
              </button>
            );
          })}
        </div>

        {selectedAlgorithm === 'RR' && (
          <div className="p-4 bg-secondary rounded-lg border border-border">
            <Label htmlFor="timeQuantum" className="text-foreground font-medium">
              Time Quantum
            </Label>
            <div className="flex items-center gap-2 mt-2">
              <Input
                id="timeQuantum"
                type="number"
                min="1"
                max="10"
                value={timeQuantum}
                onChange={(e) => onTimeQuantumChange(parseInt(e.target.value) || 1)}
                className="w-20 bg-input border-border text-foreground"
              />
              <span className="text-sm text-muted-foreground">time units</span>
            </div>
          </div>
        )}

        <Button 
          onClick={onExecute} 
          disabled={!hasProcesses}
          className="w-full bg-gradient-primary hover:opacity-90 text-white font-medium py-3"
        >
          Execute {algorithms.find(a => a.value === selectedAlgorithm)?.name}
        </Button>
      </CardContent>
    </Card>
  );
};